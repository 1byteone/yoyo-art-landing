import { experimentDirectory } from './landing-content'

export const siteAreas = [
  { id: 'home', href: '#top', label: '首页' },
  { id: 'work', href: '#expanded-visuals', label: '作品' },
  { id: 'lab', href: '#experiments', label: '实验' },
  { id: 'assets', href: '#assets', label: '资产库' },
] as const

export type SiteArea = (typeof siteAreas)[number]['id']

export const workViews = [
  { id: 'expanded-visuals', label: '主视觉' },
  { id: 'mascot', label: '吉祥物' },
  { id: 'mockups', label: '应用' },
  { id: 'icon-system', label: '图标' },
  { id: 'gallery', label: '场景' },
  { id: 'motion-library', label: '动态' },
] as const

const aliases: Record<string, string> = {
  'key-visuals': 'expanded-visuals',
  'day-night': 'scene-experiments',
  seasons: 'scene-experiments',
  pattern: 'scene-experiments',
  'sprite-experiment': 'scene-experiments',
  contact: 'top',
}

export function resolveSiteRoute(hash: string): { view: string; area: SiteArea; label?: string } {
  const fragment = hash.slice(1)
  const view = Object.hasOwn(aliases, fragment) ? aliases[fragment] : fragment

  if (view === 'assets') return { view, area: 'assets' }
  if (view === 'scene-wall' || workViews.some((entry) => entry.id === view))
    return { view, area: 'work' }
  if (view === 'experiments') return { view, area: 'lab' }
  if (view === 'interface-system') return { view, area: 'lab', label: '界面系统' }

  const experiment = experimentDirectory.find(({ href }) => href === '#' + view)
  if (experiment) return { view, area: 'lab', label: experiment.label }

  return { view: 'top', area: 'home' }
}
