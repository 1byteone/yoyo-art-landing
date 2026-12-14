import { Download, X } from 'lucide-react'
import { ImageViewer } from './ImageViewer'
import { useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

export interface PreviewItem {
  title: string
  description: string
  image: string | null
  imageAlt: string
  label?: string
  details?: Array<{ label: string; value: string }>
  group?: PreviewItem[]
  hdVersion?: PreviewItem
  lightEffect?: boolean
  onPlinth?: boolean
  video?: boolean
  poster?: string
  downloadPath?: string
  motionFallback?: string
  downloadName?: string
}

interface ArtworkPreviewProps {
  creative: boolean
  item: PreviewItem | null
  onClose: () => void
}

export function ArtworkPreview({ item, onClose, creative }: ArtworkPreviewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const reducedMotion = useReducedMotion()

  const [showHD, setShowHD] = useState(false)
  const displayed = showHD && item?.hdVersion ? item.hdVersion : item
  const immersive = creative && !!item?.image && !item.video
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (item && !dialog.open) {
      const trigger = document.activeElement
      const card = trigger?.closest('.key-stage,.expansion-card') ?? trigger?.closest('button')
      const origin = card?.querySelector('img')?.getBoundingClientRect()
      dialog.showModal()
      const shell = dialog.querySelector('.viewer-shell')
      const stage = dialog.querySelector('.viewer-stage')
      if (
        shell &&
        stage &&
        origin?.width &&
        origin.bottom > 0 &&
        origin.top < window.innerHeight &&
        !reducedMotion
      ) {
        const dest = stage.getBoundingClientRect()
        const dx = origin.left + origin.width / 2 - dest.left - dest.width / 2
        const dy = origin.top + origin.height / 2 - dest.top - dest.height / 2
        const scale = Math.min(1, origin.width / dest.width, origin.height / dest.height)
        const bounds = shell.getBoundingClientRect()
        const pivot =
          dest.left +
          dest.width / 2 -
          bounds.left +
          'px ' +
          (dest.top + dest.height / 2 - bounds.top) +
          'px'
        shell.animate(
          [
            {
              transformOrigin: pivot,
              transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')',
              opacity: 0.45,
            },
            { transformOrigin: pivot, transform: 'none', opacity: 1 },
          ],
          { duration: 300, easing: 'cubic-bezier(.2,.78,.25,1)' },
        )
      }
    }
    if (!item && dialog.open) dialog.close()
  }, [item, reducedMotion])

  function close() {
    dialogRef.current?.close()
  }
  return (
    <dialog
      ref={dialogRef}
      className="artwork-dialog"
      data-record={(item && !item.image) || undefined}
      data-viewer={immersive || undefined}
      aria-labelledby={immersive ? 'viewer-title' : 'artwork-dialog-title'}
      onClose={() => {
        setShowHD(false)
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      {item &&
        displayed &&
        (immersive ? (
          <ImageViewer initial={item} onClose={close}>
            {(current, toggleHD) => <PreviewInfo item={current} toggleHD={toggleHD} />}
          </ImageViewer>
        ) : (
          <div className="artwork-dialog__layout">
            <button
              className="icon-button artwork-dialog__close"
              type="button"
              aria-label="关闭预览"
              onClick={close}
            >
              <X size={19} />
            </button>
            {item.image && (
              <div
                className="artwork-dialog__image-wrap"
                data-light-effect={item.lightEffect || undefined}
              >
                {item.video ? (
                  <video
                    src={item.image}
                    poster={item.poster}
                    controls
                    muted
                    loop
                    preload="none"
                    playsInline
                    aria-label={item.title}
                  />
                ) : (
                  <img
                    src={
                      reducedMotion && item.motionFallback
                        ? item.motionFallback
                        : (displayed.image ?? undefined)
                    }
                    alt={displayed.imageAlt}
                  />
                )}
              </div>
            )}
            <PreviewInfo
              item={displayed}
              toggleHD={item.hdVersion ? () => setShowHD(!showHD) : undefined}
            />
          </div>
        ))}
    </dialog>
  )
}

function PreviewInfo({ item, toggleHD }: { item: PreviewItem; toggleHD?: () => void }) {
  return (
    <div className="artwork-dialog__copy">
      {item.label && <span className="eyebrow">{item.label}</span>}
      <h2 id="artwork-dialog-title">{item.title}</h2>
      <p>{item.description}</p>
      {toggleHD && (
        <button type="button" className="scene-version" onClick={toggleHD}>
          {item.hdVersion ? '查看同主题高清版' : '返回原图'}
        </button>
      )}
      {item.details && item.details.length > 0 && (
        <dl className="artwork-dialog__details">
          {item.details.map((detail) => (
            <div key={detail.label}>
              <dt>{detail.label}</dt>
              <dd>{detail.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {item.image && (
        <a
          className="artwork-dialog__download"
          href={item.downloadPath ?? item.image}
          download={item.downloadName ?? true}
        >
          <Download size={15} aria-hidden="true" /> 下载原始文件
        </a>
      )}
    </div>
  )
}
