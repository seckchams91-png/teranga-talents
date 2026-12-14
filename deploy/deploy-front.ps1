# ====================================================================
# Déploiement du front sur l'hébergement OVH (ttalent.pro) par SFTP.
# Compile le site, envoie le contenu de dist/ dans www, puis fixe les
# permissions (dossiers 755, fichiers 644) : les droits venus de Windows
# provoquent des erreurs 403 chez Apache.
#
# Usage (PowerShell, depuis la racine du projet) :
#   powershell -ExecutionPolicy Bypass -File deploy\deploy-front.ps1
#
# Le mot de passe FTP OVH est demandé par sftp (connexion chiffrée).
# Le FTP d'OVH n'est pas chiffré (AUTH TLS refusé) : ne pas l'utiliser.
# Le script ajoute ou remplace des fichiers ; il ne supprime rien sur le serveur.
# ====================================================================
param(
  [string]$SshHost = "ftp.cluster129.hosting.ovh.net",
  [string]$SshUser = "ttalenv",
  [string]$RemoteDir = "www",
  [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$dist = Join-Path $root "dist"

if (-not $SkipBuild) {
  Write-Host "==> Compilation (npm run build)"
  Push-Location $root
  try {
    npm run build
    if ($LASTEXITCODE -ne 0) { throw "La compilation a échoué : rien n'a été envoyé." }
  } finally { Pop-Location }
}

if (-not (Test-Path (Join-Path $dist "index.html"))) {
  throw "dist\index.html introuvable : lancer la compilation d'abord."
}

$local = $dist.Replace('\', '/')
$r = $RemoteDir
# assets/ d'abord (et ses droits), .htaccess et index.html en dernier : le site
# en ligne ne référence jamais un fichier pas encore lisible.
$commands = @(
  "put -r `"$local/assets`" $r/"
  "chmod 755 $r/assets"
  "chmod 644 $r/assets/*"
  "put `"$local/.htaccess`" $r/.htaccess"
  "put `"$local/favicon.ico`" $r/favicon.ico"
  "put `"$local/apple-touch-icon.png`" $r/apple-touch-icon.png"
  "chmod 644 $r/favicon.ico"
  "chmod 644 $r/apple-touch-icon.png"
  "put `"$local/index.html`" $r/index.html"
  "chmod 644 $r/.htaccess"
  "chmod 644 $r/index.html"
)
$batch = [IO.Path]::GetTempFileName()
try {
  Set-Content -Path $batch -Value $commands -Encoding ascii
  # L'hôte OVH coupe souvent la 1re connexion (code 255) ; on réessaie.
  # -b arrête au premier échec ; BatchMode=no garde la demande de mot de passe.
  $maxTries = 3
  for ($try = 1; $try -le $maxTries; $try++) {
    Write-Host "==> Envoi vers ${SshUser}@${SshHost}:$r/ (tentative $try/$maxTries)"
    sftp -o BatchMode=no -b $batch "${SshUser}@${SshHost}"
    if ($LASTEXITCODE -eq 0) { break }
    if ($try -eq $maxTries) {
      throw "Échec de l'envoi après $maxTries tentatives (code sftp $LASTEXITCODE)."
    }
    Write-Host "   Connexion coupée, nouvelle tentative…"
    Start-Sleep -Seconds 2
  }
} finally {
  Remove-Item $batch -Force -ErrorAction SilentlyContinue
}

Write-Host ""
Write-Host "Déploiement terminé : https://ttalent.pro"
Write-Host "Ancien dossier à supprimer une fois (FileZilla, en SFTP) : $r/assets/standalone/"

