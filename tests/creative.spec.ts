import { readFile } from 'node:fs/promises'
import { test, expect, type Page } from '@playwright/test'

function button(page: Page, name: string) {
  return page.getByRole('button', { name, exact: true })
}

async function openCreative(page: Page, view: string) {
  await page.goto('/#' + view)
  await expect(button(page, '管理简洁风')).toHaveAttribute('aria-pressed', 'true')
  await button(page, '艺术创意风').click()
}

test('filtered artwork browsing, panning and immersive escape preserve the source', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await openCreative(page, 'gallery')
  await page.getByRole('button', { name: /^空间/ }).click()
  const cards = page.locator('.gallery-tile')
  const count = await cards.count()
  expect(count).toBeGreaterThan(1)
  const next = await cards.nth(1).locator('img').getAttribute('src')
  const title = await cards.nth(1).locator('strong').innerText()
  await cards.first().press('Enter')
  const dialog = page.getByRole('dialog')
  const stage = dialog.locator('.viewer-stage')
  const img = stage.locator('img')
  await expect(dialog.locator('.viewer-pages')).toHaveText('1 / ' + count)
  expect(await dialog.evaluate((node) => node.getAnimations({ subtree: true }).length)).toEqual(0)
  await img.evaluate((node) => (node as HTMLImageElement).decode())
  await stage.dblclick()
  await expect(button(page, '重置缩放')).toHaveText('200%')
  const box = (await stage.boundingBox())!
  const x = box.x + box.width / 2,
    y = box.y + box.height / 2
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + 45, y + 15, { steps: 5 })
  await page.mouse.up()
  await expect(img).toHaveAttribute('style', /translate\(45px/)
  await page.keyboard.press('Shift+ArrowRight')
  await expect(img).not.toHaveAttribute('style', /translate\(45px/)
  await button(page, '透明棋盘格').click()
  await page.keyboard.press('ArrowRight')
  await expect(stage).toHaveAttribute('data-surface', 'grid')
  await expect(button(page, '重置缩放')).toHaveText('100%')
  await expect(dialog).toHaveAccessibleName(title)
  await expect(img).toHaveAttribute('src', next!)
  const original = dialog.getByRole('link', { name: '下载原始文件' })
  await expect(original).toHaveAttribute('href', next!)
  const download = page.waitForEvent('download')
  await original.click()
  expect((await download).suggestedFilename()).toBe(next!.split('/').pop())
  await button(page, '铺满窗口').click()
  await expect(dialog).toHaveAccessibleName(title)
  await expect(original).toHaveAttribute('href', next!)
  await page.keyboard.press('Escape')
  await expect(button(page, '铺满窗口')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(cards.first()).toBeFocused()
  await expect(cards).toHaveCount(count)
})

test('creative preview fits narrow screens and follows the filtered asset selection', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await openCreative(page, 'assets')
  await page.getByRole('searchbox').fill('HERO-0')
  const entries = page.getByTestId('asset-entry')
  const second = await entries.nth(1).locator('img').getAttribute('src')
  await entries.first().click()
  await button(page, '下一张').click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('HERO-02')
  await expect(dialog.getByRole('link', { name: '下载原始文件' })).toHaveAttribute('href', second!)
  for (const selector of [
    '.viewer-shell',
    '.viewer-tools',
    '.viewer-bar',
    '.artwork-dialog__copy',
  ]) {
    expect(await dialog.locator(selector).evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
      true,
    )
  }
  await button(page, '关闭预览').click()
  await expect(entries.first()).toBeFocused()
  await expect(page.getByRole('searchbox')).toHaveValue('HERO-0')
  await page.goto('/#mascot')
  await page.locator('.expansion-mini').first().click()
  const stage = dialog.locator('.viewer-stage')
  await expect(stage).toHaveAttribute('data-plinth', 'true')
  await button(page, '白色').click()
  await expect(stage).not.toHaveAttribute('data-plinth')
  await button(page, '放大').click()
  await expect(button(page, '重置缩放')).toHaveText('125%')
  await page.keyboard.press('0')
  await expect(button(page, '重置缩放')).toHaveText('100%')
})

