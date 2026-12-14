const dialog = document.querySelector('.example-dialog')
const page = document.body

document.querySelector('.layer-switch input').addEventListener('change', (event) => {
  page.classList.toggle('hide-decoration', !event.currentTarget.checked)
})

for (const button of document.querySelectorAll('[data-open-dialog]')) {
  button.addEventListener('click', () => dialog.showModal())
}

const library = document.querySelector('#asset-grid')
const status = document.querySelector('#asset-count')

try {
  const response = await fetch('./assets.json')
  if (!response.ok) throw new Error('Asset list could not be loaded.')
  const { assets } = await response.json()
  const items = document.createDocumentFragment()

  for (const asset of assets) {
    const item = document.createElement('li')
    const link = document.createElement('a')
    link.href = './' + asset.file
    link.download = asset.file
    const artwork = document.createElement('div')
    artwork.className = 'asset-artwork'
    artwork.dataset.tone = asset.tone
    const image = document.createElement('img')
    image.src = link.href
    image.width = asset.width
    image.height = asset.height
    image.alt = ''
    image.loading = 'lazy'
    artwork.append(image)
    const details = document.createElement('div')
    details.className = 'asset-info'
    const name = document.createElement('strong')
    name.textContent = asset.name
    const placement = document.createElement('span')
    placement.textContent = asset.direction + ' · ' + asset.width + ' × ' + asset.height
    const download = document.createElement('span')
    download.className = 'asset-download'
    download.textContent = '↓'
    download.setAttribute('aria-hidden', 'true')
    link.setAttribute('aria-label', '下载 ' + asset.name + ' WebP')
    details.append(name, placement, download)
    link.append(artwork, details)
    item.append(link)
    items.append(item)
  }

  library.append(items)
  status.textContent = `${assets.length} 张透明 WebP · 点击下载`

  const chart = document.querySelector('.chart')
  for (const [group, label] of [
    ['surface', '表面'],
    ['control', '控件'],
    ['detail', '细节'],
  ]) {
    const count = assets.filter((asset) => asset.group === group).length
    const row = document.createElement('div')
    const title = document.createElement('span')
    title.textContent = label
    const track = document.createElement('i')
    track.className = 'chart-track'
    track.setAttribute('aria-hidden', 'true')
    const bar = document.createElement('i')
    bar.style.inlineSize = `${(count / assets.length) * 100}%`
    track.append(bar)
    const value = document.createElement('strong')
    value.textContent = count
    row.append(title, track, value)
    chart.append(row)
  }
} catch {
  status.textContent = '资产清单加载失败，请刷新页面。'
}
