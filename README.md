# CookShare E2E tests

End-to-end UI tests for [CookShare](https://cookshare.lovable.app), a recipe-sharing web app I built.

- **Tool:** Playwright (JavaScript)
- **Browsers:** desktop Chrome and mobile (iPhone 13 viewport)
- **CI/CD:** GitHub Actions, on every push, on pull requests and every day at 06:00 UTC. The HTML report is kept as a build artifact.

## What is tested

| Area | Checks |
|------|--------|
| Feed | page loads, filters are shown, "Desserts" filter shows only desserts, "Tout" resets, search finds a recipe, unknown search shows nothing |
| Recipe page | opens from the feed, readable share URL `/recettes/<author>/<slug>`, ingredients and steps shown, page title matches the recipe, "Retour" goes back, direct link works |

## Run locally

```bash
npm install
npx playwright install chromium
npm test              # all tests, desktop + mobile
npm run test:desktop  # desktop only
npm run report        # open the HTML report
```

To test another environment: `BASE_URL=https://staging.example.com npm test`
