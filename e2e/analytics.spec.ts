import { test, expect } from '@playwright/test'

test.describe('Analytics', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/analytics')
  })

  test('Analytics renders charts without errors', async ({ page }) => {
    // Wait for page to load
    await page.waitForLoadState('networkidle')

    // Verify KPI row is visible
    const kpiSection = page.getByRole('region', {
      name: 'Key Performance Indicators',
    })
    await expect(kpiSection).toBeVisible()

    // Verify KPI cards
    await expect(page.getByText('Total Engagement')).toBeVisible()
    await expect(page.getByText('Active Users')).toBeVisible()
    await expect(page.getByText('Conversion Rate')).toBeVisible()
    await expect(page.getByText('Referral Growth')).toBeVisible()

    // Verify area chart is rendered
    const engagementChart = page.getByRole('region', {
      name: 'Engagement Over Time',
    })
    await expect(engagementChart).toBeVisible()
    await expect(engagementChart.locator('svg')).toBeVisible()
    await expect(engagementChart.locator('.recharts-area')).toBeVisible()

    // Verify line chart for attribution
    const attributionChart = page.getByRole('region', {
      name: 'Widget Attribution',
    })
    await expect(attributionChart).toBeVisible()
    await expect(attributionChart.locator('svg')).toBeVisible()
    await expect(attributionChart.locator('.recharts-line')).toHaveCount(2) // with/without widget

    // Verify confidence band (shaded area)
    await expect(attributionChart.locator('.recharts-area')).toBeVisible()

    // Verify cohort heatmap
    const cohortHeatmap = page.getByRole('region', { name: 'Cohort Analysis' })
    await expect(cohortHeatmap).toBeVisible()
    const heatmapCells = await cohortHeatmap.locator('.heatmap-cell').count()
    expect(heatmapCells).toBeGreaterThanOrEqual(20)

    // Test date range filter
    await page.getByLabel('Date Range').selectOption('last-30-days')

    // Verify charts update (loading state then new data)
    await expect(page.getByText('Loading...')).toBeVisible()
    await expect(page.getByText('Loading...')).not.toBeVisible({
      timeout: 3000,
    })

    // Test segment filter
    await page.getByLabel('Segment').selectOption('new-users')

    // Verify charts update again
    await expect(engagementChart.locator('svg')).toBeVisible()

    // Test campaign filter
    await page.getByLabel('Campaign').selectOption('holiday-2024')

    // Verify filtered data label appears
    await expect(
      page.getByText('Filtered: Holiday 2024 Campaign')
    ).toBeVisible()

    // Test export functionality
    await page.getByRole('button', { name: 'Export' }).click()
    await page.getByRole('menuitem', { name: 'Copy as PNG' }).click()

    // Verify export success message
    await expect(page.getByText('Chart copied as image')).toBeVisible()
  })

  test('chart tooltips show on hover', async ({ page }) => {
    // Wait for charts to load
    await page.waitForSelector('.recharts-area')

    // Hover over a data point in the engagement chart
    const chart = page.getByRole('region', { name: 'Engagement Over Time' })
    const chartArea = chart.locator('.recharts-wrapper')

    // Move to center of chart to trigger tooltip
    await chartArea.hover({ position: { x: 300, y: 150 } })

    // Verify tooltip appears
    await expect(page.locator('.recharts-tooltip-wrapper')).toBeVisible()
    await expect(
      page.locator('.recharts-tooltip-wrapper').getByText(/\d+/)
    ).toBeVisible() // numeric value

    // Test attribution chart tooltip
    const attrChart = page.getByRole('region', { name: 'Widget Attribution' })
    await attrChart
      .locator('.recharts-wrapper')
      .hover({ position: { x: 250, y: 100 } })

    // Verify comparison tooltip
    await expect(
      page.locator('.recharts-tooltip-wrapper').getByText('With Widget')
    ).toBeVisible()
    await expect(
      page.locator('.recharts-tooltip-wrapper').getByText('Without Widget')
    ).toBeVisible()
  })

  test('responsive chart behavior', async ({ page, viewport }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })

    // Verify charts adapt to mobile
    const charts = page.locator('.recharts-wrapper')
    const chartCount = await charts.count()

    for (let i = 0; i < chartCount; i++) {
      const chart = charts.nth(i)
      const box = await chart.boundingBox()
      expect(box?.width).toBeLessThan(360) // Should fit within mobile viewport
    }

    // Test tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 })

    // Verify charts expand
    for (let i = 0; i < chartCount; i++) {
      const chart = charts.nth(i)
      const box = await chart.boundingBox()
      expect(box?.width).toBeGreaterThan(600) // Should use more space on tablet
    }
  })
})
