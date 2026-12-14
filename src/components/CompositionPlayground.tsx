import { ArrowLeft, ArrowRight, Check, Layers3 } from 'lucide-react'
import { useRef } from 'react'
import { useEditHistory } from './useEditHistory'
import { EditControls } from './EditControls'
import { defaults, foregrounds, scenes, initialPosition } from '../data/composition'
import { SceneArtboard } from './SceneArtboard'
import { SceneExport } from './SceneExport'

const layerOptions = [
  { id: 'background', label: 'Background', name: '背景' },
  { id: 'midground', label: 'Midground', name: '主体场景' },
  { id: 'foreground', label: 'Foreground', name: '前景' },
  { id: 'decoration', label: 'Annotation', name: '构图标记' },
] as const

export function CompositionPlayground({ creative }: { creative: boolean }) {
  const history = useEditHistory(defaults)
  const { value, commit } = history
  const { sceneIndex, foregroundIndex, layers, scale } = value
  const gesture = useRef<symbol | undefined>(undefined)
  const scene = scenes[sceneIndex]
  const foreground = foregrounds[foregroundIndex]
  const atDefault =
    sceneIndex === defaults.sceneIndex &&
    foregroundIndex === defaults.foregroundIndex &&
    scale === 100 &&
    value.position.x === defaults.position.x &&
    value.position.y === defaults.position.y &&
    Object.values(layers).every(Boolean)

  function selectScene(index: number) {
    commit(
      { ...value, sceneIndex: index, layers: { ...layers, midground: true } },
      '切换到' + scenes[index].title,
    )
  }
  function toggleLayer({ id, name }: (typeof layerOptions)[number]) {
    commit(
      { ...value, layers: { ...layers, [id]: !layers[id] } },
      (layers[id] ? '隐藏' : '显示') + name,
    )
  }
  return (
    <section className="composition-section" id="composition" aria-labelledby="composition-title">
      <div className="composition-section__inner">
        <div className="section-intro composition-section__intro">
          <span className="eyebrow">03 / SPATIAL COMPOSITION</span>
          <div className="section-intro__row">
            <h2 id="composition-title">
              不只是插画，
              <br />
              <em>而是可以进入的空间。</em>
            </h2>
            <p>
              {creative
                ? '选择前景，拖到合适的位置。调整主体大小和图层，导出自己的 YOYO 场景。'
                : '切换主图和透明前景，观察视觉焦点、遮挡和空间关系如何变化。'}
            </p>
          </div>
        </div>

        <div className="composition-workbench" data-reveal>
          <div className="composition-workbench__toolbar">
            <div className="composition-workbench__identity">
              <Layers3 size={17} aria-hidden="true" />
              {creative ? (
                <select
                  aria-label="选择高清场景"
                  value={sceneIndex}
                  onChange={(event) => selectScene(Number(event.target.value))}
                >
                  {scenes.map((option, index) => (
                    <option key={option.id} value={index}>
                      {String(index + 1).padStart(2, '0')} · {option.title}
                    </option>
                  ))}
                </select>
              ) : (
                <>
                  <span>SCENE BUILDER</span>
                  <i />
                  <strong>{scene.id.toUpperCase()}</strong>
                </>
              )}
            </div>
            {creative && (
              <EditControls
                history={history}
                atDefault={atDefault}
                onReset={() => commit(defaults, '重置构图')}
              />
            )}
            <div className="composition-workbench__scene-controls">
              <button
                type="button"
                className="icon-button"
                aria-label="切换到上一个空间场景"
                onClick={() => selectScene((sceneIndex + scenes.length - 1) % scenes.length)}
              >
                <ArrowLeft size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-button"
                aria-label="切换到下一个空间场景"
                onClick={() => selectScene((sceneIndex + 1) % scenes.length)}
              >
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="composition-workbench__body">
            <div
              className="composition-canvas"
              data-testid="composition-canvas"
              data-scene={scene.id}
            >
              {creative ? (
                <SceneArtboard
                  value={value}
                  onMove={(position, group) =>
                    commit({ ...value, position }, '移动' + foreground.label, group)
                  }
                />
              ) : (
                <>
                  <div
                    className={
                      layers.background
                        ? 'composition-canvas__background is-visible'
                        : 'composition-canvas__background'
                    }
                  />
                  <div
                    className={
                      layers.midground
                        ? 'composition-canvas__midground is-visible'
                        : 'composition-canvas__midground'
                    }
                  >
                    <img
                      src={scene.path}
                      alt={scene.content}
                      width={scene.width}
                      height={scene.height}
                      data-scroll-parallax="20"
                    />
                  </div>
                  <div
                    data-placement={foreground.placement}
                    className={
                      layers.foreground
                        ? 'composition-canvas__foreground is-visible'
                        : 'composition-canvas__foreground'
                    }
                  >
                    <img
                      src={foreground.src}
                      alt=""
                      width={foreground.width}
                      height={foreground.height}
                    />
                  </div>
                  <div
                    className={
                      layers.decoration
                        ? 'composition-canvas__annotation is-visible'
                        : 'composition-canvas__annotation'
                    }
                  >
                    <span className="composition-canvas__marker composition-canvas__marker--one">
                      01 / SUBJECT
                    </span>
                    <span className="composition-canvas__marker composition-canvas__marker--two">
                      02 / DEPTH
                    </span>
                    <span className="composition-canvas__cross composition-canvas__cross--one" />
                    <span className="composition-canvas__cross composition-canvas__cross--two" />
                  </div>
                  <div className="composition-canvas__coordinates" aria-hidden="true">
                    X 00—100 / Z 00—04
                  </div>
                </>
              )}
            </div>

            <aside className="composition-controls" aria-label="空间场景图层">
              <span className="eyebrow">
                {creative
                  ? '场景 ' + String(sceneIndex + 1).padStart(2, '0') + ' / ' + scenes.length
                  : 'LAYER STACK'}
              </span>
              <h3>{scene.title}</h3>
              <p>{scene.content}</p>
              {creative && (
                <label className="subject-scale">
                  <span>主体大小</span>
                  <input
                    aria-label="主体大小"
                    aria-valuetext={scale + '%'}
                    type="range"
                    min="65"
                    max="135"
                    value={scale}
                    disabled={!layers.midground}
                    onPointerDown={(e) => {
                      e.currentTarget.setPointerCapture(e.pointerId)
                      gesture.current = Symbol()
                    }}
                    onLostPointerCapture={() => {
                      gesture.current = undefined
                    }}
                    onBlur={() => {
                      gesture.current = undefined
                    }}
                    onKeyDown={() => {
                      gesture.current = undefined
                    }}
                    onChange={(event) => {
                      const next = event.currentTarget.valueAsNumber
                      commit({ ...value, scale: next }, '主体大小 ' + next + '%', gesture.current)
                    }}
                  />
                  <strong>{scale}%</strong>
                </label>
              )}
              <div className="composition-layer-list">
                {layerOptions.map((layer, index) => (
                  <button
                    type="button"
                    key={layer.id}
                    className={
                      layers[layer.id] ? 'composition-layer is-visible' : 'composition-layer'
                    }
                    aria-pressed={layers[layer.id]}
                    onClick={() => toggleLayer(layer)}
                  >
                    <span className="composition-layer__number">0{index + 1}</span>
                    <span className="composition-layer__copy">
                      <strong>{layer.name}</strong>
                      <small>{layer.label}</small>
                    </span>
                    <span className="composition-layer__check" aria-hidden="true">
                      {layers[layer.id] && <Check size={13} />}
                    </span>
                  </button>
                ))}
              </div>
              <div className="scene-palette" role="group" aria-label="前景素材">
                <div>
                  <span>前景素材</span>
                  <strong>{layers.foreground ? foreground.label : '已隐藏'}</strong>
                </div>
                {foregrounds.map((item, index) => (
                  <button
                    type="button"
                    key={item.src}
                    title={item.label}
                    aria-pressed={layers.foreground && foregroundIndex === index}
                    aria-label={'选择前景：' + item.label}
                    onClick={() =>
                      (index !== foregroundIndex || !layers.foreground) &&
                      commit(
                        {
                          ...value,
                          foregroundIndex: index,
                          position:
                            index === foregroundIndex ? value.position : initialPosition(index),
                          layers: { ...layers, foreground: true },
                        },
                        '选择' + item.label,
                      )
                    }
                  >
                    <img src={item.src} alt="" draggable={false} />
                  </button>
                ))}
              </div>
              {creative && (
                <span className="edit-status" role="status">
                  {history.message || '已显示全部图层'}
                </span>
              )}
            </aside>
          </div>
          <div className="composition-workbench__footer">
            {creative ? (
              <>
                <span id="position-hint">拖动前景或用方向键微调，按住 Shift 加速</span>
                <SceneExport value={value} />
              </>
            ) : (
              <>
                <span>
                  ISOMETRIC ASSET / {scene.width} × {scene.height}
                </span>
                <span>
                  TRANSPARENT FOREGROUND / {foreground.width} × {foreground.height}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
