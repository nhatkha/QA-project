import { test, expect } from './fixtures';
import { HomePage } from '../pages/HomePage';

const sections: { name: string; path: RegExp }[] = [
  { name: 'New Zealand', path: /\/nz\/$/ },
  { name: 'Sport', path: /\/sport\/$/ },
  { name: 'World', path: /\/world\/$/ },
  { name: 'Business', path: /\/business\/$/ },
  { name: 'Entertainment', path: /\/entertainment\/$/ },
  { name: 'Lifestyle', path: /\/lifestyle\/$/ },
  { name: 'Travel', path: /\/travel\/$/ },
  { name: 'Weather', path: /\/weather\/$/ },
];

for (const section of sections) {
  test(`header nav link "${section.name}" opens the ${section.name} section`, async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.navLink(section.name).click();
    await expect(page).toHaveURL(section.path);
    await expect(page.locator('main')).toBeVisible();
  });
}
