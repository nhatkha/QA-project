import { test as base, expect } from '@playwright/test';

/**
 * NZ Herald is ad-monetized; ad/interstitial scripts (e.g. Google Vignette) can hijack
 * clicks and navigation mid-test. Blocking known ad/tracking hosts keeps tests focused
 * on site functionality and avoids that flakiness.
 */
const AD_HOST_PATTERNS: RegExp[] = [
  /doubleclick\.net/,
  /googlesyndication\.com/,
  /google-analytics\.com/,
  /googletagmanager\.com/,
  /adservice\.google\./,
  /amazon-adsystem\.com/,
  /imasdk\.googleapis\.com/,
  /pubmatic\.com/,
  /rubiconproject\.com/,
  /casalemedia\.com/,
  /criteo\.com/,
  /taboola\.com/,
  /outbrain\.com/,
];

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route('**/*', (route) => {
      const url = route.request().url();
      if (AD_HOST_PATTERNS.some((pattern) => pattern.test(url))) {
        return route.abort();
      }
      return route.continue();
    });
    page.on('popup', (popup) => popup.close().catch(() => {}));
    await use(page);
  },
});

export { expect };
