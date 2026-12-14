# Crée la clé de signature Google Play de Teranga Talents (une seule fois).
# Le mot de passe est saisi par VOUS dans keytool ; il n'est enregistré nulle part.
# La clé est rangée hors du projet : C:\Users\<vous>\.teranga\teranga-upload.jks
# SAUVEGARDEZ ce fichier et son mot de passe (clé USB, coffre-fort) : sans eux,
# impossible de publier une mise à jour de l'application.
$ErrorActionPreference = 'Stop'
$dir = Join-Path $env:USERPROFILE '.teranga'
$key = Join-Path $dir 'teranga-upload.jks'
if (Test-Path -LiteralPath $key) { throw "Une clé existe déjà : $key (ne pas l'écraser)." }
$java = Join-Path $env:ProgramFiles 'Android\Android Studio\jbr\bin\keytool.exe'
if (-not (Test-Path -LiteralPath $java)) { throw 'keytool introuvable (Android Studio requis).' }
New-Item -ItemType Directory -Force $dir | Out-Null
Write-Output 'Choisissez un mot de passe solide (au moins 8 caractères) et notez-le en lieu sûr.'
Write-Output 'Le même mot de passe sert pour le fichier et pour la clé.'
& $java -genkeypair -v -keystore $key -alias teranga-upload -keyalg RSA -keysize 4096 -validity 10000 `
  -dname 'CN=Teranga Talents, O=AFDAL GROUP, L=Dakar, C=SN'
if ($LASTEXITCODE -ne 0) { throw 'Création de la clé échouée.' }
Write-Output ''
Write-Output "Clé créée : $key"
Write-Output 'Sauvegardez maintenant ce fichier ET son mot de passe en lieu sûr.'
