import { defineConfig } from 'wxt';
import preact from '@preact/preset-vite';

export const sharedConfig = defineConfig({
  srcDir: 'src',
  vite: () => ({
    plugins: [preact()],
  }),
  zip: {
    excludeSources: ['dist/**', 'extensions/*/dist/**'],
  },
});

export const sharedManifest = {
  name: 'LLM Browser Agent',
  description: 'Агент, управляющий браузером через локальную LLM',
  // Разрешение покрывает и страницы агента, и запросы к настроенному LLM-серверу.
  host_permissions: ['<all_urls>'],
  action: {
    default_title: 'Открыть панель агента',
  },
};
