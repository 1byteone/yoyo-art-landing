import { expect, test } from '@playwright/test'

test('expanded visuals preview stickers and download original icons with the keyboard', async ({
  page,
}) => {
  await page.goto('/')
  await page.getByRole('link', { name: '浏览作品' }).click()
  await expect(page).toHaveURL(/#expanded-visuals$/)
  const formats = page.getByRole('group', { name: '选择主视觉版本' })
  await expect(formats.getByRole('radio')).toHaveCount(3)
  const exhibitNavigation = page.getByRole('navigation', { name: '作品分类' })
  await page.getByRole('button', { name: '预览桌面主视觉' }).press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByRole('heading', { name: '桌面主视觉' })).toBeVisible()
  await expect(dialog.getByRole('link', { name: '下载原始文件' })).toHaveAttribute(
    'href',
    /i09a-desktop-hero-kv-.*\.webp$/,
  )
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()

  const guide = page.getByRole('button', { name: '标题参考区' })
  await guide.press('Enter')
  await expect(guide).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.key-stage__guide')).toBeVisible()
  await formats.getByRole('radio', { name: '桌面' }).press('ArrowRight')
  await expect(formats.getByRole('radio', { name: '手机' })).toBeChecked()
  await expect(page.locator('.key-stage__canvas')).toHaveAttribute('data-shape', 'portrait')
  await expect(page.getByRole('img', { name: '移动主视觉的等距模块世界' })).toBeVisible()
  await expect(page.locator('.key-stage__guide')).toBeVisible()
  await formats.getByRole('radio', { name: '手机' }).press('ArrowRight')
  await expect(formats.getByRole('radio', { name: '分享' })).toBeChecked()
  const artworkDownload = page.waitForEvent('download')
  await page.getByRole('link', { name: '下载原图', exact: true }).press('Enter')
  expect((await artworkDownload).suggestedFilename()).toMatch(/i09c-og-share-kv-.*\.webp$/)
  await guide.press('Enter')
  await expect(page.locator('.key-stage__guide')).toHaveCount(0)

  await exhibitNavigation.getByRole('link', { name: '吉祥物' }).press('Enter')
  await expect(page.locator('#mascot button')).toHaveCount(12)
  const sticker = page.getByRole('button', { name: '放大贴纸：挥手' })
  await sticker.press('Enter')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('heading', { name: '挥手贴纸' })).toBeVisible()
  await expect(dialog.getByRole('link', { name: '下载原始文件' })).toHaveAttribute(
    'href',
    /05-waving\.png$/,
  )
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(sticker).toBeFocused()

  await exhibitNavigation.getByRole('link', { name: '应用', exact: true }).press('Enter')
  await expect(page.locator('#mockups figure')).toHaveCount(6)
  await expect(page.locator('#mockups')).toContainText('冬季限定')
  await exhibitNavigation.getByRole('link', { name: '图标', exact: true }).press('Enter')
  await expect(page.locator('#icon-system .expansion-mini')).toHaveCount(24)
  for (const [name, file] of [
    ['下载图标：搭建', '01-build.png'],
    ['下载节点 SVG', '24-node.svg'],
  ]) {
    const download = page.waitForEvent('download')
    await page.getByRole('link', { name, exact: true }).press('Enter')
    expect((await download).suggestedFilename()).toBe(file)
  }
})

