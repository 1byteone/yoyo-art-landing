import { auxiliaryAssets, compositionSources } from './assets'
import { sceneArtwork } from './scene-artwork'

const featured = [sceneArtwork[0], sceneArtwork[3], sceneArtwork[14], sceneArtwork[6]]
export const scenes = [...featured, ...sceneArtwork.filter((scene) => !featured.includes(scene))]
export const paperColor = '#fff3e2'
export const paperOpacity = 0.24

function material(id: string) {
  const item = auxiliaryAssets.find((asset) => asset.id === id)
  if (!item?.paths[0] || !item.dimensions) throw new Error('Missing composition asset AUX-' + id)
  const [width, height] = item.dimensions.split(' × ').map(Number)
  return { src: item.paths[0], width, height }
}

function foreground(
  id: string,
  label: string,
  span: number,
  placement: 'center' | 'corner' = 'center',
) {
  const image = material(id)
  // Geometry is a fraction of the 3:2 artboard, shared by preview and export.
  return { ...image, label, placement, span, rise: (span * 1.5 * image.height) / image.width }
}

export const foregrounds = [
  foreground('14', '方块岛屿', 0.54),
  foreground('15', '花园平台', 0.84),
  foreground('16', '产品平台', 0.84),
  foreground(compositionSources.garden, '植物组合', 0.3, 'corner'),
  foreground(compositionSources.planter, '模块花盆', 0.25, 'corner'),
  foreground(compositionSources.mascot, 'YOYO 吉祥物', 0.36, 'corner'),
]
const paper = material(compositionSources.paper)

export function initialPosition(index: number) {
  const { span, rise, placement } = foregrounds[index]
  return { x: placement === 'center' ? (1 - span) / 2 : 1 - span - 0.01, y: 1 - rise - 0.01 }
}

export const defaults = {
  sceneIndex: 0,
  foregroundIndex: 1,
  position: initialPosition(1),
  scale: 100,
  layers: { background: true, midground: true, foreground: true, decoration: true },
}
export type Composition = typeof defaults

export function compositionLayers({ sceneIndex, foregroundIndex, scale, position }: Composition) {
  const foreground = foregrounds[foregroundIndex]
  const size = (scale / 100) * 0.84
  return [
    { name: 'background', src: paper.src, x: 0, y: 0, w: 1, h: 1 },
    {
      name: 'midground',
      src: scenes[sceneIndex].path,
      x: (1 - size) / 2,
      y: (1 - size) / 2 - Math.min(0.05, Math.max(0, (1 - size) / 2)),
      w: size,
      h: size,
    },
    {
      name: 'foreground',
      src: foreground.src,
      ...position,
      w: foreground.span,
      h: foreground.rise,
    },
  ] as const
}
