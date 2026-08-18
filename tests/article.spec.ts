import { test, expect } from './fixtures';
import { HomePage, ARTICLE_URL_PATTERN } from '../pages/HomePage';
import { ArticlePage } from '../pages/ArticlePage';

test('article page renders a headline and body content', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  const link = await home.firstArticleLink();
  await link.click();
  await expect(page).toHaveURL(ARTICLE_URL_PATTERN);

  const article = new ArticlePage(page);
  await expect(article.headline).toBeVisible();
  await expect(article.headline).not.toBeEmpty();

  const headlineText = (await article.headline.textContent())?.trim() ?? '';
  await expect(page).toHaveTitle(new RegExp(headlineText.slice(0, 15).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'));

  await expect(article.paragraphs.first()).toBeVisible();
});
