import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'

test('command dialog supports keyboard discovery, dismissal and navigation', async ({ page }) => {
  await page.goto('/#experiments')
  const open = page.getByRole('button', { name: '快速跳转', exact: true })
  await open.click()
  const dialog = page.getByRole('dialog', { name: '快速跳转' })
  const search = dialog.getByRole('searchbox')
  await expect(search).toBeFocused()
  await search.fill('无匹配的界面')
  await expect(dialog.getByText('没有找到页面。')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(open).toBeFocused()
  await page.keyboard.press('Control+k')
  await expect(search).toHaveValue('')
  await search.fill('界面系统')
  await search.press('ArrowDown')
  await expect(dialog.getByRole('link', { name: /界面系统/ })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#interface-system$/)
  await expect(page.getByRole('heading', { name: '界面系统', exact: true })).toBeVisible()
})

test('asset chart filters the export and the form validates and downloads real metadata', async ({
  page,
}) => {
  await page.goto('/#interface-system')
  const chart = page.getByRole('group', { name: '按素材类型筛选清单' })
  await chart.getByRole('button', { name: '视频 23' }).click()
  await expect(page.getByRole('combobox', { name: '素材类型' })).toHaveValue('video')
  const exportButton = page.getByRole('button', { name: '导出 23 项素材' })
  await exportButton.click()
  const name = page.getByLabel('清单名称')
  await expect(name).toBeFocused()
  await expect(name).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByRole('alert')).toContainText('请输入清单名称')
  await name.fill('YOYO 视频清单')
  const download = page.waitForEvent('download')
  await exportButton.click()
  const file = await download
  expect(file.suggestedFilename()).toBe('YOYO 视频清单.json')
  const payload = JSON.parse(await readFile((await file.path())!, 'utf8'))
  expect(payload.assets).toHaveLength(23)
  expect(payload.assets.every((asset: { path: string }) => asset.path.endsWith('.mp4'))).toBe(true)
  await expect(page.getByRole('status')).toContainText('已导出 23 项素材')
})
