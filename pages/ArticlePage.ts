import { Page, Locator } from '@playwright/test';

export class ArticlePage {
  readonly page: Page;
  readonly headline: Locator;
  readonly paragraphs: Locator;

  constructor(page: Page) {
    this.page = page;
    this.headline = page.locator('h1').first();
    this.paragraphs = page.locator('article p, main p');
  }
}
