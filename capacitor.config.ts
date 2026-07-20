import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.niranjan.gamehub',
  appName: 'GameHub',
  webDir: 'dist',
  backgroundColor: '#1a1a2e',
  android: {
    allowMixedContent: false,
  },
  ios: {
    contentInset: 'automatic',
  },
};

export default config;
