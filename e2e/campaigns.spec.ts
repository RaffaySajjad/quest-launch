import { test, expect } from '@playwright/test'

test.describe('Campaigns - Quest Management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/campaigns')
  })

  test('create campaign → add quest → mark complete → see confetti/toast', async ({
    page,
  }) => {
    // Create a new campaign
    await page.getByRole('button', { name: 'New Campaign' }).click()

    // Fill campaign details
    await page.getByLabel('Campaign Name').fill('Product Launch Q1')
    await page.getByLabel('Campaign Type').selectOption('Launch')
    await page.getByLabel('Start Date').fill('2025-01-15')
    await page.getByLabel('End Date').fill('2025-03-31')

    // Submit campaign creation
    await page.getByRole('button', { name: 'Create Campaign' }).click()

    // Verify campaign was created
    await expect(page.getByText('Product Launch Q1')).toBeVisible()

    // Add a quest to the campaign
    await page.getByRole('button', { name: 'Add Quest' }).click()

    // Fill quest details
    await page.getByLabel('Quest Title').fill('Write launch blog post')
    await page
      .getByLabel('Description')
      .fill('Create compelling blog post announcing the new product features')
    await page.getByLabel('XP Points').fill('50')
    await page.getByLabel('Due Date').fill('2025-01-20')

    // Select assignee
    await page.getByLabel('Assignee').click()
    await page.getByRole('option', { name: 'John Doe' }).click()

    // Submit quest creation
    await page.getByRole('button', { name: 'Create Quest' }).click()

    // Verify quest appears in the board
    await expect(page.getByText('Write launch blog post')).toBeVisible()
    await expect(page.getByText('50 XP')).toBeVisible()

    // Drag quest from Backlog to In Progress
    const quest = page.getByText('Write launch blog post').locator('..')
    const inProgressColumn = page.getByRole('region', { name: 'In Progress' })

    await quest.dragTo(inProgressColumn)

    // Verify quest moved to In Progress
    await expect(
      inProgressColumn.getByText('Write launch blog post')
    ).toBeVisible()

    // Click on quest to open inspector
    await quest.click()

    // Mark quest as complete
    await page.getByRole('button', { name: 'Mark Complete' }).click()

    // Verify confetti animation (canvas element appears)
    await expect(page.locator('canvas')).toBeVisible()

    // Verify success toast
    await expect(page.getByText('Quest completed!')).toBeVisible()
    await expect(page.getByText('50 XP earned')).toBeVisible()

    // Verify quest moved to Done column
    const doneColumn = page.getByRole('region', { name: 'Done' })
    await expect(doneColumn.getByText('Write launch blog post')).toBeVisible()
  })

  test('view team leaderboard', async ({ page }) => {
    // Toggle leaderboard view
    await page.getByRole('button', { name: 'Leaderboard' }).click()

    // Verify leaderboard is visible
    await expect(page.getByRole('table')).toBeVisible()
    await expect(page.getByRole('columnheader', { name: 'Rank' })).toBeVisible()
    await expect(
      page.getByRole('columnheader', { name: 'Team Member' })
    ).toBeVisible()
    await expect(
      page.getByRole('columnheader', { name: 'XP This Week' })
    ).toBeVisible()

    // Verify crown badge for #1
    const firstRow = page.getByRole('row').nth(1)
    await expect(firstRow.getByRole('img', { name: 'crown' })).toBeVisible()
  })

  test('drag and drop quest between lanes', async ({ page }) => {
    // Find a quest in backlog
    const backlogQuest = page
      .getByRole('region', { name: 'Backlog' })
      .getByText('Design social media graphics')
      .locator('..')

    // Drag to In Progress
    const inProgressColumn = page.getByRole('region', { name: 'In Progress' })
    await backlogQuest.dragTo(inProgressColumn)

    // Verify quest moved
    await expect(
      inProgressColumn.getByText('Design social media graphics')
    ).toBeVisible()

    // Drag to Review
    const reviewColumn = page.getByRole('region', { name: 'Review' })
    await backlogQuest.dragTo(reviewColumn)

    // Verify quest moved
    await expect(
      reviewColumn.getByText('Design social media graphics')
    ).toBeVisible()
  })
})
