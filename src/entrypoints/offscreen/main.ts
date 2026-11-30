import { browser } from '#imports';
import { isOffscreenRequest } from '@/lib/alert-messages';
import { beep } from '@/lib/beep';

/**
 * Offscreen-документ: service worker не умеет играть звук, поэтому сигнал
 * «агент упёрся в рискованное действие» синтезируется здесь через Web Audio.
 */

browser.runtime.onMessage.addListener((msg: unknown, _sender, sendResponse) => {
  if (!isOffscreenRequest(msg)) return;
  beep().then(
    () => sendResponse({ ok: true }),
    (err: unknown) => sendResponse({ ok: false, error: err instanceof Error ? err.message : String(err) }),
  );
  return true;
});
