import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const round = process.env.SCREENSHOT_ROUND ?? 'expanded-integration'
const output = 'artifacts/after/' + round
const viewports = [
  { name: 'desktop-1920', width: 1920, height: 1080 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-380', width: 380, height: 844 },
]

const views = [
  { href: '/', title: '用模块搭建视觉世界。', name: 'home' },
  { href: '/#expanded-visuals', title: '主视觉', name: 'work' },
  { href: '/#experiments', title: '实验', name: 'experiments' },
  { href: '/#interface-system', title: '界面系统', name: 'interface-system' },
  { href: '/#assets', title: '资产库', name: 'assets' },
  { href: '/#motion-library', title: '动态素材', name: 'motion' },
]

test('the version selector opens the interactive classic site and returns to the current mode', async ({
  page,
}) => {
  await page.setViewportSize({ width: 380, height: 844 })
  await page.goto('/')
  const mode = page.getByRole('button', { name: '艺术创意风' })
  await mode.click()
  const versionMenu = page.locator('.version-switch summary')
  await versionMenu.press('Enter')
  await page.getByRole('link', { name: '经典版', exact: true }).press('Enter')
  await expect(page).toHaveTitle(/YOYO 经典版/)
  await expect(page.locator('.hero-marquee')).toBeVisible()
  await versionMenu.press('Enter')
  await page.getByRole('link', { name: '新版', exact: true }).press('Enter')
  await expect(page).toHaveURL('/')
  await expect(mode).toHaveAttribute('aria-pressed', 'true')
})

test('version control stays in the header and dismisses without changing the page', async ({
  page,
}) => {
  for (const path of ['/#top', '/versions/classic/index.html']) {
    await page.goto(path)
    const trigger = page.locator('header .version-switch summary')
    const panel = page.getByRole('navigation', { name: '站点版本' })
    for (const width of [972, 380, 320]) {
      await page.setViewportSize({ width, height: 729 })
      await trigger.click()
      await expect(panel).toBeVisible()
      const box = await panel.boundingBox()
      expect(box!.x).toBeGreaterThanOrEqual(0)
      expect(box!.x + box!.width).toBeLessThanOrEqual(width)
      await expect(panel.locator('[aria-current] b')).toHaveText(
        path === '/#top' ? '新版' : '经典版',
      )
      await page.keyboard.press('Tab')
      await expect(panel.getByRole('link')).toBeFocused()
      await page.keyboard.press('Escape')
      await expect(panel).toBeHidden()
      await expect(trigger).toBeFocused()
      await trigger.click()
      await page.mouse.click(4, 4)
      await expect(panel).toBeHidden()
    }
  }
})

for (const viewport of viewports) {
  test(`${viewport.name} renders the main views and videos without overflow, broken images or console errors`, async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width: viewport.width, height: viewport.height })
    mkdirSync(output, { recursive: true })

    for (const view of views) {
      await page.goto(view.href)
      const title = page.getByRole('heading', { level: 1 })
      await expect(title).toHaveCount(1)
      await expect(title).toHaveText(view.title)
      const overflow = await page.locator('main').evaluate((main) => ({
        document: document.documentElement.scrollWidth - window.innerWidth,
        main: main.scrollWidth - main.clientWidth,
      }))
      expect(overflow.document).toBeLessThanOrEqual(1)
      expect(overflow.main).toBeLessThanOrEqual(1)
      await page.locator('main img').evaluateAll(async (nodes) => {
        const images = nodes as HTMLImageElement[]
        images.forEach((image) => (image.loading = 'eager'))
        await Promise.all(images.map((image) => image.decode()))
      })
      if (view.name === 'home') {
        await expect(page.locator('video, .hero-marquee')).toHaveCount(0)
      }
      await page.screenshot({
        path: output + '/' + viewport.name + '-' + view.name + '.png',
        animations: 'disabled',
      })
      if (view.name !== 'home') {
        await page.getByRole('button', { name: '艺术创意风' }).click()
        expect(
          await page.locator('main').evaluate((main) => main.scrollWidth - main.clientWidth),
        ).toBeLessThanOrEqual(1)
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
        ).toBeLessThanOrEqual(1)
        if (view.name === 'experiments') {
          await page
            .locator('.lab-directory__preview img')
            .evaluateAll((images: HTMLImageElement[]) =>
              Promise.all(images.map((image) => image.decode())),
            )
        }
        if (view.name === 'work') {
          await expect(page.locator('.key-stage__download')).toHaveCSS(
            'background-color',
            'rgb(184, 243, 47)',
          )
          await expect(page.locator('.key-stage__print img')).toHaveCSS('object-fit', 'contain')
        }
        if (view.name === 'experiments') {
          await expect(page.locator('[data-preview="scene"] .lab-directory__preview')).toHaveCSS(
            'position',
            'absolute',
          )
        }
        await page.screenshot({
          path: output + '/' + viewport.name + '-' + view.name + '-creative.png',
          animations: 'disabled',
        })
        await page.getByRole('button', { name: '管理简洁风' }).click()
      }
    }
    expect(errors).toEqual([])
  })
}

