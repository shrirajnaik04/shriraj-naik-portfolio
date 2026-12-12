import { expect, test, type Page } from '@playwright/test'

/**
 * Screenshot baselines (project "visual", desktop Chromium). Baselines are platform-specific and
 * committed for win32 only; update them deliberately with `pnpm test:visual --update-snapshots`.
 * The portrait is served by Cloudinary, so it is masked; deferred sections are rendered in full.
 */
const WIDTHS = [360, 768, 1280, 1920]
const OPTIONS = {
  fullPage: true,
  animations: 'disabled',
  stylePath: 'tests/e2e/visual.css',
  maxDiffPixelRatio: 0.001,
} as const

/**
 * The mono font is `display: optional` and not preloaded, so a first visit lays out in the fallback;
 * a full-page capture resizes the viewport, re-lays out in the real font and can change line wraps
 * mid-shot. Loading once with the font cached makes every capture start in its final layout.
 */
async function open(page: Page, path: string) {
  await page.goto(path)
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  await page.reload()
}

for (const colorScheme of ['light', 'dark'] as const) {
  for (const width of WIDTHS) {
    test(`home at ${width}px in ${colorScheme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
      if (colorScheme === 'dark') await page.addInitScript(() => localStorage.setItem('theme', 'dark'))
      await open(page, '/')
      await expect(page).toHaveScreenshot(`home-${width}-${colorScheme}.png`, {
        ...OPTIONS,
        mask: [page.locator('#home img')],
      })
    })
  }

  test(`Gym Daddy case study at 1280px in ${colorScheme}`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    if (colorScheme === 'dark') await page.addInitScript(() => localStorage.setItem('theme', 'dark'))
    await open(page, '/work/gym-daddy')
    await expect(page).toHaveScreenshot(`gym-daddy-1280-${colorScheme}.png`, OPTIONS)
  })
}
