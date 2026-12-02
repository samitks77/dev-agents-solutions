#Requires -Version 7.4
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$SourceRoot,
    [Parameter(Mandatory)][string]$TemporaryRoot
)
$ErrorActionPreference = 'Stop'

function Assert-True {
    param([bool]$Condition, [string]$Message)
    if (-not $Condition) { throw "Assertion failed: $Message" }
}

function Assert-Throws {
    param([scriptblock]$Action, [string]$Pattern)
    $caught = $false
    try { & $Action | Out-Null }
    catch {
        $caught = $true
        if ($_.Exception.Message -notmatch $Pattern) { throw }
    }
    if (-not $caught) { throw "Expected an error matching: $Pattern" }
}

$scripts = @(Get-ChildItem -LiteralPath (Join-Path $SourceRoot 'scripts') -Filter '*.ps1' -File)
$scripts += Get-Item -LiteralPath (Join-Path $SourceRoot 'install.ps1')
foreach ($file in $scripts) {
    $tokens = $null
    $errors = $null
    $null = [System.Management.Automation.Language.Parser]::ParseFile($file.FullName, [ref]$tokens, [ref]$errors)
    Assert-True ($errors.Count -eq 0) ("PowerShell parse errors in " + $file.Name + ': ' + ($errors.Message -join '; '))
}

$temporary = Join-Path $TemporaryRoot ('dsecops-ps-' + [guid]::NewGuid().ToString('N'))
[System.IO.Directory]::CreateDirectory((Join-Path $temporary '.purview')) | Out-Null
$environmentPath = Join-Path (Join-Path $temporary '.purview') 'environment.json'
$configPath = Join-Path $temporary 'pilot.json'
$pilot = Join-Path (Join-Path $SourceRoot 'scripts') 'Deploy-DlpPilot.ps1'
$inventory = Join-Path (Join-Path $SourceRoot 'scripts') 'Get-PurviewInventory.ps1'
$tenant = '11111111-2222-4333-8444-555555555555'
$global:DSecOpsMock = @{
    Reads = 0; Writes = 0; Created = $false; RuleFails = $false; Existing = $false
    ReportedMode = 'TestWithoutNotifications'; InventoryFails = $false
    Session = [pscustomobject]@{
    State = 'Connected'
    IsEopSession = $true
    ConnectionUri = 'https://nam12b.ps.compliance.protection.outlook.com'
    TenantID = $tenant
    ModulePrefix = ''
    }
}
$mock = $global:DSecOpsMock
$context = @{
    schemaVersion = 1; tenantId = $null; cloud = 'commercial'; approvalRequired = $true
}
$config = @{
    schemaVersion = 1; policyName = 'DSecOps-Synthetic-Test'
    exchangeLocations = @('pilot@tenant.example')
    sensitiveInformationType = 'U.S. Social Security Number (SSN)'
}

