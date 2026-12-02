#Requires -Version 7.4

function Read-PurviewEnvironment {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)][string]$Path,
        [switch]$AllowOffline
    )
    $resolved = [System.IO.Path]::GetFullPath($Path)
    Assert-PurviewLocalPath -Path $resolved
    $context = Get-Content -LiteralPath $resolved -Raw -ErrorAction Stop | ConvertFrom-Json -AsHashtable -ErrorAction Stop
    if ($context -isnot [hashtable] -or $context.schemaVersion -ne 1 -or
        $context.approvalRequired -isnot [bool] -or $context.approvalRequired -ne $true) {
        throw 'Invalid environment: schemaVersion must be 1 and approvalRequired must be true.'
    }
    if ($context.cloud -ne 'commercial') {
        throw 'This automation supports commercial tenants only. Use cloud-specific Microsoft guidance for sovereign tenants.'
    }
    if ($null -eq $context.tenantId -and $AllowOffline) {
        return $context
    }
    $tenantGuid = [guid]::Empty
    if (-not [guid]::TryParseExact([string]$context.tenantId, 'D', [ref]$tenantGuid) -or $tenantGuid -eq [guid]::Empty) {
        throw 'Configure an authorized tenant GUID with env configure before connecting to Microsoft Purview.'
    }
    return $context
}

function Assert-PurviewLocalPath {
    [CmdletBinding()]
    param([Parameter(Mandatory)][string]$Path)
    $current = [System.IO.Path]::GetFullPath($Path)
    while ($current) {
        if (Test-Path -LiteralPath $current) {
            $item = Get-Item -LiteralPath $current -Force -ErrorAction Stop
            if (($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint) -ne 0) {
                throw "Refusing symbolic link or junction: $current"
            }
        }
        $parent = [System.IO.Path]::GetDirectoryName($current)
        if ($parent -eq $current) { break }
        $current = $parent
    }
}

function Assert-PurviewConnection {
    [CmdletBinding()]
    param([Parameter(Mandatory)][hashtable]$Environment)
    Get-Command Get-ConnectionInformation -ErrorAction Stop | Out-Null
    $sessions = @(Get-ConnectionInformation -ErrorAction Stop | Where-Object {
        $_.State -eq 'Connected' -and $_.IsEopSession -eq $true
    })
    if ($sessions.Count -ne 1) {
        throw 'Exactly one connected Security & Compliance REST session is required. Open a fresh PowerShell session and run Connect-Purview.ps1.'
    }
    $session = $sessions[0]
    $endpoint = [uri]$session.ConnectionUri
    if ($endpoint.Scheme -ne 'https' -or $endpoint.DnsSafeHost -notmatch '(^|\.)compliance\.protection\.outlook\.com$') {
        throw 'The active session is not a recognized commercial Security & Compliance endpoint.'
    }
    if ([string]$session.TenantID -ne [string]$Environment.tenantId) {
        throw 'Connected tenant does not match local environment. Stop and reconnect to the authorized tenant in a fresh session.'
    }
    if ($session.ModulePrefix) {
        throw 'Prefixed sessions are not supported by these helpers. Use a fresh, unprefixed session.'
    }
    return $session
}

function Write-PurviewPrivateJson {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)][string]$Path,
        [Parameter(Mandatory)]$Value,
        [Parameter(Mandatory)][string]$PrivateRoot
    )
    $target = [System.IO.Path]::GetFullPath($Path)
    $root = [System.IO.Path]::GetFullPath($PrivateRoot)
    $relative = [System.IO.Path]::GetRelativePath($root, $target)
    if ($relative -eq '.' -or $relative -eq '..' -or $relative.StartsWith('..' + [System.IO.Path]::DirectorySeparatorChar) -or [System.IO.Path]::IsPathRooted($relative)) {
        throw 'Inventory output must be a file inside the private .purview directory.'
    }
    Assert-PurviewLocalPath -Path $target
    $parent = [System.IO.Path]::GetDirectoryName($target)
    [System.IO.Directory]::CreateDirectory($parent) | Out-Null
    $bytes = [System.Text.UTF8Encoding]::new($false).GetBytes(($Value | ConvertTo-Json -Depth 20) + [Environment]::NewLine)
    $stream = [System.IO.File]::Open($target, [System.IO.FileMode]::CreateNew, [System.IO.FileAccess]::Write, [System.IO.FileShare]::None)
    try {
        $stream.Write($bytes, 0, $bytes.Length)
    }
    finally {
        $stream.Dispose()
    }
    return $target
}
