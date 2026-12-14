import manifest from './expanded-assets.json'

export interface ExpandedAsset {
  id: string
  name: string
  group: string
  path: string
  pack: string
  format: string
  bytes: number
  source: string
  kind: 'image' | 'video' | 'vector'
  dimensions: string
  transparency: string
  poster?: string
}

export const expandedAssets = manifest as ExpandedAsset[]

export function expandedAsset(filePrefix: string) {
  const asset = expandedAssets.find((item) => item.path.split('/').at(-1)?.startsWith(filePrefix))
  if (!asset) throw new Error('Missing expanded asset: ' + filePrefix)
  return asset
}

export const originalWorkflowVideo = 'v04-workflow-node-lighting.mp4'
