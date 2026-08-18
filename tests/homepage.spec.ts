import { test, expect } from './fixtures';
import { HomePage, ARTICLE_URL_PATTERN } from '../pages/HomePage';

test.describe('Homepage', () => {
  test('loads with the expected title and header', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Search/Subscribe/Sign In collapse into the mobile hamburger menu and are not standalone header buttons on small viewports');
    const home = new HomePage(page);
    await home.goto();
    await expect(page).toHaveTitle(/NZ Herald/);
    await expect(home.logo).toBeVisible();
    await expect(home.searchButton).toBeVisible();
    await expect(home.subscribeButton).toBeVisible();
    await expect(home.signInButton).toBeVisible();
  });

  test('logo links back to the homepage', async ({ page }) => {
    const home = new HomePage(page);
    await page.goto('/nz/');
    await home.logo.click();
    await expect(page).toHaveURL('https://www.nzherald.co.nz/');
  });

  test('clicking a headline opens the matching article', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    const link = await home.firstArticleLink();
    await link.click();
    await expect(page).toHaveURL(ARTICLE_URL_PATTERN);
    await expect(page.locator('h1').first()).toBeVisible();
  });
});