test('scene editing groups a slider gesture and supports undoing reset across modes', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await openCreative(page, 'composition')
  const scale = page.getByRole('slider', { name: '主体大小' })
  await scale.scrollIntoViewIfNeeded()
  const box = (await scale.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width * 0.85, box.y + box.height / 2, { steps: 10 })
  await page.mouse.up()
  const moved = await scale.inputValue()
  expect(Number(moved)).toBeGreaterThan(110)
  await button(page, '撤销').click()
  await expect(scale).toHaveValue('100')
  await expect(button(page, '撤销')).toBeDisabled()
  await button(page, '重做').click()
  await expect(scale).toHaveValue(moved)
  await scale.press('ArrowLeft')
  await expect(scale).toHaveValue(String(Number(moved) - 1))
  await button(page, '切换到下一个空间场景').click()
  await button(page, '选择前景：产品平台').click()
  await button(page, '管理简洁风').click()
  await expect(scale).toHaveCount(0)
  await button(page, '艺术创意风').click()
  await button(page, '重置构图').click()
  await expect(scale).toHaveValue('100')
  await button(page, '撤销').click()
  await expect(page.getByTestId('composition-canvas')).toHaveAttribute('data-scene', 'hero-04')
  await expect(button(page, '选择前景：产品平台')).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: /主体场景 Midground/ }).click()
  await expect(scale).toBeDisabled()
  await expect(button(page, '重做')).toBeDisabled()
})

test('module editing restores color and placement, and light presets allow fine adjustments', async ({
  page,
}) => {
  await page.setViewportSize({ width: 380, height: 810 })
  await openCreative(page, 'modular-playground')
  await button(page, 'Lime').click()
  const cell = page.locator('.module-cell').first()
  await cell.click()
  await button(page, '重置构图').click()
  await expect(cell).toHaveAttribute('aria-pressed', 'false')
  await expect(page.getByTestId('module-board')).toHaveAttribute('data-color', 'purple')
  await button(page, '撤销').click()
  await expect(cell).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByTestId('module-board')).toHaveAttribute('data-color', 'lime')
  await button(page, '重做').click()
  await expect(cell).toHaveAttribute('aria-pressed', 'false')
  await page.goto('/#scene-experiments')
  const slider = page.getByRole('slider', { name: '工坊昼夜对比' })
  const presets = page.getByRole('group', { name: '工坊光线预设' })
  await presets.getByRole('button', { name: '夜晚' }).click()
  await expect(slider).toHaveValue('100')
  await slider.press('ArrowLeft')
  await expect(slider).toHaveAttribute('aria-valuetext', '夜景 99%')
  await presets.getByRole('button', { name: '昼夜各半' }).click()
  await expect(slider).toHaveValue('50')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('auxiliary media wrap across pages and keep file downloads separate from code', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 })
  await openCreative(page, 'assets')
  const entries = page.getByTestId('asset-entry')
  await page.getByRole('button', { name: '49 项辅助' }).click()
  await expect(page.getByRole('button', { name: /素材文件.*38/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(entries.locator('img')).toHaveCount(12)
  await button(page, '下一页资产').click()
  await button(page, '下一页资产').click()
  await button(page, '下一页资产').click()
  await expect(entries.locator('img')).toHaveCount(2)
  await entries.last().click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.locator('.viewer-pages')).toHaveText('38 / 38')
  await button(page, '下一张').click()
  await expect(dialog).toContainText('AUX-01')
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: /代码实现.*11/ }).click()
  await expect(entries).toHaveCount(11)
  await entries.first().click()
  await expect(dialog).toContainText('src/components/HeroGallery.tsx')
  await expect(dialog.locator('img,video,a')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: /待补素材/ })).toHaveCount(0)
  await page.getByRole('searchbox').fill('Modular Clouds')
  await expect(entries).toHaveCount(1)
  await entries.first().press('Enter')
  await expect(dialog).toContainText('AUX-04')
  await expect(dialog).toContainText('新生成的透明图层')
  await expect(dialog.getByRole('img')).toHaveJSProperty('naturalWidth', 1536)
  const downloaded = page.waitForEvent('download')
  await dialog.getByRole('link', { name: '下载原始文件' }).click()
  expect((await downloaded).suggestedFilename()).toBe('04-modular-clouds.webp')
  await page.keyboard.press('Escape')
  await expect(entries.first()).toBeFocused()
  await page.getByRole('searchbox').fill('')
  await expect(entries.locator('img')).toHaveCount(12)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('all 22 generated auxiliary files decode with independent sources', async ({ page }) => {
  await openCreative(page, 'assets')
  await page.getByRole('searchbox').fill('新生成')
  const images = page.getByTestId('asset-entry').locator('img')
  const paths = new Set<string>()
  for (const count of [12, 10]) {
    await expect(images).toHaveCount(count)
    const files = await images.evaluateAll((nodes) =>
      Promise.all(
        nodes.map(async (node) => {
          const img = node as HTMLImageElement
          img.loading = 'eager'
          await img.decode()
          return {
            src: new URL(img.src).pathname,
            width: img.naturalWidth,
            height: img.naturalHeight,
          }
        }),
      ),
    )
    for (const { src, width, height } of files) {
      expect(src).toMatch(/^\/assets\/auxiliary\/\d\d-.*\.webp$/)
      expect([width, height]).toEqual(/\/(01|34)-/.test(src) ? [1254, 1254] : [1536, 1024])
      paths.add(src)
    }
    if (count === 12) await button(page, '下一页资产').click()
  }
  expect(paths.size).toBe(22)
})

