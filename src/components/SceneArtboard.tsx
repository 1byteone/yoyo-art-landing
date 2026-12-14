import { useRef, type PointerEvent } from 'react'
import {
  paperColor,
  paperOpacity,
  compositionLayers,
  foregrounds,
  scenes,
  type Composition,
} from '../data/composition'

type Position = Composition['position']
interface Props {
  value: Composition
  onMove: (point: Position, gesture?: symbol) => void
}

export function SceneArtboard({ value, onMove }: Props) {
  const { layers, foregroundIndex, sceneIndex, position } = value
  const foreground = foregrounds[foregroundIndex]
  const drag = useRef<{
    pointer: number
    gesture: symbol
    clientX: number
    clientY: number
    start: Position
  } | null>(null)
  function move(x: number, y: number, gesture?: symbol) {
    const next = {
      x: Math.max(0, Math.min(1 - foreground.span, x)),
      y: Math.max(0, Math.min(1 - foreground.rise, y)),
    }
    if (next.x !== position.x || next.y !== position.y) onMove(next, gesture)
  }
  function pointerMove(e: PointerEvent<HTMLImageElement>) {
    const active = drag.current
    if (!active || active.pointer !== e.pointerId) return
    const bounds = e.currentTarget.parentElement!.getBoundingClientRect()
    move(
      active.start.x + (e.clientX - active.clientX) / bounds.width,
      active.start.y + (e.clientY - active.clientY) / bounds.height,
      active.gesture,
    )
  }
  return (
    <div className="scene-print" style={layers.background ? { background: paperColor } : undefined}>
      {compositionLayers(value).map(({ name, src, x, y, w, h }) => {
        if (!layers[name]) return null
        const style = {
          opacity: name === 'background' ? paperOpacity : 1,
          left: x * 100 + '%',
          top: y * 100 + '%',
          width: w * 100 + '%',
          height: h * 100 + '%',
        }
        if (name !== 'foreground')
          return (
            <img
              key={name}
              data-layer={name}
              style={style}
              src={src}
              alt={name === 'midground' ? scenes[sceneIndex].content : ''}
              draggable={false}
            />
          )
        return (
          <img
            key={name}
            data-layer={name}
            style={style}
            src={src}
            alt={'移动前景：' + foreground.label}
            aria-describedby="position-hint"
            tabIndex={0}
            draggable={false}
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0) return
              e.currentTarget.setPointerCapture(e.pointerId)
              drag.current = {
                pointer: e.pointerId,
                gesture: Symbol(),
                clientX: e.clientX,
                clientY: e.clientY,
                start: position,
              }
            }}
            onPointerMove={pointerMove}
            onLostPointerCapture={() => {
              drag.current = null
            }}
            onKeyDown={(e) => {
              if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return
              e.preventDefault()
              const step = e.shiftKey ? 0.05 : 0.01
              move(
                position.x +
                  step * (Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft')),
                position.y + step * (Number(e.key === 'ArrowDown') - Number(e.key === 'ArrowUp')),
              )
            }}
          />
        )
      })}
      {layers.decoration && (
        <div className="scene-guides" aria-hidden="true">
          {layers.midground && <span>01 / 主体</span>}
          {layers.foreground && <span className="depth-guide">02 / 前景</span>}
        </div>
      )}
    </div>
  )
}
