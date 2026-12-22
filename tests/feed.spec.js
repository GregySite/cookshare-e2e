// @ts-check
const { test, expect } = require('@playwright/test');
const { recipeCards, openFeed } = require('./helpers');

test.describe('Feed', () => {
  test('loads with title, heading and at least one recipe', async ({ page }) => {
    await openFeed(page);
    await expect(page).toHaveTitle(/CookShare/);
    await expect(page.getByRole('heading', { name: 'Le Feed' })).toBeVisible();
    expect(await recipeCards(page).count()).toBeGreaterThan(0);
  });

  test('shows the category and diet filters', async ({ page }) => {
    await openFeed(page);
    for (const name of ['Tout', 'Entrées', 'Plats', 'Desserts']) {
      await expect(page.getByRole('button', { name, exact: true })).toBeVisible();
    }
    // Diet buttons carry an icon next to the label, so match on the label only
    for (const name of ['Casher', 'Sans gluten', 'Végétarien', 'Vegan', 'Sans lactose']) {
      await expect(page.getByRole('button', { name: new RegExp(`^\\W*${name}$`) }).first()).toBeVisible();
    }
  });

  test('"Desserts" filter shows only desserts', async ({ page }) => {
    await openFeed(page);
    await page.getByRole('button', { name: 'Desserts', exact: true }).click();

    const cards = recipeCards(page);
    await expect(cards.first()).toBeVisible();
    const count = await cards.count();
    for (let i = 0; i < count; i++) {
      await expect(cards.nth(i)).toContainText('Dessert');
    }
  });
      
      test('"Plats" filter shows only main dishes', async ({ page }) => {
    await openFeed(page);
    await page.getByRole('button', { name: 'Plats', exact: true }).click();

    const cards = recipeCards(page);
    await expect(cards.first()).toBeVisible();
    const count = await cards.count();
    for (let i = 0; i < count; i++) {
      await expect(cards.nth(i)).toContainText('Plat');
    }
  });

  test('"Tout" brings back every recipe after a filter', async ({ page }) => {
    await openFeed(page);
    const total = await recipeCards(page).count();

    await page.getByRole('button', { name: 'Desserts', exact: true }).click();
    await page.getByRole('button', { name: 'Tout', exact: true }).click();

    await expect(recipeCards(page)).toHaveCount(total);
  });

  test('search finds a recipe by a word of its title', async ({ page }) => {
    await openFeed(page);
    const firstTitle = (await recipeCards(page).first().locator('h3, h2, h4').first().innerText()).trim();
    const word = firstTitle.split(/\s+/).find((w) => w.length >= 5) || firstTitle;

    await page.getByPlaceholder(/Rechercher une recette/).fill(word);

    await expect(recipeCards(page).filter({ hasText: firstTitle }).first()).toBeVisible();
  });

  test('search with an unknown word shows no recipe', async ({ page }) => {
    await openFeed(page);
    await page.getByPlaceholder(/Rechercher une recette/).fill('zzqxwv-no-such-recipe');
    await expect(recipeCards(page)).toHaveCount(0);
  });
});
