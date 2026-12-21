import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.smashsense.app',
  appName: 'SmashSense',
  webDir: 'dist',
  backgroundColor: '#0A0A0C',
  server: {
    androidScheme: 'https',
    cleartext: false,
  },
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
    backgroundColor: '#0A0A0C',
  },
};

export default config;
