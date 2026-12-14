# Compile le paquet Google Play (AAB signé) de Teranga Talents.
# Le mot de passe de la clé est demandé ici et n'est transmis qu'à Gradle,
# le temps de la compilation ; il n'est enregistré nulle part.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$key = Join-Path $env:USERPROFILE '.teranga\teranga-upload.jks'
if (-not (Test-Path -LiteralPath $key)) { throw "Clé introuvable : $key. Lancez d'abord scripts\create-upload-key.ps1." }
# Gradle 8 exige Java 21 (le Java d'Android Studio est trop récent).
$jdk = @(
  (Get-ChildItem -LiteralPath (Join-Path $env:ProgramFiles 'Microsoft') -Filter 'jdk-21*' -Directory -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty FullName),
  (Get-ChildItem -LiteralPath (Join-Path $env:LOCALAPPDATA 'TerangaTools\JDK21') -Recurse -Filter java.exe -ErrorAction SilentlyContinue | Select-Object -First 1 | ForEach-Object { Split-Path -Parent (Split-Path -Parent $_.FullName) })
) | Where-Object { $_ } | Select-Object -First 1
if (-not $jdk) { throw 'Java 21 introuvable.' }
$env:JAVA_HOME = $jdk
Write-Output "Java : $jdk"
$env:PATH = "$(Join-Path $env:JAVA_HOME 'bin');$env:PATH"
# Le SDK peut avoir été installé depuis l'application Claude (dossier virtualisé).
$env:ANDROID_HOME = @(
  (Join-Path $env:LOCALAPPDATA 'Android\Sdk'),
  (Get-Item (Join-Path $env:LOCALAPPDATA 'Packages\Claude_*\LocalCache\Local\Android\Sdk') -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty FullName)
) | Where-Object { $_ -and (Test-Path -LiteralPath (Join-Path $_ 'platforms')) } | Select-Object -First 1
if (-not $env:ANDROID_HOME) { throw 'SDK Android introuvable.' }
Write-Output "SDK Android : $env:ANDROID_HOME"
Set-Content -LiteralPath (Join-Path $root 'android\local.properties') -Value ("sdk.dir=" + ($env:ANDROID_HOME -replace '\\', '/')) -Encoding ascii
$env:JAVA_TOOL_OPTIONS = "$env:JAVA_TOOL_OPTIONS -Djava.net.preferIPv4Stack=true".Trim()

$secure = Read-Host 'Mot de passe de la clé de signature' -AsSecureString
$env:TT_STORE_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure))
$env:TT_KEYSTORE = $key
Push-Location $root
try {
  npm run build; if ($LASTEXITCODE -ne 0) { throw 'Compilation web échouée' }
  npx cap sync android; if ($LASTEXITCODE -ne 0) { throw 'Synchronisation échouée' }
  Push-Location android
  try { .\gradlew.bat bundleRelease --console=plain; if ($LASTEXITCODE -ne 0) { throw 'Compilation Android échouée' } }
  finally { Pop-Location }
  New-Item -ItemType Directory -Force releases | Out-Null
  $out = Join-Path $root 'releases\Teranga-Talents-googleplay.aab'
  Copy-Item -LiteralPath android\app\build\outputs\bundle\release\app-release.aab -Destination $out -Force
  Write-Output "Paquet Google Play prêt : $out"
} finally {
  Remove-Item Env:TT_STORE_PASSWORD -ErrorAction SilentlyContinue
  Pop-Location
}
