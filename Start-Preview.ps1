$ErrorActionPreference = 'Stop'
$pidFile = Join-Path $PSScriptRoot '.preview.pid'
if (Test-Path $pidFile) {
    $previewProcess = Get-Process -Id ([int](Get-Content $pidFile)) -ErrorAction SilentlyContinue
    if ($previewProcess -and $previewProcess.ProcessName -eq 'node') {
        Write-Output 'Preview already running: http://127.0.0.1:5190/?interface=modern'
        exit
    }
}
$nodePath = (Get-Command node).Source
$previewProcess = Start-Process -FilePath $nodePath -ArgumentList ('"' + (Join-Path $PSScriptRoot 'preview-server.mjs') + '"') -WorkingDirectory $PSScriptRoot -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $PSScriptRoot '.preview.stdout.log') -RedirectStandardError (Join-Path $PSScriptRoot '.preview.stderr.log')
$previewProcess.Id | Set-Content $pidFile
Write-Output 'Preview: http://127.0.0.1:5190/?interface=modern'
