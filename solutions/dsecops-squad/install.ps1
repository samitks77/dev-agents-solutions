#Requires -Version 5.1
<#
.SYNOPSIS
Installs a standalone DSecOps Squad project without global installs.
.EXAMPLE
.\install.ps1 -InstallDir "$HOME\dsecops-squad"
.EXAMPLE
.\install.ps1 -RepositoryUrl https://github.com/YOUR-ORG/dsecops-squad-starter-kit.git
#>
[CmdletBinding()]
param(
    [string]$InstallDir = (Join-Path $HOME 'dsecops-squad'),
    [string]$Persona = 'full-purview',
    [string]$SourcePath,
    [string]$RepositoryUrl = $env:DSECOPS_SQUAD_REPOSITORY,
    [string]$Ref = 'main',
    [switch]$InitializeGit
)
$ErrorActionPreference = 'Stop'
Get-Command node -ErrorAction Stop | Out-Null
$major = & node -p "process.versions.node.split('.')[0]"
if ($LASTEXITCODE -ne 0 -or [int]$major -lt 22) {
    throw 'Node.js 22 or later is required. Install a supported Node.js LTS release and retry.'
}
if ($SourcePath -and $RepositoryUrl) {
    throw 'Use -SourcePath OR -RepositoryUrl, not both.'
}
$downloadRoot = $null
try {
    if ($RepositoryUrl) {
        $uri = [uri]$RepositoryUrl
        if ($uri.Scheme -ne 'https' -or -not $uri.Host -or $uri.UserInfo) {
            throw 'RepositoryUrl must be an HTTPS Git URL without embedded credentials.'
        }
        if ($Ref -notmatch '^[A-Za-z0-9][A-Za-z0-9._/-]*$') { throw 'Invalid Git ref.' }
        Get-Command git -ErrorAction Stop | Out-Null
        $downloadRoot = Join-Path ([System.IO.Path]::GetTempPath()) ('dsecops-squad-' + [guid]::NewGuid().ToString('N'))
        New-Item -ItemType Directory -Path $downloadRoot | Out-Null
        $SourcePath = Join-Path $downloadRoot 'source'
        & git clone --depth 1 --single-branch --branch $Ref -- $RepositoryUrl $SourcePath
        if ($LASTEXITCODE -ne 0) { throw 'Repository download failed. Verify the URL, access and ref.' }
        $nestedSource = Join-Path (Join-Path $SourcePath 'solutions') 'dsecops-squad'
        if (Test-Path -LiteralPath (Join-Path (Join-Path $nestedSource 'cli') 'index.js')) {
            $SourcePath = $nestedSource
        }
    }
    elseif (-not $SourcePath) {
        if ($PSScriptRoot -and (Test-Path -LiteralPath (Join-Path $PSScriptRoot 'cli\index.js'))) {
            $SourcePath = $PSScriptRoot
        }
        else {
            throw 'Run this script from a checkout/release, or provide -SourcePath or -RepositoryUrl. No unpublished remote URL is assumed.'
        }
    }
    $SourcePath = (Resolve-Path -LiteralPath $SourcePath -ErrorAction Stop).Path
    $entry = Join-Path (Join-Path $SourcePath 'cli') 'index.js'
    & node $entry init $InstallDir --persona $Persona --no-interactive
    if ($LASTEXITCODE -ne 0) { throw 'Project initialization failed; existing files were not overwritten.' }
    $target = (Resolve-Path -LiteralPath $InstallDir).Path
    if ($InitializeGit) {
        Get-Command git -ErrorAction Stop | Out-Null
        & git -C $target init --quiet
        if ($LASTEXITCODE -ne 0) { throw 'Git initialization failed. The project remains available for inspection.' }
    }
    Push-Location -LiteralPath $target
    try {
        & node (Join-Path (Join-Path $target 'cli') 'index.js') doctor
        if ($LASTEXITCODE -ne 0) { throw 'The installed project failed doctor. Inspect the reported failures before use.' }
    }
    finally {
        Pop-Location
    }
    Write-Host "`nDSecOps Squad installed. No tenant was contacted, no remote was added, and no global tools were installed."
    Write-Host "Set-Location -LiteralPath '$($target.Replace("'", "''"))'"
    Write-Host 'copilot --agent dsecops-squad'
}
finally {
    if ($downloadRoot -and (Test-Path -LiteralPath $downloadRoot)) {
        $resolvedDownload = (Resolve-Path -LiteralPath $downloadRoot).Path
        $expectedParent = [System.IO.Path]::GetFullPath([System.IO.Path]::GetTempPath()).TrimEnd('\', '/')
        if ((Split-Path $resolvedDownload -Parent).TrimEnd('\', '/') -ne $expectedParent -or (Split-Path $resolvedDownload -Leaf) -notmatch '^dsecops-squad-[a-f0-9]{32}$') {
            throw 'Refusing cleanup outside the exact installer-owned temporary download.'
        }
        Remove-Item -LiteralPath $resolvedDownload -Recurse -Force
    }
}
