import { test, expect } from './fixtures';
import { HomePage } from '../pages/HomePage';

test.beforeEach(async ({ isMobile }) => {
  test.skip(isMobile, 'Subscribe/Sign In live inside the mobile hamburger menu, not the header, on small viewports');
});

test('Subscribe button navigates to the subscription offers page', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.subscribeButton.click();
  await expect(page).toHaveURL(/\/my-account\/subscription\/offers\//);
});

test('Sign In button navigates to the identity/login page', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.signInButton.click();
  await expect(page).toHaveURL(/\/my-account\/identity\//);
});
