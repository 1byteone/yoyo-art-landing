import { useEffect, useId, useRef, useState } from 'react'
import type { ExpandedAsset } from '../data/expanded-assets'
import { AssetImage } from './AssetImage'

interface PanoramaProps {
  asset: ExpandedAsset
  title: string
  note?: string
}

export function Panorama({ asset, title, note }: PanoramaProps) {
  const headingId = useId()
  const instructionsId = useId()
  const viewportRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; left: number } | null>(null)
  const [position, setPosition] = useState(0)

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || !event.cancelable) return
      const delta = event.deltaX || event.deltaY
      const max = viewport.scrollWidth - viewport.clientWidth
      if ((delta < 0 && viewport.scrollLeft <= 0) || (delta > 0 && viewport.scrollLeft >= max - 1))
        return
      const unit =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? Number.parseFloat(getComputedStyle(viewport).fontSize)
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? viewport.clientWidth
            : 1
      event.preventDefault()
      viewport.scrollLeft += delta * unit
    }
    viewport.addEventListener('wheel', wheel, { passive: false })
    return () => viewport.removeEventListener('wheel', wheel)
  }, [])

  return (
    <figure className="panorama expansion-stack">
      <h3 id={headingId}>{title}</h3>
      <div
        ref={viewportRef}
        className="panorama__viewport"
        tabIndex={0}
        role="region"
        aria-labelledby={headingId}
        aria-describedby={instructionsId}
        onPointerDown={(event) => {
          if (event.pointerType === 'touch' || event.button !== 0) return
          const viewport = event.currentTarget
          drag.current = { x: event.clientX, left: viewport.scrollLeft }
          viewport.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          if (!drag.current) return
          event.currentTarget.scrollLeft = drag.current.left + drag.current.x - event.clientX
        }}
        onLostPointerCapture={() => {
          drag.current = null
        }}
        onKeyDown={(event) => {
          const viewport = event.currentTarget
          const step = viewport.clientWidth / 4
          switch (event.key) {
            case 'ArrowLeft':
              viewport.scrollLeft -= step
              break
            case 'ArrowRight':
              viewport.scrollLeft += step
              break
            case 'Home':
              viewport.scrollLeft = 0
              break
            case 'End':
              viewport.scrollLeft = viewport.scrollWidth
              break
            default:
              return
          }
          event.preventDefault()
        }}
        onScroll={(event) => {
          const viewport = event.currentTarget
          const max = viewport.scrollWidth - viewport.clientWidth
          setPosition(max ? Math.round((100 * viewport.scrollLeft) / max) : 0)
        }}
      >
        <AssetImage asset={asset} alt={title + '中的连续场景'} draggable={false} />
      </div>
      <figcaption className="panorama__caption">
        <span id={instructionsId}>拖动、滚轮或按左右方向键平移。{note}</span>
        <span>位置 {position}%</span>
        <meter
          className="panorama__progress"
          min={0}
          max={100}
          value={position}
          aria-hidden="true"
        />
      </figcaption>
    </figure>
  )
}
