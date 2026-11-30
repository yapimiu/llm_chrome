import { defineConfig } from 'wxt';
import preact from '@preact/preset-vite';

export default defineConfig({
  srcDir: 'src',
  // Сборка в видимую папку dist/ вместо скрытой .output/.
  outDir: 'dist',
  vite: () => ({
    plugins: [preact()],
  }),
  manifest: ({ browser }) => ({
    name: 'LLM Browser Agent',
    description: 'Агент, управляющий браузером через локальную LLM',
    // Агенту нужен доступ к любым страницам; это же разрешение покрывает
    // запросы к LLM-серверу с адресом из настроек (без CORS-проблем на стороне расширения).
    host_permissions: ['<all_urls>'],
    // Firefox не поддерживает chrome.debugger, sidePanel и offscreen. Для него WXT
    // автоматически превращает entrypoint sidepanel в sidebar_action.
    permissions:
      browser === 'firefox'
        ? ['storage', 'scripting', 'notifications']
        : ['storage', 'sidePanel', 'scripting', 'debugger', 'offscreen', 'notifications'],
    ...(browser === 'firefox'
      ? {
          browser_specific_settings: {
            gecko: {
              id: 'llm-browser-agent@yapimiu',
              strict_min_version: '115.0',
              data_collection_permissions: { required: ['none'] },
            },
          },
        }
      : {}),
    action: {
      default_title: 'Открыть панель агента',
    },
  }),
});
