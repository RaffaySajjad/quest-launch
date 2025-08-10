import { test, expect } from '@playwright/test'

test.describe('Widgets Builder', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/widgets')
  })

  test('Open Widgets → change appearance → preview updates → copy embed', async ({
    page,
  }) => {
    // Create new widget
    await page.getByRole('button', { name: 'Create Widget' }).click()

    // Fill general settings
    await page.getByLabel('Widget Name').fill('Holiday Challenge Widget')
    await page.getByLabel('Widget Type').selectOption('Interactive Challenge')
    await page.getByLabel('Title').fill('Complete the Holiday Challenge!')
    await page
      .getByLabel('Description')
      .fill('Earn rewards by completing festive tasks')

    // Navigate to appearance settings
    await page.getByRole('tab', { name: 'Appearance' }).click()

    // Change brand color
    await page.getByLabel('Brand Color').fill('#FF6B6B')

    // Verify preview updates with new color
    const preview = page.getByRole('region', { name: 'Widget Preview' })
    await expect(preview).toBeVisible()
    await expect(preview.locator('[style*="#FF6B6B"]')).toBeVisible()

    // Change gradient
    await page.getByLabel('Enable Gradient').check()
    await page.getByLabel('Gradient Start').fill('#FF6B6B')
    await page.getByLabel('Gradient End').fill('#4ECDC4')

    // Verify gradient in preview
    await expect(preview.locator('[style*="gradient"]')).toBeVisible()

    // Change corner radius
    await page.getByLabel('Corner Radius').selectOption('rounded-2xl')

    // Verify rounded corners in preview
    await expect(preview.locator('.rounded-2xl')).toBeVisible()

    // Change density
    await page.getByLabel('Widget Density').selectOption('compact')

    // Verify compact spacing in preview
    await expect(preview.locator('[class*="gap-2"]')).toBeVisible()

    // Navigate to behavior settings
    await page.getByRole('tab', { name: 'Behavior' }).click()

    // Configure behavior
    await page.getByLabel('Auto-open delay').fill('3')
    await page.getByLabel('Show on mobile').check()
    await page.getByLabel('Dismissible').check()

    // Navigate to rewards
    await page.getByRole('tab', { name: 'Rewards' }).click()

    // Add reward
    await page.getByRole('button', { name: 'Add Reward' }).click()
    await page.getByLabel('Reward Type').selectOption('discount')
    await page.getByLabel('Reward Value').fill('20% off next purchase')

    // Save widget
    await page.getByRole('button', { name: 'Save Widget' }).click()

    // Wait for save confirmation
    await expect(page.getByText('Widget saved successfully')).toBeVisible()

    // Open embed modal
    await page.getByRole('button', { name: 'Get Embed Code' }).click()

    // Verify embed modal
    await expect(
      page.getByRole('dialog', { name: 'Embed Widget' })
    ).toBeVisible()

    // Verify script embed code
    const scriptTab = page.getByRole('tabpanel', { name: 'Script' })
    await expect(scriptTab.getByText('<script')).toBeVisible()
    await expect(scriptTab.getByText('widget-id="')).toBeVisible()

    // Switch to React embed
    await page.getByRole('tab', { name: 'React' }).click()

    // Verify React embed code
    const reactTab = page.getByRole('tabpanel', { name: 'React' })
    await expect(reactTab.getByText('<Widget')).toBeVisible()
    await expect(reactTab.getByText('widgetId="')).toBeVisible()

    // Copy embed code
    await page.getByRole('button', { name: 'Copy Script' }).click()

    // Verify copy confirmation
    await expect(page.getByText('Copied to clipboard')).toBeVisible()

    // Verify test mode badge
    await expect(page.getByText('Test Mode')).toBeVisible()
  })

  test('switch between device previews', async ({ page }) => {
    // Open existing widget
    await page.getByText('Referral Quest Widget').click()

    // Default should be desktop preview
    await expect(
      page.getByRole('button', { name: 'Desktop', exact: true })
    ).toHaveAttribute('aria-pressed', 'true')

    // Switch to tablet preview
    await page.getByRole('button', { name: 'Tablet' }).click()

    // Verify preview frame changed
    const preview = page.getByRole('region', { name: 'Widget Preview' })
    await expect(preview).toHaveClass(/max-w-\[768px\]/)

    // Switch to phone preview
    await page.getByRole('button', { name: 'Phone' }).click()

    // Verify preview frame changed to mobile size
    await expect(preview).toHaveClass(/max-w-\[375px\]/)
  })

  test('live form validation', async ({ page }) => {
    // Create new widget
    await page.getByRole('button', { name: 'Create Widget' }).click()

    // Try to save without filling required fields
    await page.getByRole('button', { name: 'Save Widget' }).click()

    // Verify validation errors appear
    await expect(page.getByText('Widget name is required')).toBeVisible()
    await expect(page.getByText('Widget type is required')).toBeVisible()
    await expect(page.getByText('Title is required')).toBeVisible()

    // Fill one field
    await page.getByLabel('Widget Name').fill('Test Widget')

    // Verify that error for that field disappears
    await expect(page.getByText('Widget name is required')).not.toBeVisible()

    // Other errors should still be visible
    await expect(page.getByText('Widget type is required')).toBeVisible()
    await expect(page.getByText('Title is required')).toBeVisible()
  })
})
