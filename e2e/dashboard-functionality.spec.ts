import { test, expect } from '@playwright/test'

test('dashboard functionality works correctly', async ({ page }) => {
  // Navigate to dashboard
  await page.goto('/dashboard')

  // Wait for page to fully load
  await page.waitForLoadState('networkidle')

  // Check that dashboard loads
  await expect(page.locator('h1')).toContainText('Dashboard')

  // Check that metric cards are visible
  await expect(page.locator('text=Campaigns Active')).toBeVisible()
  await expect(page.locator('text=Engagement Rate')).toBeVisible()
  await expect(page.locator('text=Activation Uplift')).toBeVisible()
  await expect(page.locator('text=Referrals This Week')).toBeVisible()

  // Check that metric values are displayed (after loading)
  await page.waitForTimeout(1500) // Wait for loading animation
  await expect(
    page.locator('.text-2xl.font-bold').filter({ hasText: '12' })
  ).toBeVisible() // Campaigns Active
  await expect(
    page.locator('.text-2xl.font-bold').filter({ hasText: '84%' })
  ).toBeVisible() // Engagement Rate

  // Check that recent activity section exists
  await expect(page.locator('text=Recent Activity')).toBeVisible()
  await expect(page.locator('text=Sarah Chen')).toBeVisible()

  // Check that quick actions section exists
  await expect(page.locator('text=Quick Actions')).toBeVisible()
  await expect(page.locator('text=New Campaign')).toBeVisible()
  await expect(page.locator('text=Create Widget')).toBeVisible()
  await expect(page.locator('text=Browse Playbooks')).toBeVisible()
})
