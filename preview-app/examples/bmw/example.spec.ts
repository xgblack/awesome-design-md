import { test, expect } from '@playwright/test'
test('bmw: 实车目录按车身筛选，空结果可以重置', async ({ page }) => {
  await page.goto('examples/bmw/index.html')
  const sources = await page
    .locator('.model-render')
    .evaluateAll((images) => images.map((image) => (image as HTMLImageElement).src))
  expect(new Set(sources).size).toBe(3)
  await page.locator('#body').selectOption('coupe')
  await expect(page.locator('#model-status')).toContainText('没有匹配')
  await page.locator('#reset-models').click()
  await expect(page.locator('.models article:visible')).toHaveCount(3)
})
test('bmw: 目录与车型选择器同步真实图片', async ({ page }) => {
  await page.goto('examples/bmw/index.html')
  await page.locator('#body').selectOption('suv')
  await page.locator('[data-configure-model=space]').click()
  await expect(page.locator('#model')).toHaveValue('space')
  await expect(page.locator('#configured-car')).toHaveAttribute('src', /official-bmw-ix/)
  await page.locator('#model').selectOption('tour')
  await expect(page.locator('#configuration')).toHaveText('BMW i4 / Gran Coupé')
  await expect(page.locator('#configured-car')).toHaveAttribute('src', /official-bmw-i4/)
})