function Save-TestJson {
    param([string]$Path, $Value)
    [System.IO.File]::WriteAllText($Path, ($Value | ConvertTo-Json -Depth 10))
}
function Get-ConnectionInformation {
    [CmdletBinding()]param()
    $global:DSecOpsMock.Reads++
    return $global:DSecOpsMock.Session
}
function Get-DlpCompliancePolicy {
    [CmdletBinding()]param([string]$Identity)
    $global:DSecOpsMock.Reads++
    if ($Identity -and $global:DSecOpsMock.Created) { return [pscustomobject]@{ Name = 'DSecOps-Synthetic-Test'; Mode = $global:DSecOpsMock.ReportedMode } }
    if ($global:DSecOpsMock.Existing -or $global:DSecOpsMock.Created) { return [pscustomobject]@{ Name = 'DSecOps-Synthetic-Test'; Mode = 'TestWithoutNotifications' } }
}
function Get-DlpSensitiveInformationType {
    [CmdletBinding()]param([string]$Identity)
    $global:DSecOpsMock.Reads++
    return [pscustomobject]@{ Name = $Identity }
}
function New-DlpCompliancePolicy {
    [CmdletBinding()]param(
        [string]$Name, [string[]]$ExchangeLocation, [string]$Mode,
        [Parameter(Mandatory)][AllowNull()]$SharePointLocation,
        [Parameter(Mandatory)][AllowNull()]$OneDriveLocation,
        [Parameter(Mandatory)][AllowNull()]$TeamsLocation,
        [Parameter(Mandatory)][AllowNull()]$EndpointDlpLocation,
        [Parameter(Mandatory)][AllowNull()]$OnPremisesScannerDlpLocation,
        [Parameter(Mandatory)][AllowNull()]$PowerBIDlpLocation,
        [Parameter(Mandatory)][AllowNull()]$ThirdPartyAppDlpLocation
    )
    Assert-True ($Mode -eq 'TestWithoutNotifications') 'Policy must never enforce.'
    Assert-True ($ExchangeLocation.Count -eq 1 -and $ExchangeLocation[0] -eq 'pilot@tenant.example') 'Policy scope must be the pilot.'
    foreach ($location in @('SharePointLocation', 'OneDriveLocation', 'TeamsLocation', 'EndpointDlpLocation', 'OnPremisesScannerDlpLocation', 'PowerBIDlpLocation', 'ThirdPartyAppDlpLocation')) {
        Assert-True ($PSBoundParameters.ContainsKey($location) -and $null -eq $PSBoundParameters[$location]) 'Every other workload must be explicitly excluded.'
    }
    $global:DSecOpsMock.Writes++
    $global:DSecOpsMock.Created = $true
}
function New-DlpComplianceRule {
    [CmdletBinding()]param([string]$Name, [string]$Policy, [hashtable[]]$ContentContainsSensitiveInformation, [bool]$GenerateAlert)
    Assert-True $GenerateAlert 'Only an alert action is expected.'
    Assert-True ($ContentContainsSensitiveInformation.Count -eq 1) 'Exactly one SIT is expected.'
    $global:DSecOpsMock.Writes++
    if ($global:DSecOpsMock.RuleFails) { throw 'Synthetic rule creation failure' }
}
function Get-Label {
    [CmdletBinding()]param()
    if ($global:DSecOpsMock.InventoryFails) { throw 'Synthetic missing permission' }
    @(@{ RawContent = 'never-export-this' }, @{ Identity = 'never-export-person' })
}
function Get-LabelPolicy { [CmdletBinding()]param(); @{ Name = 'private-policy-name' } }
function Get-RetentionCompliancePolicy { [CmdletBinding()]param(); @() }
function Get-ComplianceTag { [CmdletBinding()]param(); @() }

