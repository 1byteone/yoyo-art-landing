import { useState } from 'react'
import { expandedAsset } from '../data/expanded-assets'
import {
  dayNightScenes,
  islandSeasons,
  spriteAnimation,
  spriteFrames,
} from '../data/expansion-content'
import { AssetImage } from './AssetImage'
import { Panorama } from './Panorama'
import { useReducedMotion } from './useReducedMotion'

const pattern = expandedAsset('media-generation-i16-')

export function ExpandedExperiments({ creative }: { creative: boolean }) {
  return (
    <section
      id="scene-experiments"
      className="expansion-section expansion-section--scenes"
      aria-labelledby="scene-experiments-title"
    >
      <div className="section-wrap expansion-stack expansion-stack--sections">
        <header className="expansion-heading__intro">
          <h2 id="scene-experiments-title">场景实验</h2>
          <p>切换场景的光线和季节，或拖动全景查看模块之间的关系。</p>
        </header>
        <DayNight creative={creative} />
        <div className="expansion-grid expansion-grid--split">
          <SeasonSwitcher />
          <PatternPreview />
        </div>
        <Panorama asset={expandedAsset('media-generation-i13-')} title="城市全景" />
        <Panorama
          asset={expandedAsset('media-generation-i19-')}
          title="实验 · 360 全景"
          note="边缘非无缝，非真等距柱状投影。"
        />
        <SpritePreview />
      </div>
    </section>
  )
}

function DayNight({ creative }: { creative: boolean }) {
  const [position, setPosition] = useState(50)
  const [pairIndex, setPairIndex] = useState(1)
  const [workshop, ...pairs] = dayNightScenes
  const activePair = dayNightScenes[pairIndex]

  return (
    <article className="day-night expansion-stack" id="day-night">
      <header className="day-night__heading">
        <h3>昼夜对比</h3>
        <span>模块化建造工坊</span>
      </header>
      <div className="day-night__comparison">
        <AssetImage asset={workshop.day} alt="白天的模块化建造工坊" />
        <AssetImage
          asset={workshop.night}
          className="day-night__overlay"
          alt="夜晚亮起暖色灯光的模块化建造工坊"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />
        <span
          className="day-night__divider"
          aria-hidden="true"
          style={{ insetInlineStart: position + '%' }}
        />
      </div>
      {creative && (
        <div className="light-presets" role="group" aria-label="工坊光线预设">
          {['白天', '昼夜各半', '夜晚'].map((label, i) => (
            <button
              type="button"
              key={label}
              aria-pressed={i * 50 === position}
              onClick={() => setPosition(i * 50)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <label className="day-night__control">
        <span>白天</span>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          aria-label="工坊昼夜对比"
          aria-valuetext={'夜景 ' + position + '%'}
          onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
        />
        <span>夜景 {position}%</span>
      </label>
      <div className="expansion-segments" role="group" aria-label="选择场景昼夜对比">
        {pairs.map(({ title }, index) => (
          <button
            type="button"
            key={title}
            aria-pressed={pairIndex === index + 1}
            onClick={() => setPairIndex(index + 1)}
          >
            {title}
          </button>
        ))}
      </div>
      <div
        className="expansion-grid expansion-grid--split"
        role="group"
        aria-label={activePair.title + '的昼夜视图'}
      >
        {[
          { asset: activePair.day, label: '白天' },
          { asset: activePair.night, label: '夜晚' },
        ].map(({ asset, label }) => (
          <figure key={label}>
            <AssetImage asset={asset} alt={label + '的' + activePair.title} />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  )
}

function SeasonSwitcher() {
  const [season, setSeason] = useState(0)
  return (
    <article className="expansion-stack exploration-panel" id="seasons">
      <h3>四季同岛</h3>
      <div className="expansion-segments" role="group" aria-label="选择季节">
        {islandSeasons.map(({ title }, index) => (
          <button
            type="button"
            key={title}
            aria-pressed={season === index}
            onClick={() => setSeason(index)}
          >
            {title}
          </button>
        ))}
      </div>
      <div className="season-stage">
        {islandSeasons.map(({ title, asset }, index) => (
          <AssetImage
            key={title}
            asset={asset}
            alt={title + '季的模块工坊岛'}
            aria-hidden={season !== index}
          />
        ))}
      </div>
    </article>
  )
}

function PatternPreview() {
  const [density, setDensity] = useState(2)
  return (
    <article className="expansion-stack exploration-panel" id="pattern">
      <h3>纹样平铺</h3>
      <div className="expansion-segments" role="group" aria-label="选择平铺密度">
        {[1, 2, 3].map((value) => (
          <button
            type="button"
            key={value}
            aria-pressed={density === value}
            onClick={() => setDensity(value)}
          >
            {value}×
          </button>
        ))}
      </div>
      <div
        className="pattern-stage"
        role="img"
        aria-label={'模块纹样 ' + density + ' 倍平铺预览'}
        style={{
          backgroundImage: `url(${pattern.path})`,
          backgroundSize: `${100 / density}% auto`,
        }}
      />
      <div className="expansion-grid expansion-grid--split pattern-sources">
        <figure>
          <AssetImage asset={pattern} alt="紫色与柠檬绿几何模块纹样单块" />
          <figcaption>单块纹样</figcaption>
        </figure>
        <figure>
          <AssetImage
            asset={expandedAsset('i16-pattern-tiling-test.jpg')}
            alt="几何模块纹样平铺检验示意"
          />
          <figcaption>原始平铺检验</figcaption>
        </figure>
      </div>
    </article>
  )
}

function SpritePreview() {
  const reducedMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(true)
  const playing = enabled && !reducedMotion
  return (
    <article id="sprite-experiment" className="expansion-stack">
      <h3>实验 · AR 序列帧</h3>
      <p>I-20 是本批质量最好的序列帧，可进 AR 或贴纸管线。</p>
      <div className="expansion-grid expansion-grid--split">
        <figure className="expansion-card">
          <AssetImage
            asset={expandedAsset('media-generation-i20-')}
            alt="YOYO 机器人的跳跃挥手动作说明图"
          />
          <figcaption>I-20 动作说明</figcaption>
        </figure>
        <figure className="expansion-card sprite-preview">
          <AssetImage
            asset={playing ? spriteAnimation : spriteFrames[0]}
            alt={playing ? 'YOYO 机器人跳跃挥手循环动画' : 'YOYO 机器人跳跃挥手的首帧'}
          />
          <figcaption>
            <button
              className="expansion-chip"
              type="button"
              disabled={reducedMotion}
              aria-pressed={playing}
              onClick={() => setEnabled((current) => !current)}
            >
              {reducedMotion
                ? '系统设置已减少动态效果'
                : playing
                  ? '暂停序列帧动画'
                  : '播放序列帧动画'}
            </button>
          </figcaption>
        </figure>
      </div>
      <ol className="sprite-strip" tabIndex={0} aria-label="跳跃挥手的八张序列帧">
        {spriteFrames.map((asset, index) => (
          <li key={asset.id}>
            <AssetImage asset={asset} alt={'机器人跳跃挥手第 ' + String(index + 1) + ' 帧'} />
            <span>第 {index + 1} 帧</span>
          </li>
        ))}
      </ol>
    </article>
  )
}
