import { Capacitor } from "@capacitor/core";
import { App } from "@capacitor/app";
import { Browser } from "@capacitor/browser";
import { SplashScreen } from "@capacitor/splash-screen";
import { StatusBar, Style } from "@capacitor/status-bar";
import { PushNotifications } from "@capacitor/push-notifications";
import { supabase } from "../../src/lib/supabase";

export const native = Capacitor.isNativePlatform();

export async function initializeDevice() {
  if (!native) return;
  document.documentElement.classList.add("native-app", `native-${Capacitor.getPlatform()}`);

  await StatusBar.setStyle({ style: Style.Light }).catch(() => {});
  if (Capacitor.getPlatform() === "android")
    await StatusBar.setBackgroundColor({ color: "#ffffff" }).catch(() => {});
  requestAnimationFrame(() => void SplashScreen.hide().catch(() => {}));

  // Bouton retour Android : page précédente, sinon on quitte l'application.
  App.addListener("backButton", ({ canGoBack }) => {
    if (canGoBack) window.history.back();
    else void App.exitApp();
  });

  void setupPush();

  // Liens vers un autre site (articles, YouTube, réseaux) : navigateur du téléphone.
  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      let url: URL;
      try {
        url = new URL(a.href, window.location.href);
      } catch {
        return;
      }
      if (!["http:", "https:"].includes(url.protocol) || url.origin === window.location.origin) return;
      e.preventDefault();
      void Browser.open({ url: url.href });
    },
    true,
  );
}

// Android a besoin du fichier google-services.json (Firebase) : sans lui,
// l'enregistrement ferait planter l'application. VITE_PUSH=1 l'active.
const pushEnabled = Capacitor.getPlatform() === "ios" || import.meta.env.VITE_PUSH === "1";

function openRoute(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

async function setupPush() {
  if (!pushEnabled) return;
  const platform = Capacitor.getPlatform();
  if (platform === "android")
    await PushNotifications.createChannel({
      id: "messages", name: "Messages", description: "Nouveaux messages reçus", importance: 4, visibility: 0,
    }).catch(() => {});

  await PushNotifications.addListener("registration", ({ value }) => {
    void supabase.rpc("register_push_token" as never, { p_token: value, p_platform: platform } as never);
  });
  await PushNotifications.addListener("pushNotificationActionPerformed", ({ notification }) => {
    const c = notification.data?.conversation;
    openRoute(typeof c === "string" && /^[0-9a-f-]{36}$/.test(c) ? `/messages?c=${c}` : "/messages");
  });

  // On demande l'autorisation une fois connecté, pas au premier lancement.
  let asked = false;
  const register = async () => {
    if (asked) return;
    asked = true;
    let perm = await PushNotifications.checkPermissions();
    if (perm.receive === "prompt") perm = await PushNotifications.requestPermissions();
    if (perm.receive === "granted") await PushNotifications.register();
  };
  supabase.auth.onAuthStateChange((event, session) => {
    if (session) void register().catch(() => {});
    // Déconnexion : le téléphone ne reçoit plus les messages de ce compte
    // (le jeton invalidé est purgé par le serveur au prochain envoi).
    if (event === "SIGNED_OUT" && asked) {
      asked = false;
      void PushNotifications.unregister().catch(() => {});
    }
  });
}
