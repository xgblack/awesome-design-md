import { test, expect } from '@playwright/test'
test('renault: 视角筛选后可进入对应大图', async ({ page }) => {
  await page.goto('examples/renault/index.html')
  await page.locator('#use-case').selectOption('cargo')
  await expect(page.locator('#range-cards article')).toHaveCount(1)
  await page.locator('#range-cards button').click()
  await expect(page.locator('input[value=cargo]')).toBeChecked()
  await expect(page.locator('#config-caption')).toContainText('正面视角')
  await expect(page.locator('#config-image')).toHaveAttribute('src', /official-blue/)
})
test('renault: 视角与图片同步并循环返回', async ({ page }) => {
  await page.goto('examples/renault/index.html')
  await page.locator('input[value=studio]').check()
  await expect(page.locator('#config-image')).toHaveAttribute('src', /official-white/)
  await page.locator('#view-next').click()
  await expect(page.locator('#config-caption')).toContainText('正面视角')
  await page.locator('#view-next').click()
  await expect(page.locator('#config-caption')).toContainText('前侧视角')
})