test('workflow steps show the corresponding HD scenes in both modes', async ({ page }) => {
  await page.goto('/#workflow-scene')
  for (const mode of ['管理简洁风', '艺术创意风']) {
    await button(page, mode).click()
    for (const [i, id] of ['06', '04', '07', '11'].entries()) {
      await page.getByRole('tab').nth(i).click()
      const image = page.getByTestId('workflow-panel').locator('img')
      await expect(image).toHaveAttribute('src', new RegExp('media-generation-' + id + '-'))
      await image.evaluate((el) => (el as HTMLImageElement).decode())
      await expect(image).toHaveJSProperty('naturalWidth', 1920)
      await expect(image).toHaveJSProperty('naturalHeight', 1280)
    }
  }
})

test('switching original and HD renditions keeps the active download in sync', async ({ page }) => {
  await page.goto('/#assets')
  await page.getByRole('searchbox').fill('HERO-0')
  for (const mode of ['管理简洁风', '艺术创意风']) {
    await button(page, mode).click()
    await page.getByTestId('asset-entry').first().click()
    const dialog = page.getByRole('dialog')
    const link = dialog.getByRole('link', { name: '下载原始文件' })
    await button(page, '查看同主题高清版').click()
    await expect(dialog.getByRole('img')).toHaveJSProperty('naturalWidth', 1920)
    await expect(link).toHaveAttribute('href', /media-generation-01-/)
    const downloaded = page.waitForEvent('download')
    await link.click()
    expect((await downloaded).suggestedFilename()).toContain('media-generation-01-')
    await button(page, '返回原图').click()
    await expect(link).toHaveAttribute('href', /01-build-studio.webp$/)
    await expect(dialog.getByRole('img')).toHaveJSProperty('naturalWidth', 384)
    if (mode === '艺术创意风') {
      await button(page, '查看同主题高清版').click()
      await button(page, '下一张').click()
      await expect(link).toHaveAttribute('href', /02-ai-workbench.webp$/)
    }
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  }
})

