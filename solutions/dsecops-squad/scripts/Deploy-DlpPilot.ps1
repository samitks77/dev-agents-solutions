#Requires -Version 7.4
<#
.SYNOPSIS
Creates a narrowly scoped, non-blocking Exchange DLP simulation pilot.
.DESCRIPTION
WhatIf works offline. Live creation requires a matching tenant session, an
explicit approval switch, a change reference, and ShouldProcess confirmation.
Never enables enforcement, alters existing policies, or rolls back by deletion.
#>
[CmdletBinding(SupportsShouldProcess = $true, ConfirmImpact = 'High')]
param(
    [Parameter(Mandatory)][ValidateNotNullOrEmpty()][string]$ConfigPath,
    [string]$EnvironmentPath = (Join-Path (Join-Path (Split-Path $PSScriptRoot -Parent) '.purview') 'environment.json'),
    [switch]$ApproveChange,
    [string]$ChangeReference
)
$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'Purview.Common.ps1')
Assert-PurviewLocalPath -Path $ConfigPath
$config = Get-Content -LiteralPath $ConfigPath -Raw | ConvertFrom-Json -AsHashtable -ErrorAction Stop
$allowed = @('schemaVersion', 'policyName', 'exchangeLocations', 'sensitiveInformationType')
if (@($config.Keys | Where-Object { $_ -notin $allowed }).Count -gt 0 -or $config.schemaVersion -ne 1) {
    throw 'Invalid pilot configuration: expected only schemaVersion, policyName, exchangeLocations and sensitiveInformationType.'
}
if ($config.policyName -isnot [string] -or $config.policyName -notmatch '^[A-Za-z0-9][A-Za-z0-9 _.-]{0,47}$') {
    throw 'policyName must be 1-48 letters, digits, spaces, dots, underscores or hyphens, beginning with a letter or digit.'
}
if ($config.sensitiveInformationType -isnot [string] -or [string]::IsNullOrWhiteSpace($config.sensitiveInformationType)) {
    throw 'sensitiveInformationType must name one existing sensitive information type.'
}
if ($config.exchangeLocations -isnot [array] -or $config.exchangeLocations.Count -lt 1 -or $config.exchangeLocations.Count -gt 25) {
    throw 'exchangeLocations must contain 1-25 explicitly approved pilot mailbox addresses, never All.'
}
foreach ($location in $config.exchangeLocations) {
    if ($location -isnot [string] -or $location -notmatch '^[^@\s*,;]+@[^@\s*,;]+\.[^@\s*,;]+$' -or
        $location.IndexOfAny([char[]]'*?[]') -ge 0) {
        throw 'Every pilot location must be an explicit mailbox address; wildcards and organization-wide scopes are prohibited.'
    }
}
if (@($config.exchangeLocations | Sort-Object -Unique).Count -ne $config.exchangeLocations.Count) {
    throw 'Duplicate pilot mailbox addresses are not allowed.'
}
$context = Read-PurviewEnvironment -Path $EnvironmentPath -AllowOffline:$WhatIfPreference
$plan = [ordered]@{
    status = 'Planned'
    tenantId = $context.tenantId
    policyName = $config.policyName
    mode = 'TestWithoutNotifications'
    mailboxCount = $config.exchangeLocations.Count
    sensitiveInformationType = $config.sensitiveInformationType
    action = 'GenerateAlert only; no blocking, encryption or user notification actions'
}
if ($WhatIfPreference) {
    $null = $PSCmdlet.ShouldProcess($config.policyName, 'Create an Exchange-only DLP simulation policy and detection rule')
    return [pscustomobject]$plan
}
if (-not $ApproveChange -or [string]::IsNullOrWhiteSpace($ChangeReference)) {
    throw 'Live simulation creation requires -ApproveChange and a nonempty -ChangeReference after owner approval. Preview with -WhatIf.'
}
if (@($config.exchangeLocations | Where-Object { $_ -match '@.*\.invalid$' }).Count -gt 0) {
    throw 'Replace synthetic .invalid mailbox addresses with explicitly approved pilot addresses before live creation.'
}
Assert-PurviewConnection -Environment $context | Out-Null
foreach ($command in @('Get-DlpCompliancePolicy', 'Get-DlpSensitiveInformationType', 'New-DlpCompliancePolicy', 'New-DlpComplianceRule')) {
    Get-Command $command -ErrorAction Stop | Out-Null
}
$existing = @(Get-DlpCompliancePolicy -ErrorAction Stop | Where-Object { $_.Name -eq $config.policyName })
if ($existing.Count -gt 0) {
    throw 'A policy with this name already exists. Nothing was changed; inspect it with the owner rather than overwriting it.'
}
$sit = @(Get-DlpSensitiveInformationType -Identity $config.sensitiveInformationType -ErrorAction Stop)
if ($sit.Count -ne 1) { throw 'The sensitive information type must resolve to exactly one existing type.' }
if (-not $PSCmdlet.ShouldProcess("tenant $($context.tenantId), policy $($config.policyName), change $ChangeReference", 'Create an Exchange-only DLP simulation policy and non-blocking detection rule')) {
    Write-Warning 'Operator declined simulation creation; no policies were changed.'
    return
}
try {
    $policyParameters = @{
        Name = $config.policyName
        ExchangeLocation = $config.exchangeLocations
        SharePointLocation = $null
        OneDriveLocation = $null
        TeamsLocation = $null
        EndpointDlpLocation = $null
        OnPremisesScannerDlpLocation = $null
        PowerBIDlpLocation = $null
        ThirdPartyAppDlpLocation = $null
        Mode = 'TestWithoutNotifications'
        ErrorAction = 'Stop'
    }
    New-DlpCompliancePolicy @policyParameters | Out-Null
    New-DlpComplianceRule -Name ($config.policyName + ' - detect') -Policy $config.policyName -ContentContainsSensitiveInformation @(@{ Name = $config.sensitiveInformationType; minCount = 1 }) -GenerateAlert $true -ErrorAction Stop | Out-Null
    $created = Get-DlpCompliancePolicy -Identity $config.policyName -ErrorAction Stop
    if ([string]$created.Mode -ne 'TestWithoutNotifications') {
        throw 'Post-creation verification returned an unexpected policy mode. Stop and investigate immediately.'
    }
}
catch {
    throw "DLP pilot provisioning or verification failed: $($_.Exception.Message) A policy may already exist; inspect it manually. No automatic deletion or enforcement was attempted."
}
$plan.status = 'CreatedSimulation'
$plan.changeReference = $ChangeReference
Write-Warning 'Simulation is not enforcement. Verify policy distribution and matching behavior in Purview before drawing conclusions.'
[pscustomobject]$plan