test('artwork ornaments are mode-specific and reserve the light sweep for interaction', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#expanded-visuals')
  const canvas = page.locator('.key-stage__canvas')
  const frame = () =>
    canvas.evaluate((node) => getComputedStyle(node, '::before').borderImageSource)
  const sweep = () => canvas.evaluate((node) => getComputedStyle(node, '::after').opacity)
  await expect(page.getByRole('button', { name: '管理简洁风' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  expect(await frame()).toBe('none')
  await page.getByRole('button', { name: '艺术创意风' }).click()
  expect(await frame()).toContain('card-outer-frame.webp')
  const print = page.locator('.key-stage__print')
  expect(
    await print.evaluate((node) => getComputedStyle(node, '::before').borderImageSource),
  ).toContain('card-inner-frame.webp')
  expect(
    await print.evaluate((node) => getComputedStyle(node, '::after').backgroundImage),
  ).toContain('image-edgemount.webp')
  expect(await sweep()).toBe('0')
  await canvas.hover()
  await expect.poll(sweep).toBe('0.46')
  await page.mouse.move(0, 0)
  await expect.poll(sweep).toBe('0')
  await page.getByRole('button', { name: '标题参考区' }).press('Space')
  await expect.poll(sweep).toBe('0.46')
  await expect(page.locator('.key-stage__guide')).toBeVisible()

  await page.goto('/#experiments')
  const cards = page.locator('.lab-directory__links a[data-preview]')
  await expect(cards).toHaveCount(3)
  await expect(cards.first().locator('svg')).toHaveCSS('background-image', /icon-plinth\.webp/)
  const scene = cards.first()
  const sceneSweep = () => scene.evaluate((node) => getComputedStyle(node, '::after').opacity)
  expect(await sceneSweep()).toBe('0')
  await scene.hover()
  await expect.poll(sceneSweep).toBe('0.46')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  expect(await scene.evaluate((node) => getComputedStyle(node, '::after').backgroundImage)).toBe(
    'none',
  )
  await page.getByRole('button', { name: '管理简洁风' }).click()
  await expect(cards).toHaveCount(0)
})

test('creative asset cards keep the filtered result and original download accessible', async ({
  page,
}) => {
  await page.setViewportSize({ width: 380, height: 844 })
  await page.goto('/#assets')
  const search = page.getByRole('searchbox')
  await search.fill('HERO-01')
  const card = page.getByTestId('asset-entry')
  await expect(card).toHaveCount(1)
  await page.getByRole('button', { name: '艺术创意风' }).click()
  await expect(search).toHaveValue('HERO-01')
  await expect(card.locator('svg')).toHaveCSS('background-image', /icon-plinth\.webp/)
  await card.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByRole('img')).toHaveCSS('object-fit', 'contain')
  const download = dialog.getByRole('link', { name: '下载原始文件' })
  await expect(download).toBeInViewport()
  await expect(download).toHaveCSS('background-color', 'rgb(184, 243, 47)')
  const transferred = page.waitForEvent('download')
  await download.press('Enter')
  expect((await transferred).suggestedFilename()).toBe('01-build-studio.webp')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(card).toBeFocused()
  await page.getByRole('button', { name: '管理简洁风' }).click()
  await expect(card.locator('svg')).toHaveCSS('background-image', 'none')
  await expect(search).toHaveValue('HERO-01')
})

test('all sixteen source scenes and three foreground files decode without destructive cropping', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/#scene-wall')

  const heroImages = await page.locator('.hero-marquee__group--primary img').evaluateAll((nodes) =>
    nodes.map((node) => {
      const image = node as HTMLImageElement
      return {
        source: new URL(image.src).pathname,
        loaded: image.complete && image.naturalWidth > 0,
        fit: getComputedStyle(image).objectFit,
      }
    }),
  )
  expect(heroImages).toHaveLength(21)
  expect(new Set(heroImages.map((asset) => asset.source)).size).toBe(16)
  expect(heroImages.every((asset) => asset.loaded && asset.fit === 'contain')).toBe(true)

  await page.goto('/#gallery')
  for (const image of await page.locator('#gallery img').all()) {
    await image.scrollIntoViewIfNeeded()
    await image.evaluate((element) => (element as HTMLImageElement).decode())
  }

  const galleryAssets = await page.locator('#gallery img').evaluateAll((nodes) =>
    nodes.map((node) => {
      const image = node as HTMLImageElement
      return {
        source: new URL(image.src).pathname,
        loaded: image.complete && image.naturalWidth > 0,
        fit: getComputedStyle(image).objectFit,
      }
    }),
  )
  expect(galleryAssets).toHaveLength(16)
  expect(new Set(galleryAssets.map((asset) => asset.source)).size).toBe(16)
  expect(galleryAssets.every((asset) => asset.loaded && asset.fit === 'contain')).toBe(true)

  await page.goto('/#scene-wall')
  const foreground = page.getByTestId('hero-foreground')
  const toggle = page.getByRole('button', { name: '切换前景图' })
  const sources = new Set<string>()
  for (const variant of [3, 1, 2]) {
    await toggle.click()
    await expect(foreground).toHaveAttribute('data-variant', String(variant))
    await foreground.evaluate((image) => (image as HTMLImageElement).decode())
    sources.add(
      await foreground.evaluate((image) => new URL((image as HTMLImageElement).src).pathname),
    )
  }
  expect(sources).toEqual(
    new Set([
      '/assets/foreground/yoyo-modular-foreground.webp',
      '/assets/foreground/yoyo-foreground-variant-2.png',
      '/assets/foreground/yoyo-foreground-variant-3.png',
    ]),
  )
})