test('composition palette, direct scene selection, dragging and keyboard edits share history', async ({
  page,
}) => {
  await openCreative(page, 'composition')
  const selector = page.getByRole('combobox', { name: '选择高清场景' })
  await expect(selector.locator('option')).toHaveCount(16)
  const artboard = page.getByTestId('composition-canvas')
  const scene = artboard.locator('[data-layer="midground"]')
  for (let i = 0; i < 16; i++) {
    await selector.selectOption(String(i))
    await scene.evaluate((el) => (el as HTMLImageElement).decode())
    await expect(scene).toHaveJSProperty('naturalWidth', 1920)
  }
  await expect(artboard).toHaveAttribute('data-scene', 'hero-16')
  await button(page, '切换到下一个空间场景').click()
  await expect(selector).toHaveValue('0')
  const slider = page.getByRole('slider', { name: '主体大小' })
  await slider.press('End')
  const scaled = (await scene.boundingBox())!
  expect(scaled.width / scaled.height).toBeCloseTo(1.5, 2)
  expect(scaled.width).toBeGreaterThan(
    (await artboard.locator('.scene-print').boundingBox())!.width,
  )
  await button(page, '撤销').click()
  await expect(page.getByRole('group', { name: '前景素材' }).getByRole('button')).toHaveCount(6)
  await button(page, '选择前景：YOYO 吉祥物').click()
  const sticker = artboard.getByRole('img', { name: '移动前景：YOYO 吉祥物' })
  await sticker.scrollIntoViewIfNeeded()
  const box = (await sticker.boundingBox())!
  const x = box.x + box.width / 2,
    y = box.y + box.height / 2
  const before = await sticker.getAttribute('style')
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x - 90, y - 70, { steps: 10 })
  await page.mouse.up()
  const moved = (await sticker.getAttribute('style'))!
  expect(moved).not.toBe(before)
  await button(page, '撤销').click()
  await expect(sticker).toHaveAttribute('style', before!)
  await button(page, '重做').click()
  await expect(sticker).toHaveAttribute('style', moved)
  await sticker.press('Shift+ArrowUp')
  await expect(sticker).not.toHaveAttribute('style', moved)
  await button(page, '撤销').click()
  await expect(sticker).toHaveAttribute('style', moved)
  await button(page, '管理简洁风').click()
  await expect(button(page, '导出 PNG')).toHaveCount(0)
  await button(page, '艺术创意风').click()
  await expect(sticker).toHaveAttribute('style', moved)
})

test('scene download keeps transparent pixels and omits guides on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 })
  await openCreative(page, 'composition')
  const layer = (name: RegExp) => page.getByRole('button', { name })
  const save = button(page, '导出 PNG')
  await layer(/背景 Background/).click()
  await layer(/主体场景 Midground/).click()
  await layer(/前景 Foreground/).click()
  await expect(save).toBeDisabled()
  await button(page, '选择前景：模块花盆').click()
  await expect(save).toBeEnabled()
  const pending = page.waitForEvent('download')
  await save.click()
  const file = await pending
  expect(file.suggestedFilename()).toBe('yoyo-hero-01.png')
  const encoded = (await readFile(await file.path())).toString('base64')
  const output = await page.evaluate(async (data) => {
    const img = new Image()
    img.src = 'data:image/png;base64,' + data
    await img.decode()
    const canvas = document.createElement('canvas')
    canvas.width = img.width
    canvas.height = img.height
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(img, 0, 0)
    const alpha = (x: number, y: number) => ctx.getImageData(x, y, 1, 1).data[3]
    return [
      img.width,
      img.height,
      alpha(100, 100),
      alpha(1820, 100),
      alpha(960, 640),
      alpha(1660, 1100),
    ]
  }, encoded)
  expect(output.slice(0, 5)).toEqual([1920, 1280, 0, 0, 0])
  expect(output[5]).toBeGreaterThan(220)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})
