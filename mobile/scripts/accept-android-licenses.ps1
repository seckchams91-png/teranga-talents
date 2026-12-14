# Affiche les licences du SDK Android : tapez "y" pour accepter chacune.
$env:JAVA_HOME = 'C:\Program Files\Android\Android Studio\jbr'
$sdk = Join-Path $env:LOCALAPPDATA 'Android\Sdk\cmdline-tools\latest\bin\sdkmanager.bat'
if (-not (Test-Path $sdk)) { throw "sdkmanager introuvable : $sdk" }
& $sdk --licenses
