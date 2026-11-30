import { defineConfig } from 'wxt';
import { sharedConfig, sharedManifest } from '../../wxt.shared';

export default defineConfig({
  ...sharedConfig,
  browser: 'chrome',
  targetBrowsers: ['chrome'],
  outDir: 'extensions/chrome/dist',
  manifest: {
    ...sharedManifest,
    permissions: ['storage', 'sidePanel', 'scripting', 'debugger', 'offscreen', 'notifications'],
  },
});
