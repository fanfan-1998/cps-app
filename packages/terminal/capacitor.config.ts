import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sxg2017.terminal',
  appName: '寿仙谷终端',
  webDir: 'www/terminal',
  server: {
    androidScheme: 'https',
    cleartext: true,
  },
  android: {
    allowMixedContent: true,
    backgroundColor: '#ffffff',
  },
  plugins: {
    BarcodeScanning: {
      formats: ['QR_CODE', 'EAN_13', 'EAN_8', 'CODE_128', 'CODE_39'],
    },
    Geolocation: {
      permissions: ['location'],
    },
  },
};

export default config;
