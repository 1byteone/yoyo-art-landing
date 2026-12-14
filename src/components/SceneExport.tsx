import { Download } from 'lucide-react'
import { useState } from 'react'
import {
  paperColor,
  paperOpacity,
  compositionLayers,
  scenes,
  type Composition,
} from '../data/composition'

async function renderScene(value: Composition) {
  const canvas = document.createElement('canvas')
  canvas.width = 1920
  canvas.height = 1280
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unavailable')
  const visible = compositionLayers(value).filter(({ name }) => value.layers[name])
  const ready = await Promise.all(
    visible.map(async (layer) => {
      const img = new Image()
      img.src = layer.src
      await img.decode()
      return { ...layer, img }
    }),
  )
  ctx.imageSmoothingQuality = 'high'
  for (const { name, img, x, y, w, h } of ready) {
    if (name === 'background') {
      ctx.fillStyle = paperColor
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
    ctx.globalAlpha = name === 'background' ? paperOpacity : 1
    ctx.drawImage(img, x * canvas.width, y * canvas.height, w * canvas.width, h * canvas.height)
  }
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('PNG unavailable'))),
      'image/png',
    ),
  )
}

export function SceneExport({ value }: { value: Composition }) {
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<{ snapshot: Composition; message: string }>()
  const empty = !value.layers.background && !value.layers.midground && !value.layers.foreground
  async function download() {
    setBusy(true)
    setResult(undefined)
    try {
      const blob = await renderScene(value)
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'yoyo-' + scenes[value.sceneIndex].id + '.png'
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(link.href), 30000)
      setResult({ snapshot: value, message: '已发起 PNG 下载' })
    } catch {
      setResult({ snapshot: value, message: '导出失败，请重试' })
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="scene-export">
      <span role="status">
        {empty
          ? '请选择图层'
          : result?.snapshot === value
            ? result.message
            : '1920 × 1280 · 不含标记'}
      </span>
      <button disabled={busy || empty} type="button" onClick={download}>
        <Download size={16} aria-hidden="true" />
        {busy ? '生成中…' : '导出 PNG'}
      </button>
    </div>
  )
}
