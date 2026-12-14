import { Crop, Download, Maximize2 } from 'lucide-react'
import { useState } from 'react'
import { visualFormats } from '../data/expansion-content'
import { AssetImage } from './AssetImage'
import type { PreviewItem } from './ArtworkPreview'

export function KeyVisualStage({ onPreview }: { onPreview: (item: PreviewItem) => void }) {
  const [activeShape, setActiveShape] = useState(visualFormats[0].shape)
  const [showGuide, setShowGuide] = useState(false)
  const active = visualFormats.find(({ shape }) => shape === activeShape) ?? visualFormats[0]
  const imageAlt = active.title + '的等距模块世界'

  return (
    <section className="key-stage" id="key-visuals" aria-labelledby="key-stage-title">
      <div className="key-stage__canvas" data-shape={active.shape}>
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
            onClick={() =>
              onPreview({
                title: active.title,
                description: active.use,
                image: active.asset.path,
                imageAlt,
                details: [
                  {
                    label: '尺寸 / 格式',
                    value: active.asset.dimensions + ' / ' + active.asset.format,
                  },
                ],
              })
            }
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
