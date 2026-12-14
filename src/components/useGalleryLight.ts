import { useEffect, type RefObject } from 'react'

const surfaces =
  '.key-stage__canvas, .lab-directory__links a, .asset-entry, .gallery-tile, .expansion-mini, .expansion-card'

export function useGalleryLight(
  root: RefObject<HTMLElement | null>,
  enabled: boolean,
  view: string,
) {
  useEffect(() => {
    const host = root.current
    if (!enabled || !host) return
    const media = matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    let active: HTMLElement | null = null
    let frame = 0
    function reset() {
      cancelAnimationFrame(frame)
      if (!active) return
      for (const property of ['--light-x', '--light-y', '--pitch', '--yaw'])
        active.style.removeProperty(property)
      active = null
    }
    function move(event: PointerEvent) {
      if (!media.matches || event.pointerType === 'touch') return
      const card =
        event.target instanceof Element ? event.target.closest<HTMLElement>(surfaces) : null
      if (active !== card) reset()
      if (!card) return
      active = card
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width
        const y = (event.clientY - rect.top) / rect.height
        card.style.setProperty('--light-x', x * 100 + '%')
        card.style.setProperty('--light-y', y * 100 + '%')
        card.style.setProperty('--pitch', (0.5 - y) * 3 + 'deg')
        card.style.setProperty('--yaw', (x - 0.5) * 3 + 'deg')
      })
    }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', reset)
    media.addEventListener('change', reset)
    return () => {
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', reset)
      media.removeEventListener('change', reset)
      reset()
    }
  }, [root, enabled, view])
}
