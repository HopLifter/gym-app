# Copies an approved build to the OneDrive snapshot archive.
#
#   powershell -ExecutionPolicy Bypass -File tools\snapshot.ps1 -Preview   # show the folder name, copy nothing
#   powershell -ExecutionPolicy Bypass -File tools\snapshot.ps1            # make the snapshot
#
# The folder is named "YYYY-MM-DD vNN bN" (today's date, GymLog's APP_VERSION,
# the builder's BUILDER_VERSION), e.g. "2026-12-13 v83 b2". It refuses to
# overwrite a folder that already exists, and it stops if CACHE_NAME in sw.js
# and APP_VERSION in index.html do not match (a missed version bump).

param(
    [string]$Destination = (Join-Path $env:OneDrive 'Personal Projects\GymLog\Snapshots'),
    [switch]$Preview
)

$ErrorActionPreference = 'Stop'
function Stop-Snapshot([string]$msg) { Write-Host "Stopped: $msg" -ForegroundColor Red; exit 1 }
$repo = Split-Path -Parent $PSScriptRoot

function Get-Constant([string]$file, [string]$name) {
    $text = Get-Content -Raw -Encoding UTF8 (Join-Path $repo $file)
    $m = [regex]::Match($text, $name + '\s*=\s*[''"]([^''"]+)[''"]')
    if (-not $m.Success) { throw "Could not find $name in $file" }
    return $m.Groups[1].Value
}

$appVersion = Get-Constant 'index.html' 'APP_VERSION'
$cacheName  = Get-Constant 'sw.js' 'CACHE_NAME'
$builder    = Get-Constant 'builder\index.html' 'BUILDER_VERSION'

if ($appVersion -ne $cacheName) {
    Stop-Snapshot "Version mismatch: APP_VERSION is $appVersion but CACHE_NAME is $cacheName. Bump both first."
}

$version = $appVersion -replace '^gym-app-cache-', ''
$name    = '{0} {1} {2}' -f (Get-Date -Format 'yyyy-MM-dd'), $version, $builder
$target  = Join-Path $Destination $name

$files = @('index.html', 'sw.js', 'manifest.json', 'selftest.html', 'PROJECT_SUMMARY.md', 'CHANGELOG.md', 'ROADMAP.md')
$files += Get-ChildItem -Path $repo -Filter 'icon-*.png' | ForEach-Object { $_.Name }
$folders = @('builder', 'selftest')

Write-Host "Snapshot folder: $name"
Write-Host "Destination:     $Destination"
if ($Preview) {
    Write-Host "Would copy:      $($files -join ', '), $($folders -join ', ')\"
    Write-Host "(Preview only, nothing copied.)"
    exit 0
}

if (-not (Test-Path $Destination)) { Stop-Snapshot "Destination does not exist: $Destination" }
if (Test-Path $target) { Stop-Snapshot "A snapshot for this version already exists today: $target" }

$dirty = git -C $repo status --porcelain
if ($dirty) { Write-Host "Note: the repo has uncommitted changes; the snapshot includes them." }

New-Item -ItemType Directory -Path $target | Out-Null
foreach ($f in $files)   { Copy-Item -Path (Join-Path $repo $f) -Destination $target }
foreach ($d in $folders) { Copy-Item -Path (Join-Path $repo $d) -Destination $target -Recurse }

$count = (Get-ChildItem -Path $target -Recurse -File).Count
Write-Host "Done: $count files copied to $target"
