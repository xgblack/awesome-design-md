import { test, expect } from '@playwright/test'
test('bugatti: 幕后影像与主题说明同步切换', async ({ page }) => {
  await page.goto('examples/bugatti/index.html')
  await page.locator('[data-paint=noir]').click()
  await expect(page.locator('#finish-car')).toHaveAttribute('alt', /Listening Bugatti/)
  await expect(page.locator('#paint-note')).toContainText('聆听')
  await page.locator('[data-paint=ivory]').click()
  await expect(page.locator('#finish-car')).toHaveAttribute('src', /official-study-3/)
})
test('bugatti: 工艺细节和目录返回焦点', async ({ page }) => {
  await page.goto('examples/bugatti/index.html')
  await page.locator('[data-hot=metal]').click()
  await expect(page.locator('#craft-note')).toContainText('表面处理')
  await page.locator('#index-open').click()
  await expect(page.locator('#index')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('#index')).not.toBeVisible()
  await expect(page.locator('#index-open')).toBeFocused()
})
