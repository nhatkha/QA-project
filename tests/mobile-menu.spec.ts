import { test, expect } from './fixtures';
import { HomePage } from '../pages/HomePage';
import { MobileMenu } from '../pages/MobileMenu';

test.use({ viewport: { width: 390, height: 844 } });

test.describe('Mobile menu', () => {
  test('hamburger button opens the menu with sections and subscriptions', async ({ page }) => {
    const home = new HomePage(page);
    const menu = new MobileMenu(page);
    await home.goto();
    await home.openMobileMenu();
    await expect(menu.sectionsHeading).toBeVisible();
    await expect(menu.subscriptionsHeading).toBeVisible();
  });

  test('a section link in the mobile menu navigates correctly', async ({ page }) => {
    const home = new HomePage(page);
    const menu = new MobileMenu(page);
    await home.goto();
    await home.openMobileMenu();
    // "Politics" is a direct link away from the sticky search bar at the top of the panel;
    // sections with a chevron (e.g. "World") expand an accordion submenu instead of navigating,
    // and links right under the sticky search bar can have their clicks intercepted by it.
    await menu.sectionLink('Politics').click();
    await expect(page).toHaveURL(/\/nz\/politics\/$/);
  });

  test('the hamburger button dismisses the mobile menu on a second click', async ({ page }) => {
    const home = new HomePage(page);
    const menu = new MobileMenu(page);
    await home.goto();
    await home.openMobileMenu();
    await expect(menu.sectionsHeading).toBeVisible();
    // The panel's own "Close menu" control renders inconsistently on this site (its presence
    // in the DOM varies between loads); the hamburger button is a toggle and reliably closes
    // the panel on a second click.
    await home.openMobileMenu();
    await expect(menu.sectionsHeading).not.toBeVisible();
  });
});
