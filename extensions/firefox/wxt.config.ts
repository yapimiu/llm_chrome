import { defineConfig } from 'wxt';
import { sharedConfig, sharedManifest } from '../../wxt.shared';

export default defineConfig({
  ...sharedConfig,
  browser: 'firefox',
  targetBrowsers: ['firefox'],
  outDir: 'extensions/firefox/dist',
  manifest: {
    ...sharedManifest,
    permissions: ['storage', 'scripting', 'notifications'],
    browser_specific_settings: {
      gecko: {
        id: 'llm-browser-agent@yapimiu',
        strict_min_version: '115.0',
        data_collection_permissions: { required: ['none'] },
      },
    },
  },
});
