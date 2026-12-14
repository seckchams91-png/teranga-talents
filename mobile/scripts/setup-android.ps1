$ErrorActionPreference = 'Stop'
$taskMobileRoot = Split-Path -Parent $PSScriptRoot
$taskStudioRoot = Join-Path $env:ProgramFiles 'Android\Android Studio'
$taskSdkRoot = Join-Path $env:LOCALAPPDATA 'Android\Sdk'
$taskJdkDirectory = Get-ChildItem -LiteralPath (Join-Path $env:ProgramFiles 'Microsoft') -Filter 'jdk-21*' -Directory -ErrorAction SilentlyContinue | Select-Object -First 1
$taskJavaRoot = if ($taskJdkDirectory) { $taskJdkDirectory.FullName } else { Join-Path $taskStudioRoot 'jbr' }
$taskPortableJava=Get-ChildItem -LiteralPath (Join-Path $env:LOCALAPPDATA 'TerangaTools\JDK21') -Recurse -Filter java.exe -ErrorAction SilentlyContinue | Select-Object -First 1
if(-not $taskJdkDirectory -and $taskPortableJava){$taskJavaRoot=Split-Path -Parent (Split-Path -Parent $taskPortableJava.FullName)}
if (-not (Test-Path -LiteralPath (Join-Path $taskJavaRoot 'bin\java.exe'))) { throw 'Un JDK 21 ou Android Studio doit être installé avant la configuration du SDK.' }
$env:JAVA_HOME = $taskJavaRoot
$env:JAVA_TOOL_OPTIONS = "$env:JAVA_TOOL_OPTIONS -Djava.net.preferIPv4Stack=true".Trim()
$env:ANDROID_HOME = $taskSdkRoot
$env:ANDROID_SDK_ROOT = $taskSdkRoot
$env:PATH = "$(Join-Path $taskJavaRoot 'bin');$env:PATH"
$taskManager = Join-Path $taskSdkRoot 'cmdline-tools\latest\bin\sdkmanager.bat'
if (-not (Test-Path -LiteralPath $taskManager)) {
 $taskZip = Join-Path $env:TEMP 'teranga-commandlinetools-win-15859902.zip'
 if (-not (Test-Path -LiteralPath $taskZip)) {
  curl.exe -4 -L --fail --silent --show-error --connect-timeout 15 --retry 2 --output $taskZip https://dl.google.com/android/repository/commandlinetools-win-15859902_latest.zip
  if ($LASTEXITCODE -ne 0) { throw 'Téléchargement du SDK Android échoué.' }
 }
 if ((Get-FileHash -LiteralPath $taskZip -Algorithm SHA256).Hash.ToLowerInvariant() -ne '90ae805d20434428bffcb699c290860f19bb5f66a67e6b330067e3de801fb04a') { throw 'Empreinte du SDK invalide.' }
 $taskExtract = Join-Path $env:TEMP ('teranga-sdk-' + [Guid]::NewGuid().ToString('N'))
 Expand-Archive -LiteralPath $taskZip -DestinationPath $taskExtract
 New-Item -ItemType Directory -Force (Join-Path $taskSdkRoot 'cmdline-tools') | Out-Null
 Move-Item -LiteralPath (Join-Path $taskExtract 'cmdline-tools') -Destination (Join-Path $taskSdkRoot 'cmdline-tools\latest')
}
[Environment]::SetEnvironmentVariable('ANDROID_HOME', $taskSdkRoot, 'User')
[Environment]::SetEnvironmentVariable('ANDROID_SDK_ROOT', $taskSdkRoot, 'User')
# Les licences du SDK sont nécessaires à sa compilation ; installation autorisée par l’utilisateur.
(1..30 | ForEach-Object { 'y' }) | & $taskManager "--sdk_root=$taskSdkRoot" --licenses
if ($LASTEXITCODE -ne 0) { throw 'Acceptation des licences Android échouée.' }
& $taskManager "--sdk_root=$taskSdkRoot" 'platform-tools' 'platforms;android-36' 'build-tools;36.0.0' 'build-tools;35.0.0'
if ($LASTEXITCODE -ne 0) { throw 'Installation des composants Android échouée.' }
$taskProperties = 'sdk.dir=' + $taskSdkRoot.Replace('\','/')
Set-Content -LiteralPath (Join-Path $taskMobileRoot 'android\local.properties') -Value $taskProperties -Encoding ascii
if (-not [Environment]::GetEnvironmentVariable('JAVA_HOME','User')) { [Environment]::SetEnvironmentVariable('JAVA_HOME',$taskJavaRoot,'User') }
$taskUserPath=[Environment]::GetEnvironmentVariable('Path','User')
$taskUserEntries=@($taskUserPath -split ';' | Where-Object {$_})
foreach($taskEntry in @((Join-Path $taskJavaRoot 'bin'),(Join-Path $taskSdkRoot 'platform-tools'),(Join-Path $taskSdkRoot 'cmdline-tools\latest\bin'))){if($taskUserEntries -notcontains $taskEntry){$taskUserEntries+=$taskEntry}}
[Environment]::SetEnvironmentVariable('Path',($taskUserEntries -join ';'),'User')
Write-Output "SDK prêt : $taskSdkRoot"
& (Join-Path $taskJavaRoot 'bin\java.exe') -version

$taskGradleConfigDirectory=Join-Path $taskMobileRoot 'android\.gradle'
New-Item -ItemType Directory -Force $taskGradleConfigDirectory | Out-Null
Set-Content -LiteralPath (Join-Path $taskGradleConfigDirectory 'config.properties') -Value ('java.home='+$taskJavaRoot.Replace('\','/')) -Encoding ascii
