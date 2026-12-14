import {
  ArrowRight,
  Film,
  PanelsTopLeft,
  Search,
  Shapes,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { expandedAsset, type ExpandedAsset } from '../data/expanded-assets'
import { dayNightScenes } from '../data/expansion-content'
import { experimentDirectory } from '../data/landing-content'
import { AssetImage } from './AssetImage'

const sectionIcons: Partial<Record<(typeof experimentDirectory)[number]['href'], LucideIcon>> = {
  '#style': Shapes,
  '#applications': PanelsTopLeft,
  '#motion-poster': Film,
  '#workflow-scene': Workflow,
}

const previews: Partial<
  Record<
    (typeof experimentDirectory)[number]['href'],
    {
      kind: 'scene' | 'comparison' | 'module'
      assets: ExpandedAsset[]
    }
  >
> = {
  '#composition': { kind: 'scene', assets: [expandedAsset('media-generation-09-visual-design-')] },
  '#scene-experiments': {
    kind: 'comparison',
    assets: [dayNightScenes[0].day, dayNightScenes[0].night],
  },
  '#modular-playground': { kind: 'module', assets: [expandedAsset('02-cube-building.png')] },
}

export function ExperimentsIndex({
  creative,
  onOpenCommands,
}: {
  creative: boolean
  onOpenCommands: () => void
}) {
  return (
    <section
      className="shell-width lab-directory"
      id="experiments"
      aria-labelledby="experiments-title"
    >
      <header className="shell-section-heading lab-directory__heading">
        <h1 id="experiments-title">实验</h1>
        <div className="lab-directory__actions">
          <a className="craft-control" href="#interface-system">
            界面系统 <ArrowRight aria-hidden="true" />
          </a>
          <button className="craft-control" type="button" onClick={onOpenCommands}>
            <Search aria-hidden="true" /> 快速跳转
          </button>
        </div>
      </header>
      <nav className="lab-directory__links" aria-label="实验目录">
        {experimentDirectory.map((experiment) => {
          const preview = creative ? previews[experiment.href] : undefined
          const SectionIcon = creative ? sectionIcons[experiment.href] : undefined
          return (
            <a href={experiment.href} key={experiment.href} data-preview={preview?.kind}>
              {preview && (
                <span className="lab-directory__preview" aria-hidden="true">
                  {preview.assets.map((asset) => (
                    <AssetImage
                      key={asset.id}
                      asset={asset}
                      alt=""
                      loading={preview.kind === 'scene' ? 'eager' : 'lazy'}
                    />
                  ))}
                </span>
              )}
              {SectionIcon && (
                <span className="lab-directory__section-icon" aria-hidden="true">
                  <SectionIcon />
                </span>
              )}
              <strong>{experiment.label}</strong>
              <span className="lab-directory__description">{experiment.description}</span>
              <ArrowRight aria-hidden="true" />
            </a>
          )
        })}
      </nav>
    </section>
  )
}
