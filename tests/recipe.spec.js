// @ts-check
const { test, expect } = require('@playwright/test');
const { recipeCards, openFeed } = require('./helpers');

test.describe('Recipe page', () => {
  test('opens from the feed with a readable share URL', async ({ page }) => {
    await openFeed(page);
    await recipeCards(page).first().click();

    // Share links use the format /recettes/<author>/<slug>
    await expect(page).toHaveURL(/\/recettes\/[a-z0-9.-]+\/[a-z0-9-]+$/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('shows ingredients and preparation steps', async ({ page }) => {
    await openFeed(page);
    await recipeCards(page).first().click();

    await expect(page.getByText('Ingrédients', { exact: true })).toBeVisible();
    await expect(page.getByText('Préparation', { exact: true })).toBeVisible();
    await expect(page.getByText(/Pour \d+ personnes?/)).toBeVisible();
  });

  test('page title matches the recipe name', async ({ page }) => {
    await openFeed(page);
    await recipeCards(page).first().click();
    // Wait for the recipe page, otherwise the feed's own heading is read
    await expect(page).toHaveURL(/\/recettes\//);
    await expect(page.getByRole('heading', { level: 1 })).not.toHaveText('Le Feed');

    const name = (await page.getByRole('heading', { level: 1 }).innerText()).trim();
    await expect(page).toHaveTitle(new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  });

  test('"Retour" goes back to the feed', async ({ page }) => {
    await openFeed(page);
    await recipeCards(page).first().click();

    await page.getByRole('link', { name: 'Retour' }).click();
    await expect(page.getByRole('heading', { name: 'Le Feed' })).toBeVisible();
  });

  test('a direct link to a recipe opens it', async ({ page }) => {
    await openFeed(page);
    const href = await recipeCards(page).first().getAttribute('href');

    await page.goto(/** @type {string} */ (href));
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
});
