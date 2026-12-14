$ErrorActionPreference = 'Stop'
$taskMobileRoot=Split-Path -Parent $PSScriptRoot
$taskJdkDirectory=Get-ChildItem -LiteralPath (Join-Path $env:ProgramFiles 'Microsoft') -Filter 'jdk-21*' -Directory -ErrorAction SilentlyContinue | Select-Object -First 1
$taskJavaRoot=if($taskJdkDirectory){$taskJdkDirectory.FullName}else{Join-Path $env:ProgramFiles 'Android\Android Studio\jbr'}
$taskPortableJava=Get-ChildItem -LiteralPath (Join-Path $env:LOCALAPPDATA 'TerangaTools\JDK21') -Recurse -Filter java.exe -ErrorAction SilentlyContinue | Select-Object -First 1
if(-not $taskJdkDirectory -and $taskPortableJava){$taskJavaRoot=Split-Path -Parent (Split-Path -Parent $taskPortableJava.FullName)}
$env:JAVA_TOOL_OPTIONS="$env:JAVA_TOOL_OPTIONS -Djava.net.preferIPv4Stack=true".Trim()
if (Test-Path -LiteralPath (Join-Path $taskJavaRoot 'bin\java.exe')) { $env:JAVA_HOME=$taskJavaRoot; $env:PATH="$(Join-Path $taskJavaRoot 'bin');$env:PATH" }
$env:ANDROID_HOME=Join-Path $env:LOCALAPPDATA 'Android\Sdk'
Push-Location $taskMobileRoot
try { npm run build; if($LASTEXITCODE -ne 0){throw 'Compilation web échouée'}; npx cap sync android; if($LASTEXITCODE -ne 0){throw 'Synchronisation échouée'}; Push-Location android; try { .\gradlew.bat assembleDebug --console=plain; if($LASTEXITCODE -ne 0){throw 'Compilation Android échouée'} } finally { Pop-Location }; New-Item -ItemType Directory -Force releases | Out-Null; Copy-Item -LiteralPath android\app\build\outputs\apk\debug\app-debug.apk -Destination releases\Teranga-Talents-test.apk; Write-Output "APK prêt : $taskMobileRoot\releases\Teranga-Talents-test.apk" } finally { Pop-Location }
