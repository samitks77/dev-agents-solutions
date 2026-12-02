#Requires -Version 7.4
<#
.SYNOPSIS
Creates a source ZIP from the npm allowlist, including dot-directories.
#>
[CmdletBinding()]
param([Parameter(Mandatory)][string]$OutputPath)
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$target = [System.IO.Path]::GetFullPath($OutputPath)
. (Join-Path $PSScriptRoot 'Purview.Common.ps1')
Assert-PurviewLocalPath -Path $target
if (Test-Path -LiteralPath $target) { throw 'Archive output already exists; choose a new path.' }
$original = Get-Location
try {
    Set-Location -LiteralPath $root
    $manifestJson = & npm pack --dry-run --ignore-scripts --json
    if ($LASTEXITCODE -ne 0) { throw 'npm package preflight failed.' }
    $manifest = @($manifestJson | ConvertFrom-Json)[0]
}
finally {
    Set-Location -LiteralPath $original.Path
}
$files = @($manifest.files.path) + '.gitignore'
if (@($files | Where-Object {
    $_ -match '^(\.git/|\.purview/|node_modules/|evidence/|exports/|reports/)' -or
    $_ -match '^\.squad/(log/|orchestration-log/|decisions/inbox/|agents/[^/]+/history\.md$)' -or
    $_ -eq 'dsecops-squad.config.json'
}).Count -gt 0) {
    throw 'Refusing to archive private context or non-distributable paths.'
}
[System.IO.Directory]::CreateDirectory([System.IO.Path]::GetDirectoryName($target)) | Out-Null
$stream = [System.IO.File]::Open($target, [System.IO.FileMode]::CreateNew, [System.IO.FileAccess]::Write, [System.IO.FileShare]::None)
$archive = [System.IO.Compression.ZipArchive]::new($stream, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    foreach ($relative in ($files | Sort-Object -Unique)) {
        $source = Join-Path $root ($relative.Replace('/', [System.IO.Path]::DirectorySeparatorChar))
        Assert-PurviewLocalPath -Path $source
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $source, $relative, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
    }
}
finally {
    $archive.Dispose()
    $stream.Dispose()
}
Write-Host "Created source archive: $target"
