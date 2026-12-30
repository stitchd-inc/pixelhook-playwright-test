# pixelhook-playwright-test

A small plant shop whose Playwright screenshots are reviewed with [Pixelhook](https://pixelhook.dev/docs/visual-reviews).
It has no framework and no build step.

```sh
npm ci
npx playwright install chromium
npm start   # http://localhost:3000
npm test    # writes 18 screenshots to pixelhook/
```

`tests/shop.spec.js` takes 6 screenshots in 3 looks each: desktop, `@mobile` and `@dark`. The `pixelhook/` folder is not
committed. Upload it only from GitHub Actions, because other computers have other fonts.

## Set up the reviews

1. In Pixelhook, create a project. Open Project Settings > Visual Reviews and connect this repository.
2. Choose **Playwright tests** and copy the workflow to `.github/workflows/pixelhook-visual-review-images.yml`. Its
   default commands fit this repository.
3. Push it to `main`. The first run creates the baseline.

To see a review, change a color in `public/style.css` in a pull request.
