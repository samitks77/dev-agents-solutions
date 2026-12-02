#Requires -Version 7.4
<#
.SYNOPSIS
Interactively connects an authorized operator to commercial Purview PowerShell.
.DESCRIPTION
Dot-source in the PowerShell session used for subsequent inventory or pilot work.
Does not install modules, persist tokens in this repository, or grant roles.
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory)][ValidateNotNullOrEmpty()][string]$UserPrincipalName,
    [string]$EnvironmentPath = (Join-Path (Join-Path (Split-Path $PSScriptRoot -Parent) '.purview') 'environment.json'),
    [switch]$EnableSearchOnlySession
)
$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'Purview.Common.ps1')
$context = Read-PurviewEnvironment -Path $EnvironmentPath
if (-not (Get-Module -ListAvailable ExchangeOnlineManagement | Where-Object { $_.Version -ge [version]'3.9.0' })) {
    throw 'Install an approved ExchangeOnlineManagement version 3.9.0 or later first. See docs/operations.md.'
}
Import-Module ExchangeOnlineManagement -MinimumVersion 3.9.0 -ErrorAction Stop
$existing = @(Get-ConnectionInformation -ErrorAction Stop | Where-Object { $_.State -eq 'Connected' -and $_.IsEopSession -eq $true })
if ($existing.Count -gt 0) {
    throw 'An existing Security & Compliance session was found. Use a fresh PowerShell session to avoid tenant or imported-command ambiguity.'
}
$connectParameters = @{ UserPrincipalName = $UserPrincipalName; ErrorAction = 'Stop' }
if ($EnableSearchOnlySession) { $connectParameters.EnableSearchOnlySession = $true }
Connect-IPPSSession @connectParameters
Assert-PurviewConnection -Environment $context | Out-Null
Write-Host 'Connected tenant matches local environment. RBAC still controls each command; no policies were changed.'