try {
    Save-TestJson $environmentPath $context
    Save-TestJson $configPath $config
    $preview = & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -WhatIf
    Assert-True ($preview.status -eq 'Planned' -and $preview.mode -eq 'TestWithoutNotifications') 'Offline preview must be an explicit plan.'
    Assert-True ($mock.Reads -eq 0 -and $mock.Writes -eq 0) 'WhatIf must not read or write a service.'
    $config.exchangeLocations = @(1..25 | ForEach-Object { "pilot$_@tenant.example" })
    Save-TestJson $configPath $config
    $maximum = & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -WhatIf
    Assert-True ($maximum.mailboxCount -eq 25) 'Exactly 25 pilot addresses must be accepted in a preview.'
    $config.exchangeLocations += 'pilot26@tenant.example'
    Save-TestJson $configPath $config
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -WhatIf } '1-25'
    $config.exchangeLocations = @('pilot@tenant.example')
    Save-TestJson $configPath $config

    $context.tenantId = $tenant
    Save-TestJson $environmentPath $context
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -Confirm:$false } 'ApproveChange'
    Assert-True ($mock.Writes -eq 0) 'Unapproved change must never write.'
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -ApproveChange -Confirm:$false } 'ChangeReference'
    $context.approvalRequired = 'true'
    Save-TestJson $environmentPath $context
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -WhatIf } 'approvalRequired must be true'
    $context.approvalRequired = $true
    Save-TestJson $environmentPath $context

    $config.exchangeLocations = @('All')
    Save-TestJson $configPath $config
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -WhatIf } 'explicit mailbox'
    $config.exchangeLocations = @('*.example')
    Save-TestJson $configPath $config
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -WhatIf } 'explicit mailbox'
    $config.exchangeLocations = @('pilot?@tenant.example')
    Save-TestJson $configPath $config
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -WhatIf } 'explicit mailbox'
    $config.exchangeLocations = @('pilot@tenant.example', 'pilot@tenant.example')
    Save-TestJson $configPath $config
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -WhatIf } 'Duplicate'
    $config.exchangeLocations = @('pilot@tenant.example')
    $config.mode = 'Enable'
    Save-TestJson $configPath $config
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -WhatIf } 'Invalid pilot configuration'
    $config.Remove('mode')
    Save-TestJson $configPath $config

    $mock.Session.TenantID = 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee'
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -ApproveChange -ChangeReference 'TEST-ONLY' -Confirm:$false } 'does not match'
    Assert-True ($mock.Writes -eq 0) 'Wrong tenant must never write.'
    $mock.Session.TenantID = $tenant
    $mock.Session.ModulePrefix = 'Ambiguous'
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -ApproveChange -ChangeReference 'TEST-ONLY' -Confirm:$false } 'Prefixed'
    $mock.Session.ModulePrefix = ''
    $context.cloud = 'gcc-high'
    Save-TestJson $environmentPath $context
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -WhatIf } 'commercial tenants only'
    $context.cloud = 'commercial'
    Save-TestJson $environmentPath $context

    $mock.Existing = $true
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -ApproveChange -ChangeReference 'TEST-ONLY' -Confirm:$false } 'already exists'
    Assert-True ($mock.Writes -eq 0) 'Existing policies must never be overwritten.'
    $mock.Existing = $false
    $created = & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -ApproveChange -ChangeReference 'TEST-ONLY' -Confirm:$false
    Assert-True ($created.status -eq 'CreatedSimulation' -and $mock.Writes -eq 2) 'Approved pilot must create exactly a simulation policy and one rule.'

    $mock.Created = $false
    $mock.RuleFails = $true
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -ApproveChange -ChangeReference 'TEST-ONLY' -Confirm:$false } 'may already exist'
    Assert-True $mock.Created 'Partial provisioning must be reported, not silently deleted.'
    $mock.RuleFails = $false
    $mock.Created = $false
    $mock.ReportedMode = 'Enable'
    Assert-Throws { & $pilot -ConfigPath $configPath -EnvironmentPath $environmentPath -ApproveChange -ChangeReference 'TEST-ONLY' -Confirm:$false } 'unexpected policy mode'
    $mock.ReportedMode = 'TestWithoutNotifications'
    $mock.Created = $false

    $outputPath = Join-Path (Join-Path (Join-Path $temporary '.purview') 'evidence') 'counts.json'
    $beforeWrites = $mock.Writes
    $mock.InventoryFails = $true
    Assert-Throws { & $inventory -EnvironmentPath $environmentPath -OutputPath $outputPath } 'Synthetic missing permission'
    Assert-True (-not (Test-Path -LiteralPath $outputPath)) 'Failed inventory must not leave a success-shaped partial report.'
    $mock.InventoryFails = $false
    & $inventory -EnvironmentPath $environmentPath -OutputPath $outputPath
    Assert-True ($mock.Writes -eq $beforeWrites) 'Inventory must be read-only.'
    $report = Get-Content -LiteralPath $outputPath -Raw
    Assert-True ($report -notmatch 'never-export|private-policy-name') 'Inventory must not export raw fields, identities or policy names.'
    $parsed = $report | ConvertFrom-Json
    Assert-True ($parsed.counts.sensitivityLabels -eq 2 -and $parsed.counts.labelPublicationPolicies -eq 1) 'Inventory must count real mock outputs.'
    Assert-Throws { & $inventory -EnvironmentPath $environmentPath -OutputPath $outputPath } 'already exists|exists'
    Assert-Throws { & $inventory -EnvironmentPath $environmentPath -OutputPath (Join-Path $temporary 'outside.json') } 'inside the private'
    Assert-True (-not (Test-Path -LiteralPath (Join-Path $temporary 'outside.json'))) 'Inventory cannot export outside private context.'
    Write-Host 'PowerShell safety checks passed.'
}
finally {
    Remove-Item -LiteralPath $temporary -Recurse -Force
    Remove-Variable DSecOpsMock -Scope Global
}
