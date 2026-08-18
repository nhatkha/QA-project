import { Page, Locator } from '@playwright/test';

export class SearchOverlay {
  readonly page: Page;
  readonly closeButton: Locator;
  readonly searchInput: Locator;
  readonly advancedSearchLink: Locator;
  readonly resultsSummary: Locator;
  readonly latestNewsHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    // The id "queryly-search-toggle" is reused by header/sidebar toggle buttons too (duplicate ids
    // in the page markup); the .close-btn class is unique to the actual overlay close control.
    this.closeButton = page.locator('#queryly-search-toggle.close-btn');
    this.searchInput = page.locator('input[aria-label="Search"]');
    this.advancedSearchLink = page.getByText('Advanced Search');
    // The count is rendered as e.g. "Showing 8, 473 results for" (space after the comma).
    this.resultsSummary = page.getByText(/Showing[\d,\s]+results for/i);
    // Scoped to the results-panel heading div; "Latest news" is also a (hidden, behind the
    // overlay) top-nav link, and a plain text/role match picks that ambiguous duplicate up.
    this.latestNewsHeading = page.locator('div.splash_header-text', { hasText: /latest news/i });
  }

  async search(query: string) {
    await this.searchInput.fill(query);
    await this.page.waitForTimeout(800);
  }

  async close() {
    await this.closeButton.click();
  }

  /** A "popular search" / "shortcuts" pill by its visible label. */
  tag(name: string): Locator {
    return this.page
      .getByRole('button', { name, exact: true })
      .or(this.page.getByRole('link', { name, exact: true }));
  }
}
