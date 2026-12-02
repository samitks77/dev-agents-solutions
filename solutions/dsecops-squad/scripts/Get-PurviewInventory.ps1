#Requires -Version 7.4
<#
.SYNOPSIS
Collects counts of supported Purview configurations without content or identities.
#>
[CmdletBinding()]
param(
    [string]$EnvironmentPath = (Join-Path (Join-Path (Split-Path $PSScriptRoot -Parent) '.purview') 'environment.json'),
    [string]$OutputPath
)
$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'Purview.Common.ps1')
$context = Read-PurviewEnvironment -Path $EnvironmentPath
Assert-PurviewConnection -Environment $context | Out-Null
$commands = [ordered]@{
    sensitivityLabels = 'Get-Label'
    labelPublicationPolicies = 'Get-LabelPolicy'
    dlpPolicies = 'Get-DlpCompliancePolicy'
    retentionPolicies = 'Get-RetentionCompliancePolicy'
    retentionLabels = 'Get-ComplianceTag'
}
foreach ($command in $commands.Values) {
    Get-Command $command -ErrorAction Stop | Out-Null
}
$counts = [ordered]@{}
foreach ($entry in $commands.GetEnumerator()) {
    $counts[$entry.Key] = @(& $entry.Value -ErrorAction Stop).Count
}
$privateRoot = Split-Path ([System.IO.Path]::GetFullPath($EnvironmentPath)) -Parent
if (-not $OutputPath) {
    $OutputPath = Join-Path (Join-Path $privateRoot 'evidence') ("inventory-{0}.json" -f [datetime]::UtcNow.ToString('yyyyMMddTHHmmssfffffffZ'))
}
$result = [ordered]@{
    schemaVersion = 1
    collectedAt = [datetime]::UtcNow.ToString('o')
    tenantId = $context.tenantId
    cloud = $context.cloud
    counts = $counts
    coverage = 'Selected configuration counts only; not a complete posture, policy effectiveness, license, or compliance assessment.'
}
$written = Write-PurviewPrivateJson -Path $OutputPath -PrivateRoot $privateRoot -Value $result
Write-Host "Read-only inventory saved to $written. No document content or user identities were exported."
