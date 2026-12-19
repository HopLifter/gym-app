# Backs up everything that is not in git to OneDrive. Run at the end of
# every session:
#
#   powershell -ExecutionPolicy Bypass -File tools\backup.ps1
#
# Target: OneDrive\Personal Projects\GymLog\Private Backup.
# 1. The "private" folder next to this repo (C:\Projects\GymLog\private):
#    docs, test data, program and phone backups. The target becomes an exact
#    copy (mirror): a file deleted in private is deleted in the backup too.
# 2. Private Backup\_Workspace: the files that are in neither git nor private:
#    the workspace CLAUDE.md, the workspace .claude folder (launch.json), the
#    repo's local git hooks (pre-commit) and Claude's memory notes for this
#    workspace. _Workspace\README.md says where each one goes back.
# OneDrive's recycle bin keeps deleted files for 30 days. Nothing here is ever
# copied into the repo.

param(
    [string]$Destination = (Join-Path $env:OneDrive 'Personal Projects\GymLog\Private Backup')
)

$ErrorActionPreference = 'Stop'
function Stop-Backup([string]$msg) { Write-Host "Stopped: $msg" -ForegroundColor Red; exit 1 }
function Invoke-Mirror([string]$from, [string]$to, [string[]]$extra = @()) {
    robocopy $from $to /MIR /COPY:DAT /DCOPY:T /R:2 /W:2 /NFL /NDL /NJH /NJS /NP @extra | Out-Null
    if ($LASTEXITCODE -ge 8) { Stop-Backup "robocopy failed for $from (code $LASTEXITCODE)." }
}

$repo = Split-Path -Parent $PSScriptRoot
$workspace = Split-Path -Parent $repo
$source = Join-Path $workspace 'private'
$wsName = '_Workspace'

if (-not $env:OneDrive) { Stop-Backup "OneDrive is not set up on this PC." }
if (-not (Test-Path (Join-Path $source 'docs'))) { Stop-Backup "No private\docs folder at $source. Nothing copied." }
if (Test-Path (Join-Path $source $wsName)) { Stop-Backup "private\ has a folder named $wsName; that name is kept for the workspace files." }
# Guard: never mirror an (almost) empty folder over a full backup.
$count = (Get-ChildItem $source -Recurse -File -Force | Measure-Object).Count
if ($count -lt 10) { Stop-Backup "Only $count files in $source; that looks wrong. Nothing copied." }

# 1. private\ (the _Workspace folder in the target is excluded, so the mirror keeps it)
Invoke-Mirror $source $Destination @('/XD', (Join-Path $Destination $wsName))
$copied = (Get-ChildItem $Destination -Recurse -File -Force |
    Where-Object { $_.FullName -notlike (Join-Path $Destination "$wsName\*") } | Measure-Object).Count
if ($copied -ne $count) { Stop-Backup "Backup has $copied files, private has $count." }

# 2. Workspace files outside git and private\
$wsDest = Join-Path $Destination $wsName
New-Item -ItemType Directory -Force $wsDest | Out-Null
$memory = Join-Path $env:USERPROFILE ('.claude\projects\' + ($workspace -replace '[:\\]', '-') + '\memory')
$hook = Join-Path $repo '.git\hooks\pre-commit'
$done = @(); $missing = @()

$file = Join-Path $workspace 'CLAUDE.md'
if (Test-Path $file) { Copy-Item $file $wsDest -Force; $done += 'CLAUDE.md' } else { $missing += 'CLAUDE.md' }

$dir = Join-Path $workspace '.claude'
if (Test-Path $dir) { Invoke-Mirror $dir (Join-Path $wsDest '.claude'); $done += '.claude' } else { $missing += '.claude' }

if (Test-Path $hook) {
    New-Item -ItemType Directory -Force (Join-Path $wsDest 'git-hooks') | Out-Null
    Copy-Item $hook (Join-Path $wsDest 'git-hooks') -Force; $done += 'pre-commit hook'
} else { $missing += 'pre-commit hook' }

if (Test-Path $memory) {
    Invoke-Mirror $memory (Join-Path $wsDest 'claude-memory')
    $notes = (Get-ChildItem $memory -File | Measure-Object).Count
    $done += "$notes memory notes"
} else { $missing += 'memory notes' }

@"
# Workspace files (made by gym-app\tools\backup.ps1)

To restore on a new PC (workspace folder: $workspace):
- CLAUDE.md         -> $workspace\CLAUDE.md
- .claude\          -> $workspace\.claude\
- git-hooks\pre-commit -> $repo\.git\hooks\pre-commit (after git clone)
- claude-memory\    -> $memory\
"@ | Set-Content (Join-Path $wsDest 'README.md') -Encoding utf8

Write-Host "Backup done: $count files in $Destination" -ForegroundColor Green
Write-Host "Workspace: $($done -join ', ') in $wsName" -ForegroundColor Green
if ($missing) { Write-Host "Not found, not copied: $($missing -join ', ')" -ForegroundColor Yellow }
