import type { CapacitorConfig } from "@capacitor/cli";
const config: CapacitorConfig = {
  appId: "pro.ttalent.mobile",
  appName: "Teranga Talents",
  webDir: "dist",
  backgroundColor: "#102e22",
  android: { allowMixedContent: false },
  ios: { contentInset: "never" },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 1500,
      backgroundColor: "#102e22",
      showSpinner: false,
    },
    StatusBar: { style: "LIGHT", backgroundColor: "#102e22" },
  },
};
export default config;
