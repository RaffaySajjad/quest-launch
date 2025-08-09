import { test, expect } from '@playwright/test'

test('navigation works correctly', async ({ page }) => {
  await page.goto('/')
  
  // Check that the main heading is visible
  await expect(page.locator('h1')).toContainText('Fun Marketing')
  
  // Check that the page has the correct title
  await expect(page).toHaveTitle(/Fun Marketing/)
  
  // Check that the basic layout is rendered
  await expect(page.locator('main')).toBeVisible()
})