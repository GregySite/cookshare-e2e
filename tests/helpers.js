// Shared helpers for the CookShare tests.

/** Recipe cards on the feed are links to /recettes/<author>/<slug>. */
function recipeCards(page) {
  return page.locator('a[href^="/recettes/"]');
}

/** Opens the feed and waits until the recipes are loaded. */
async function openFeed(page) {
  await page.goto('/');
  await page.getByRole('heading', { name: 'Le Feed' }).waitFor();
  await recipeCards(page).first().waitFor();
}

module.exports = { recipeCards, openFeed };