test('creative collection previews download the original file without leaving the category', async ({
  page,
}) => {
  await page.goto('/#mockups')
  await expect(page.getByRole('button', { name: '预览海报墙' })).toHaveCount(0)
  await page.getByRole('button', { name: '艺术创意风' }).click()
  const preview = page.getByRole('button', { name: '预览海报墙' })
  await preview.press('Enter')
  const dialog = page.getByRole('dialog')
  const link = dialog.getByRole('link', { name: '下载原始文件' })
  const href = await link.getAttribute('href')
  const download = page.waitForEvent('download')
  await link.press('Enter')
  expect((await download).suggestedFilename()).toBe(href?.split('/').at(-1))
  await page.keyboard.press('Escape')
  await expect(preview).toBeFocused()
  await expect(page).toHaveURL(/#mockups$/)
})

test('scene experiments respond to slider, selection, drag, wheel, keyboard and motion preferences', async ({
  page,
}) => {
  await page.goto('/#scene-experiments')
  const slider = page.getByRole('slider', { name: '工坊昼夜对比' })
  await slider.press('End')
  await expect(slider).toHaveAttribute('aria-valuetext', '夜景 100%')
  await expect(page.locator('.day-night__overlay')).toHaveCSS('clip-path', 'inset(0px 0% 0px 0px)')
  for (const title of ['图书馆', '设计工作室', '团队工作流']) {
    await page.getByRole('button', { name: title, exact: true }).press('Enter')
    const pair = page.getByRole('group', { name: title + '的昼夜视图' })
    await expect(pair.getByRole('img')).toHaveCount(2)
    await expect(pair.getByRole('img', { name: '夜晚的' + title })).toBeVisible()
  }

  for (const season of ['夏', '秋', '冬', '春']) {
    await page.getByRole('button', { name: season, exact: true }).press('Enter')
    await expect(page.getByRole('img', { name: season + '季的模块工坊岛' })).toHaveCSS(
      'opacity',
      '1',
    )
  }
  for (const density of [1, 2, 3]) {
    await page.getByRole('button', { name: density + '×' }).press('Enter')
    const stage = page.getByRole('img', { name: '模块纹样 ' + density + ' 倍平铺预览' })
    await expect(stage).toHaveCSS('background-repeat', 'repeat')
    await expect(stage).toHaveCSS(
      'background-size',
      new RegExp('^' + Math.floor(100 / density) + '[.\\d]*%( auto)?$'),
    )
  }

  for (const title of ['城市全景', '实验 · 360 全景']) {
    const panorama = page.getByRole('region', { name: title })
    await panorama.scrollIntoViewIfNeeded()
    const bounds = (await panorama.boundingBox())!
    await page.mouse.move(bounds.x + bounds.width * 0.7, bounds.y + bounds.height * 0.35)
    await page.mouse.down()
    await page.mouse.move(bounds.x + bounds.width * 0.3, bounds.y + bounds.height * 0.35, {
      steps: 5,
    })
    await page.mouse.up()
    await expect.poll(() => panorama.evaluate((node) => node.scrollLeft)).toBeGreaterThan(0)
    await panorama.press('Home')
    await page.mouse.wheel(0, 32)
    await expect.poll(() => panorama.evaluate((node) => node.scrollLeft)).toBeGreaterThan(0)
    await panorama.press('Home')
    await panorama.press('ArrowRight')
    await expect.poll(() => panorama.evaluate((node) => node.scrollLeft)).toBeGreaterThan(0)
    await panorama.press('End')
    await expect(panorama.locator('..')).toContainText('位置 100%')
  }

  const animation = page.locator('.sprite-preview img')
  await animation.scrollIntoViewIfNeeded()
  await expect(animation).toHaveAttribute('src', /jump-wave-preview\.gif$/)
  await expect(page.locator('.sprite-strip li')).toHaveCount(8)
  await page.getByRole('button', { name: '暂停序列帧动画' }).press('Enter')
  await expect(animation).toHaveAttribute('src', /frame-01\.png$/)
  await page.getByRole('button', { name: '播放序列帧动画' }).press('Enter')
  await expect(animation).toHaveAttribute('src', /jump-wave-preview\.gif$/)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(animation).toHaveAttribute('src', /frame-01\.png$/)
  await page.goto('/#motion-library')
  const reducedVideo = page.locator('[data-video-id="V-04"] video')
  await reducedVideo.hover()
  await expect(reducedVideo).not.toHaveAttribute('src')
})

test('catalog filters expanded files and disables playback of the original V-04', async ({
  page,
}) => {
  await page.goto('/#assets')
  await page.getByRole('button', { name: '139 项新增' }).click()
  await expect(page.locator('.asset-explorer__results')).toContainText('139 项匹配')
  const group = page.getByRole('combobox', { name: '类别', exact: true })
  for (const name of ['主视觉', '吉祥物', 'Mockup', '图标', '深色', '四季', '纹样', '实验']) {
    await group.selectOption(name)
    await expect(page.getByTestId('asset-entry').first()).toContainText(name)
  }
  await group.selectOption('图标')
  const search = page.getByRole('searchbox')
  await search.fill('24-node.svg')
  await expect(page.getByTestId('asset-entry')).toHaveCount(1)
  await expect(page.getByTestId('asset-entry')).toContainText('自适应')
  await group.selectOption('核心视频')
  await search.fill('v04-workflow-node-lighting.mp4')
  await page.getByTestId('asset-entry').click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('原始 V-04 的结尾变暗')
  await expect(dialog.locator('video')).toHaveCount(0)
  await expect(dialog.getByRole('link', { name: '下载原始文件' })).toHaveAttribute(
    'href',
    /lighting\.mp4$/,
  )
})

test('videos attach sources only when requested and use the fixed workflow loop', async ({
  page,
}) => {
  const requested: string[] = []
  page.on('request', (request) => {
    if (request.url().endsWith('.mp4')) requested.push(request.url())
  })
  await page.goto('/#motion-library')
  await expect(page.locator('video[src]')).toHaveCount(0)
  expect(requested).toEqual([])
  const filters = page.getByRole('group', { name: '动态素材分组' })
  const videos = page.locator('#motion-library .video-card')
  await expect(videos).toHaveCount(6)
  await expect(videos.first().getByRole('button', { name: /^播放/ })).toHaveCSS(
    'color',
    'rgb(23, 23, 23)',
  )
  await expect(filters.getByRole('button', { name: '核心动态' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await filters.getByRole('button', { name: 'S 级动态' }).press('Enter')
  await expect(videos).toHaveCount(6)
  await expect(page.locator('#motion-library [data-shape="portrait"]')).toHaveCount(3)
  await expect(page.locator('[data-video-id="V-04"]')).toHaveCount(0)
  await filters.getByRole('button', { name: 'B 级动态实验' }).press('Enter')
  await expect(videos).toHaveCount(2)
  await filters.getByRole('button', { name: '全部', exact: true }).press('Enter')
  await expect(page.locator('#motion-library .video-card')).toHaveCount(21)
  await expect(page.locator('video[src]')).toHaveCount(0)
  await expect(page.locator('[data-video-id="V-08b"]')).toContainText('Platform 1–4')

  for (const [id, file] of [
    ['V-10', 'v10-parallax-panorama.mp4'],
    ['V-13', 'v13-robot-story-30s.mp4'],
  ]) {
    const card = page.locator(`[data-video-id="${id}"]`)
    const video = card.locator('video')
    await video.hover()
    await expect(video).not.toHaveAttribute('src')
    expect(requested.some((url) => url.endsWith(file))).toBe(false)
    await card.getByRole('button', { name: /^播放/ }).click()
    await expect(video).toHaveAttribute('src', new RegExp(file + '$'))
    await expect(card.getByRole('button', { name: /^暂停/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await card.getByRole('heading').hover()
    await expect(card.getByRole('button', { name: /^播放/ })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  }

  const workflow = page.locator('[data-video-id="V-04"]')
  await workflow.locator('video').hover()
  await expect(workflow.locator('video')).toHaveAttribute(
    'src',
    /v04-workflow-node-lighting-loop\.mp4$/,
  )
  await expect(workflow.getByRole('button', { name: /^暂停/ })).toBeVisible()
  await expect
    .poll(() => workflow.locator('video').evaluate((video) => video.currentTime))
    .toBeGreaterThan(0)
  await workflow.getByRole('heading').hover()
  await expect(workflow.getByRole('button', { name: /^播放/ })).toBeVisible()

  const episodes = page.getByText('查看机器人故事分集', { exact: true })
  await episodes.press('Enter')
  await expect(page.locator('[data-video-id="V-13b"]')).toContainText('基座变为绿色')
  expect(requested.some((url) => url.endsWith('v04-workflow-node-lighting.mp4'))).toBe(false)
})
