import { Page, Locator } from '@playwright/test';

export class MobileMenu {
  readonly page: Page;
  readonly sectionsHeading: Locator;
  readonly subscriptionsHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    // Headings render visually upper-cased via CSS (text-transform), but the DOM text is title case.
    this.sectionsHeading = page.getByText(/^sections$/i);
    this.subscriptionsHeading = page.getByText(/^subscriptions$/i);
  }

  sectionLink(name: string): Locator {
    // Section names are duplicated in a hidden desktop mega-menu; :visible keeps this to
    // the actually-rendered mobile drawer link.
    return this.page.locator('a:visible', { hasText: name }).first();
  }
}
