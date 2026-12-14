import {
  Download,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  Minus,
  Plus,
  X,
} from 'lucide-react'
import {
  Fragment,
  useEffectEvent,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type PointerEvent,
} from 'react'
import type { PreviewItem } from './ArtworkPreview'
import { useReducedMotion } from './useReducedMotion'
import { setAmbientColor } from './ambientColor'

const surfaces = [
  ['stage', '展台'],
  ['paper', '白色'],
  ['dark', '深色'],
  ['grid', '透明棋盘格'],
] as const
const origin = { x: 0, y: 0 }
const clamp = (n: number, max: number) => Math.min(max, Math.max(-max, n))

interface ViewerProps {
  initial: PreviewItem
  children: (item: PreviewItem, toggleHD?: () => void) => ReactNode
  onClose: () => void
}

export function ImageViewer({ initial, children, onClose }: ViewerProps) {
  const items = initial.group?.length ? initial.group : [initial]
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      items.findIndex((i) => i.image === initial.image && i.label === initial.label),
    ),
  )
  const [showHD, setShowHD] = useState(false)
  const entry = items[index]
  const current = showHD && entry.hdVersion ? entry.hdVersion : entry
  const reduced = useReducedMotion()
  const [wide, setWide] = useState(false)
  const [surface, setSurface] = useState<string>('stage')
  const [scale, setScale] = useState(1)
  const [offset, setOffset] = useState(origin)
  const [failed, setFailed] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: number; x: number; y: number } | null>(null)
  const src = reduced && current.motionFallback ? current.motionFallback : current.image
  const plinth = current.onPlinth && surface === 'stage' && scale === 1
  function zoom(value: number) {
    const next = Math.min(5, Math.max(1, value))
    setScale(next)
    setOffset(
      next === 1
        ? origin
        : boundedOffset((offset.x * next) / scale, (offset.y * next) / scale, next),
    )
    drag.current = null
  }
  function boundedOffset(x: number, y: number, factor: number) {
    const image = stage.current?.querySelector('img')
    if (!image?.naturalWidth || !stage.current) return origin
    const { clientWidth: w, clientHeight: h } = stage.current
    const fit = Math.min(w / image.naturalWidth, h / image.naturalHeight) * 0.92 * factor
    return {
      x: clamp(x, Math.max(0, (image.naturalWidth * fit - w) / 2)),
      y: clamp(y, Math.max(0, (image.naturalHeight * fit - h) / 2)),
    }
  }
  useEffect(() => {
    const resize = () => setOffset((prev) => boundedOffset(prev.x, prev.y, scale))
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [scale])
  function resetView() {
    zoom(1)
    stage.current?.style.removeProperty('--art-color')
    setFailed(false)
  }
  function step(direction: number) {
    if (items.length < 2) return
    resetView()
    setShowHD(false)
    setIndex((i) => (i + direction + items.length) % items.length)
  }
  function pan(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return
    setOffset(boundedOffset(event.clientX - drag.current.x, event.clientY - drag.current.y, scale))
  }
  const handleKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.defaultPrevented || !stage.current?.closest('dialog[open]')) return

    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (scale > 1 && event.shiftKey && event.key.startsWith('Arrow')) {
      const dx = Number(event.key === 'ArrowLeft') - Number(event.key === 'ArrowRight')
      const dy = Number(event.key === 'ArrowUp') - Number(event.key === 'ArrowDown')
      setOffset(boundedOffset(offset.x + dx * 48, offset.y + dy * 48, scale))
      event.preventDefault()
      return
    }
    switch (event.key) {
      case 'ArrowLeft':
        step(-1)
        break
      case 'ArrowRight':
        step(1)
        break
      case '+':
      case '=':
        zoom(scale + 0.25)
        break
      case '-':
        zoom(scale - 0.25)
        break
      case '0':
        zoom(1)
        break
      default:
        return
    }
    event.preventDefault()
  })
  const handleCancel = useEffectEvent((event: Event) => {
    if (!wide) return
    event.preventDefault()
    setWide(false)
    zoom(1)
  })
  useEffect(() => {
    const dialog = stage.current?.closest('dialog')
    if (!dialog) return
    // A drag or a disabled zoom control can leave focus on the document.
    document.addEventListener('keydown', handleKey)
    dialog.addEventListener('cancel', handleCancel)
    return () => {
      document.removeEventListener('keydown', handleKey)
      dialog.removeEventListener('cancel', handleCancel)
    }
  }, [])
  return (
    <div className="viewer-shell" data-wide={wide}>
      <div className="viewer-bar">
        {items.length > 1 && (
          <div className="viewer-pages">
            <button aria-label="上一张" onClick={() => step(-1)}>
              <ChevronLeft />
            </button>
            <span>
              {index + 1} / {items.length}
            </span>
            <button aria-label="下一张" onClick={() => step(1)}>
              <ChevronRight />
            </button>
          </div>
        )}
        <strong id="viewer-title" aria-live="polite">
          {current.title}
        </strong>
        {wide && (
          <a
            className="viewer-download"
            href={current.downloadPath ?? current.image ?? undefined}
            download={current.downloadName ?? true}
            aria-label="下载原始文件"
            title="下载原始文件"
          >
            <Download size={18} />
          </a>
        )}
        <button
          aria-label={wide ? '退出沉浸' : '铺满窗口'}
          title={wide ? '退出沉浸' : '铺满窗口'}
          onClick={() => {
            setWide(!wide)
            zoom(1)
          }}
        >
          {wide ? <Minimize /> : <Maximize />}
        </button>
        <button aria-label="关闭预览" onClick={onClose}>
          <X />
        </button>
      </div>
      <div className="viewer-art">
        <div
          className="viewer-stage"
          ref={stage}
          data-surface={surface}
          data-zoomed={scale > 1}
          data-plinth={plinth || undefined}
          title={scale === 1 ? '双击放大' : '拖动画面或按 Shift + 方向键平移，双击复位'}
          onDoubleClick={() => zoom(scale === 1 ? 2 : 1)}
          onPointerDown={(event) => {
            if (scale === 1 || !event.isPrimary || event.button !== 0) return
            event.currentTarget.setPointerCapture(event.pointerId)
            drag.current = {
              id: event.pointerId,
              x: event.clientX - offset.x,
              y: event.clientY - offset.y,
            }
          }}
          onPointerMove={pan}
          onLostPointerCapture={() => {
            drag.current = null
          }}
        >
          {failed ? (
            <span role="alert">图片暂时无法显示</span>
          ) : (
            <img
              key={current.label ?? src}
              src={src ?? undefined}
              alt={current.imageAlt}
              draggable={false}
              onLoad={(event) => setAmbientColor(event.currentTarget, stage.current)}
              onError={() => setFailed(true)}
              style={{
                transform: 'translate(' + offset.x + 'px,' + offset.y + 'px) scale(' + scale + ')',
              }}
            />
          )}
        </div>
        <div className="viewer-tools">
          <div role="group" aria-label="图片缩放">
            <button aria-label="缩小" disabled={scale <= 1} onClick={() => zoom(scale - 0.25)}>
              <Minus />
            </button>
            <button title="适应画面" aria-label="重置缩放" onClick={() => zoom(1)}>
              {Math.round(scale * 100)}%
            </button>
            <button aria-label="放大" disabled={scale >= 5} onClick={() => zoom(scale + 0.25)}>
              <Plus />
            </button>
          </div>
          <div role="group" aria-label="预览底色">
            {surfaces.map(([id, label]) => (
              <button
                key={id}
                title={label}
                aria-label={label}
                aria-pressed={surface === id}
                onClick={() => setSurface(id)}
              >
                <i data-surface={id} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <Fragment key={index}>
        {children(
          current,
          entry.hdVersion
            ? () => {
                resetView()
                setShowHD(!showHD)
              }
            : undefined,
        )}
      </Fragment>
    </div>
  )
}
