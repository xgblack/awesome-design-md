import { test, expect } from '@playwright/test'
test.beforeEach(async ({ page }) => {
  await page.goto('examples/meta/index.html')
})
test('官方开箱影像切换构图，状态和图片同步', async ({ page }) => {
  const initial = await page
    .locator('#glasses')
    .evaluate((image) => (image as HTMLImageElement).src)
  await page.locator('[data-view=portrait]').click()
  await expect(page.locator('#glasses')).toHaveAttribute('src', /official-unboxing-mobile/)
  await expect(page.locator('#glasses')).toHaveAttribute('alt', /纵向开箱近景/)
  await expect(page.locator('#view-status')).toContainText('02 / 02')
  await page.locator('[data-view=wide]').click()
  await expect(page.locator('#glasses')).toHaveAttribute('src', initial!)
  await expect(page.locator('[data-view=wide]')).toHaveAttribute('aria-pressed', 'true')
})
test('笔记反映所选主题并支持键盘关闭归焦', async ({ page }) => {
  await page.locator('#reading').selectOption('everyday')
  await expect(page.locator('#reading-note')).toContainText('双手取出眼镜')
  await page.locator('#summary').click()
  await expect(page.locator('#result-title')).toHaveText('日常与场景')
  await expect(page.locator('#result-copy')).toContainText('双手取出眼镜')
  await page.keyboard.press('Escape')
  await expect(page.locator('#result')).not.toBeVisible()
  await expect(page.locator('#summary')).toBeFocused()
})
