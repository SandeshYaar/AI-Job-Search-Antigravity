param(
  [switch]$Force,
  [switch]$DryRun,
  [string]$Project
)
$ErrorActionPreference = 'Stop'
$scriptPath = Join-Path $PSScriptRoot 'install.mjs'
$argsList = @($scriptPath)
if ($Force) { $argsList += '--force' }
if ($DryRun) { $argsList += '--dry-run' }
if ($Project) { $argsList += @('--project', $Project) }
node @argsList
exit $LASTEXITCODE
