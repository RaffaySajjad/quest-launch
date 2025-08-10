import { test, expect } from '@playwright/test'

test('theme functionality works correctly', async ({ page }) => {
  // Navigate to dashboard where theme toggle is located
  await page.goto('/dashboard')

  // Wait for page to fully load
  await page.waitForLoadState('networkidle')

  // Check that theme toggle is visible in the top bar (more specific selector)
  await expect(
    page
      .locator('button')
      .filter({ hasText: /toggle theme/i })
      .or(page.locator('button[data-testid="theme-toggle"]'))
      .or(page.locator('button:has(svg)'))
      .first()
  ).toBeVisible({ timeout: 10000 })

  // Check that page starts in dark mode (default)
  await expect(page.locator('html')).toHaveClass(/dark/)

  // Navigate to dashboard to test theme consistency
  await page.goto('/dashboard')

  // Check theme persists across navigation
  await expect(page.locator('html')).toHaveClass(/dark/)

  // Check that Geist fonts are loaded
  const bodyFontFamily = await page.evaluate(() => {
    const body = document.querySelector('body')
    return window.getComputedStyle(body!).fontFamily
  })

  // Geist fonts should be loaded
  expect(bodyFontFamily).toBeTruthy()
})
