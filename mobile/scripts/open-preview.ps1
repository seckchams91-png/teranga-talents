$ErrorActionPreference='Stop'
$taskMobileRoot=Split-Path -Parent $PSScriptRoot
if(-not (Test-Path -LiteralPath (Join-Path $taskMobileRoot 'node_modules'))){Push-Location $taskMobileRoot;try{npm ci;if($LASTEXITCODE -ne 0){throw 'Installation des dépendances échouée'}}finally{Pop-Location}}
$taskPort=5175
while(Get-NetTCPConnection -LocalPort $taskPort -State Listen -ErrorAction SilentlyContinue){try{$taskManifest=Invoke-RestMethod "http://127.0.0.1:$taskPort/manifest.webmanifest" -TimeoutSec 2;if($taskManifest.short_name -eq 'Teranga'){Start-Process "http://127.0.0.1:$taskPort/#/";exit 0}}catch{};$taskPort++;if($taskPort -gt 5180){throw 'Aucun port disponible entre 5175 et 5180.'}}
$taskLog=Join-Path $taskMobileRoot 'qa\preview-output.log'
$taskErrorLog=Join-Path $taskMobileRoot 'qa\preview-error.log'
Start-Process -FilePath $env:ComSpec -ArgumentList @('/c',"npm run dev -- --port $taskPort") -WorkingDirectory $taskMobileRoot -WindowStyle Hidden -RedirectStandardOutput $taskLog -RedirectStandardError $taskErrorLog
$taskReady=$false
for($taskAttempt=0;$taskAttempt -lt 60;$taskAttempt++){try{$taskResponse=Invoke-WebRequest "http://127.0.0.1:$taskPort/" -UseBasicParsing -TimeoutSec 2;if($taskResponse.StatusCode -eq 200){$taskReady=$true;break}}catch{};Start-Sleep -Milliseconds 500}
if(-not $taskReady){throw "L'aperçu ne répond pas. Consulter $taskErrorLog"}
Start-Process "http://127.0.0.1:$taskPort/#/"
Write-Output "Application ouverte : http://127.0.0.1:$taskPort/#/"
