import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.sabil.app",
  appName: "Sabil",
  webDir: "dist",
  server: {
    androidScheme: "https",
  },
};

export default config;