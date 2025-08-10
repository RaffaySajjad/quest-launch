import { test, expect } from '@playwright/test'

test('navigation functionality works correctly', async ({ page }) => {
  // Start at homepage
  await page.goto('/')

  // Wait for page to fully load
  await page.waitForLoadState('networkidle')

  // Check homepage loads
  await expect(page.locator('h1')).toContainText('Fun Marketing')

  // Navigate to dashboard
  await page.goto('/dashboard')

  // Wait for dashboard to load
  await page.waitForLoadState('networkidle')

  // Check sidebar is visible (need to wait for it to render)
  await expect(page.locator('text=Fun Marketing')).toBeVisible({
    timeout: 10000,
  }) // Sidebar title

  // Check all navigation items are present
  await expect(page.locator('a[href="/dashboard"]')).toBeVisible()
  await expect(page.locator('a[href="/campaigns"]')).toBeVisible()
  await expect(page.locator('a[href="/playbooks"]')).toBeVisible()
  await expect(page.locator('a[href="/content"]')).toBeVisible()
  await expect(page.locator('a[href="/widgets"]')).toBeVisible()
  await expect(page.locator('a[href="/referrals"]')).toBeVisible()
  await expect(page.locator('a[href="/analytics"]')).toBeVisible()
  await expect(page.locator('a[href="/settings"]')).toBeVisible()

  // Test navigation to different pages
  await page.click('a[href="/campaigns"]')
  await expect(page.locator('h1')).toContainText('Campaigns')

  await page.click('a[href="/playbooks"]')
  await expect(page.locator('h1')).toContainText('Playbooks')

  await page.click('a[href="/content"]')
  await expect(page.locator('h1')).toContainText('Content')

  await page.click('a[href="/widgets"]')
  await expect(page.locator('h1')).toContainText('Widgets')

  // Check breadcrumbs are working
  await page.goto('/dashboard')
  await expect(page.locator('nav[aria-label="breadcrumb"]')).toBeVisible()
})
