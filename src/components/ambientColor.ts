// Sample only the displayed local image. Prefer vivid pixels over paper and transparent margins.
export function setAmbientColor(image: HTMLImageElement, surface: HTMLElement | null) {
  if (!surface || !image.naturalWidth || new URL(image.src).origin !== location.origin) return
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 24
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.drawImage(image, 0, 0, 24, 24)
  const pixels = ctx.getImageData(0, 0, 24, 24).data
  const buckets = Array.from({ length: 24 }, () => ({ r: 0, g: 0, b: 0, weight: 0 }))
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i],
      g = pixels[i + 1],
      b = pixels[i + 2]
    const chroma = Math.max(r, g, b) - Math.min(r, g, b)
    if (chroma < 32 || pixels[i + 3] < 100) continue
    const hue = Math.atan2(Math.sqrt(3) * (g - b), 2 * r - g - b)
    const bin = buckets[(Math.round((hue * 12) / Math.PI) + 24) % 24]
    bin.r += r * chroma
    bin.g += g * chroma
    bin.b += b * chroma
    bin.weight += chroma
  }
  const { r, g, b, weight } = buckets.reduce((a, b) => (a.weight > b.weight ? a : b))
  if (weight)
    surface.style.setProperty(
      '--art-color',
      'rgb(' + [r, g, b].map((v) => Math.round(v / weight)).join(' ') + ')',
    )
  else surface.style.removeProperty('--art-color')
}
