import { Page, Locator } from '@playwright/test';

/** NZ Herald article URLs look like /section/slug-with-words/UPPERCASEID12345/ */
const ARTICLE_URL_PATTERN = /\/[a-z0-9-]+\/[A-Z0-9]{20,30}\/?$/;

export class HomePage {
  readonly page: Page;
  readonly logo: Locator;
  readonly menuButton: Locator;
  readonly searchButton: Locator;
  readonly subscribeButton: Locator;
  readonly signInButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.getByRole('link', { name: 'go to homepage' });
    this.menuButton = page.getByRole('button', { name: 'Open main menu' });
    this.searchButton = page.getByRole('button', { name: 'Search', exact: true });
    this.subscribeButton = page.getByRole('button', { name: 'Subscribe', exact: true });
    // Accessible name comes from aria-label ("go to login site"), not the visible "Sign In" text.
    this.signInButton = page.getByRole('button', { name: 'go to login site' });
  }

  async goto() {
    await this.page.goto('/');
  }

  /** Top header nav link for a section, e.g. "New Zealand", "Sport", "World". */
  navLink(name: string): Locator {
    return this.page.locator('header nav a', { hasText: name }).first();
  }

  async openSearch() {
    await this.searchButton.click();
  }

  async openMobileMenu() {
    await this.menuButton.click();
  }

  /** Locates the first real headline link (as opposed to a section link or a promotional/ticker link) within the main content area. */
  async firstArticleLink(): Promise<Locator> {
    const href = await this.page.evaluate((patternSource) => {
      const pattern = new RegExp(patternSource);
      // Scoped to <article> story cards so animated ticker/promo banners (which also
      // point at real article URLs) aren't picked up.
      const links = Array.from(document.querySelectorAll('main article a[href]')) as HTMLAnchorElement[];
      const match = links.find((a) => pattern.test(a.getAttribute('href') || ''));
      return match?.getAttribute('href') ?? null;
    }, ARTICLE_URL_PATTERN.source);

    if (!href) throw new Error('No article link matching the expected URL pattern was found on the homepage');
    return this.page.locator(`a[href="${href}"]`).first();
  }
}

export { ARTICLE_URL_PATTERN };
