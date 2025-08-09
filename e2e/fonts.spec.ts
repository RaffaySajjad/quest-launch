import { test, expect } from '@playwright/test'

test('geist fonts are loaded correctly', async ({ page }) => {
  await page.goto('/')
  
  // Check that Geist Sans font is applied to the body
  const bodyFontFamily = await page.evaluate(() => {
    const body = document.querySelector('body')
    return window.getComputedStyle(body!).fontFamily
  })
  
  // Geist fonts should be loaded (font-family will contain the font name or fallback)
  expect(bodyFontFamily).toBeTruthy()
  
  // Check that CSS variables are set for fonts (Geist uses variable classes)
  const htmlElement = page.locator('html')
  await expect(htmlElement).toHaveClass(/__variable_[a-f0-9]+/)
})