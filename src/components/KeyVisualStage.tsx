import { setAmbientColor } from './ambientColor'
import { Crop, Download, Maximize2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { visualFormats } from '../data/expansion-content'
import { AssetImage } from './AssetImage'
import type { PreviewItem } from './ArtworkPreview'

function toPreview({ title, use, asset }: (typeof visualFormats)[number]): PreviewItem {
  return {
    title,
    description: use,
    image: asset.path,
    imageAlt: title + '的等距模块世界',
    details: [{ label: '尺寸 / 格式', value: asset.dimensions + ' / ' + asset.format }],
  }
}
export function KeyVisualStage({
  onPreview,
  creative,
}: {
  creative?: boolean
  onPreview: (item: PreviewItem) => void
}) {
  const [activeShape, setActiveShape] = useState(visualFormats[0].shape)
  const [showGuide, setShowGuide] = useState(false)
  const active = visualFormats.find(({ shape }) => shape === activeShape) ?? visualFormats[0]
  const canvas = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!creative) return
    const surface = canvas.current
    const image = surface?.querySelector('img')
    if (!image) return
    const sample = () => setAmbientColor(image, surface)
    if (image.complete) sample()
    else image.addEventListener('load', sample)
    return () => image.removeEventListener('load', sample)
  }, [creative, active])
  const imageAlt = active.title + '的等距模块世界'

  return (
    <section className="key-stage" id="key-visuals" aria-labelledby="key-stage-title">
      <div ref={canvas} className="key-stage__canvas" data-shape={active.shape}>
        <div className="key-stage__art-space">
          <div className="key-stage__print">
            <AssetImage key={active.asset.id} asset={active.asset} alt={imageAlt} />
            {showGuide && (
              <span className="key-stage__guide" aria-hidden="true">
                标题参考区
              </span>
            )}
          </div>
        </div>
      </div>
      <fieldset className="key-stage__options">
        <legend className="sr-only">选择主视觉版本</legend>
        {visualFormats.map(({ asset, device, shape, ratio }) => (
          <label className="key-stage__option" key={asset.id}>
            <input
              type="radio"
              className="sr-only"
              name="yoyo-visual-format"
              checked={activeShape === shape}
              onChange={() => setActiveShape(shape)}
              aria-label={device}
            />
            <AssetImage asset={asset} alt="" />
            <span>
              {device}
              <small className="key-stage__ratio">{ratio}</small>
            </span>
          </label>
        ))}
      </fieldset>
      <div className="key-stage__notes">
        <h2 className="sr-only" id="key-stage-title">
          主视觉预览
        </h2>
        <div className="key-stage__asset">
          <h4>{active.title}</h4>
          <span className="key-stage__dimensions">
            {active.asset.dimensions} · {active.asset.format}
          </span>
          <p>{active.use}</p>
        </div>
        <div className="key-stage__actions">
          <button
            type="button"
            className="key-stage__utility"
            aria-pressed={showGuide}
            onClick={() => setShowGuide(!showGuide)}
          >
            <Crop aria-hidden="true" /> 标题参考区
          </button>
          <button
            type="button"
            className="key-stage__utility"
            aria-label={'预览' + active.title}
            onClick={() => onPreview({ ...toPreview(active), group: visualFormats.map(toPreview) })}
          >
            <Maximize2 aria-hidden="true" /> 放大原图
          </button>
          <a className="key-stage__download" href={active.asset.path} download>
            <Download aria-hidden="true" /> 下载原图
          </a>
        </div>
      </div>
    </section>
  )
}
