# Backs up the private folder (docs, test data, program and phone backups)
# to OneDrive. Run at the end of every session:
#
#   powershell -ExecutionPolicy Bypass -File tools\backup.ps1
#
# Source: the "private" folder next to this repo (C:\Projects\GymLog\private).
# Target: OneDrive\Personal Projects\GymLog\Private Backup.
# The target becomes an exact copy (mirror): a file deleted in private is
# deleted in the backup too. OneDrive's recycle bin keeps deleted files for
# 30 days. Nothing here is ever copied into the repo.

param(
    [string]$Destination = (Join-Path $env:OneDrive 'Personal Projects\GymLog\Private Backup')
)

$ErrorActionPreference = 'Stop'
function Stop-Backup([string]$msg) { Write-Host "Stopped: $msg" -ForegroundColor Red; exit 1 }

$repo = Split-Path -Parent $PSScriptRoot
$source = Join-Path (Split-Path -Parent $repo) 'private'

if (-not $env:OneDrive) { Stop-Backup "OneDrive is not set up on this PC." }
if (-not (Test-Path (Join-Path $source 'docs'))) { Stop-Backup "No private\docs folder at $source. Nothing copied." }
# Guard: never mirror an (almost) empty folder over a full backup.
$count = (Get-ChildItem $source -Recurse -File | Measure-Object).Count
if ($count -lt 10) { Stop-Backup "Only $count files in $source; that looks wrong. Nothing copied." }

robocopy $source $Destination /MIR /COPY:DAT /DCOPY:T /R:2 /W:2 /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { Stop-Backup "robocopy failed (code $LASTEXITCODE)." }

$copied = (Get-ChildItem $Destination -Recurse -File | Measure-Object).Count
if ($copied -ne $count) { Stop-Backup "Backup has $copied files, private has $count." }
Write-Host "Backup done: $count files in $Destination" -ForegroundColor Green
