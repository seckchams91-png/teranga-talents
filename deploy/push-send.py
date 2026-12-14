#!/usr/bin/env python3
"""Envoie les notifications push de l'application mobile (appelé par video-worker.sh).

Entrée (stdin), une ligne par notification, séparée par des tabulations :
    plateforme  jeton  titre  texte  conversation
Sortie (stdout) : les jetons invalides (application désinstallée, déconnexion),
que le service supprime de public.push_tokens. Journal sur stderr.

Configuration (variables d'environnement, fichiers hors du dépôt) :
  FCM_SERVICE_ACCOUNT  chemin du JSON de compte de service Firebase (Android)
  APNS_KEY             chemin de la clé .p8 Apple (iOS)
  APNS_KEY_ID, APNS_TEAM_ID, APNS_TOPIC (pro.ttalent.mobile), APNS_SANDBOX=1 en test
Seulement la bibliothèque standard, openssl et curl.
"""
import base64, json, os, subprocess, sys, tempfile, time
import urllib.error, urllib.parse, urllib.request


def b64(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def sign(key_pem: str, data: bytes) -> bytes:
    with tempfile.NamedTemporaryFile("w", suffix=".pem", delete=False) as f:
        f.write(key_pem)
        path = f.name
    try:
        return subprocess.run(["openssl", "dgst", "-sha256", "-sign", path],
                              input=data, capture_output=True, check=True).stdout
    finally:
        os.unlink(path)


def der_to_raw(sig: bytes) -> bytes:
    """Signature ECDSA DER -> r||s (64 octets) pour le JWT ES256 d'Apple."""
    i = 2 if sig[1] < 0x80 else 3
    out = b""
    for _ in range(2):
        n = sig[i + 1]
        out += sig[i + 2:i + 2 + n].lstrip(b"\0").rjust(32, b"\0")
        i += 2 + n
    return out


def jwt(header: dict, claims: dict, key_pem: str, ec: bool = False) -> str:
    head = b64(json.dumps(header).encode()) + "." + b64(json.dumps(claims).encode())
    sig = sign(key_pem, head.encode())
    return head + "." + b64(der_to_raw(sig) if ec else sig)


# ------------------------------------------------------------------ Android
def fcm_session():
    path = os.environ.get("FCM_SERVICE_ACCOUNT", "")
    if not path or not os.path.isfile(path):
        return None
    sa = json.load(open(path))
    now = int(time.time())
    assertion = jwt({"alg": "RS256", "typ": "JWT"}, {
        "iss": sa["client_email"], "aud": "https://oauth2.googleapis.com/token",
        "scope": "https://www.googleapis.com/auth/firebase.messaging",
        "iat": now, "exp": now + 3000}, sa["private_key"])
    body = urllib.parse.urlencode({
        "grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer", "assertion": assertion}).encode()
    with urllib.request.urlopen("https://oauth2.googleapis.com/token", body, timeout=20) as r:
        return sa["project_id"], json.load(r)["access_token"]


def send_fcm(session, token, title, text, conv) -> bool:
    """Renvoie False si le jeton n'est plus valable."""
    project, access = session
    msg = {"message": {"token": token, "notification": {"title": title, "body": text},
                       "data": {"conversation": conv},
                       "android": {"priority": "high", "notification": {"channel_id": "messages"}}}}
    req = urllib.request.Request(
        f"https://fcm.googleapis.com/v1/projects/{project}/messages:send",
        json.dumps(msg).encode(), {"Authorization": f"Bearer {access}",
                                   "Content-Type": "application/json"})
    try:
        urllib.request.urlopen(req, timeout=20).read()
        return True
    except urllib.error.HTTPError as e:
        detail = e.read().decode(errors="replace")
        if e.code == 404 or "UNREGISTERED" in detail or (e.code == 400 and "token" in detail.lower()):
            return False
        print(f"FCM {e.code} : {detail[:200]}", file=sys.stderr)
        return True


# ------------------------------------------------------------------ iOS
def apns_session():
    path = os.environ.get("APNS_KEY", "")
    kid, team = os.environ.get("APNS_KEY_ID", ""), os.environ.get("APNS_TEAM_ID", "")
    if not (path and os.path.isfile(path) and kid and team):
        return None
    token = jwt({"alg": "ES256", "kid": kid}, {"iss": team, "iat": int(time.time())},
                open(path).read(), ec=True)
    host = "api.sandbox.push.apple.com" if os.environ.get("APNS_SANDBOX") == "1" else "api.push.apple.com"
    return host, token, os.environ.get("APNS_TOPIC", "pro.ttalent.mobile")


def send_apns(session, token, title, text, conv) -> bool:
    host, bearer, topic = session
    if not all(c in "0123456789abcdefABCDEF" for c in token):
        return False
    payload = json.dumps({"aps": {"alert": {"title": title, "body": text}, "sound": "default"},
                          "conversation": conv})
    r = subprocess.run(["curl", "-sS", "--http2", "-o", "/dev/stderr", "-w", "%{http_code}",
                        "-H", f"authorization: bearer {bearer}", "-H", f"apns-topic: {topic}",
                        "-H", "apns-push-type: alert", "-H", "apns-priority: 10",
                        "--data-binary", "@-", f"https://{host}/3/device/{token}"],
                       input=payload.encode(), capture_output=True, timeout=30)
    code = r.stdout.decode().strip()
    if code in ("410",) or (code == "400" and b"BadDeviceToken" in r.stderr):
        return False
    if code != "200":
        print(f"APNs {code} : {r.stderr.decode(errors='replace')[:200]}", file=sys.stderr)
    return True


def main():
    sessions, senders = {}, {"android": (fcm_session, send_fcm), "ios": (apns_session, send_apns)}
    sent = 0
    for line in sys.stdin:
        parts = line.rstrip("\n").split("\t")
        if len(parts) != 5 or parts[0] not in senders:
            continue
        platform, token, title, text, conv = parts
        if platform not in sessions:
            try:
                sessions[platform] = senders[platform][0]()
            except Exception as e:  # configuration invalide : on journalise, on continue
                print(f"{platform} : configuration push invalide ({e})", file=sys.stderr)
                sessions[platform] = None
        if sessions[platform] is None:
            continue
        try:
            if senders[platform][1](sessions[platform], token, title, text, conv):
                sent += 1
            else:
                print(token)
        except Exception as e:
            print(f"{platform} : échec d'envoi ({e})", file=sys.stderr)
    print(f"{sent} notification(s) envoyée(s)", file=sys.stderr)


if __name__ == "__main__":
    main()
