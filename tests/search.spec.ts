import { test, expect } from './fixtures';
import { HomePage } from '../pages/HomePage';
import { SearchOverlay } from '../pages/SearchOverlay';

test.describe('Search', () => {
  test.beforeEach(async ({ isMobile }) => {
    test.skip(isMobile, 'The search trigger lives inside the mobile hamburger menu, not the header, on small viewports');
  });

  test('search icon opens the search overlay', async ({ page }) => {
    const home = new HomePage(page);
    const search = new SearchOverlay(page);
    await home.goto();
    await home.openSearch();
    await expect(search.searchInput).toBeVisible();
    await expect(search.advancedSearchLink).toBeVisible();
  });

  test('typing a query shows matching suggestions', async ({ page }) => {
    const home = new HomePage(page);
    const search = new SearchOverlay(page);
    await home.goto();
    await home.openSearch();
    await search.search('rugby');
    await expect(search.latestNewsHeading).toBeVisible();
  });

  test('clicking a popular search tag runs that search', async ({ page }) => {
    const home = new HomePage(page);
    const search = new SearchOverlay(page);
    await home.goto();
    await home.openSearch();
    await search.tag('lotto').click();
    await expect(search.resultsSummary).toBeVisible();
    await expect(search.searchInput).toHaveValue(/lotto/i);
  });

  test('close button dismisses the overlay', async ({ page }) => {
    const home = new HomePage(page);
    const search = new SearchOverlay(page);
    await home.goto();
    await home.openSearch();
    await expect(search.searchInput).toBeVisible();
    await search.close();
    await expect(search.searchInput).not.toBeVisible();
  });
});
