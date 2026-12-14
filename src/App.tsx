import { useGalleryLight } from './components/useGalleryLight'
import { ArrowLeft } from 'lucide-react'
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { ApplicationsShowcase } from './components/ApplicationsShowcase'
import { AssetExplorer } from './components/AssetExplorer'
import { ArtworkPreview } from './components/ArtworkPreview'
import type { PreviewItem } from './components/ArtworkPreview'
import { CompositionPlayground } from './components/CompositionPlayground'
import { CommandPalette } from './components/CommandPalette'
import { ExperimentsIndex } from './components/ExperimentsIndex'
import { ExpandedExperiments } from './components/ExpandedExperiments'
import { ExpandedMotion } from './components/ExpandedMotion'
import { ExpandedVisuals } from './components/ExpandedVisuals'
import { GalleryArchive } from './components/GalleryArchive'
import { HeroGallery } from './components/HeroGallery'
import { HeroImageWall } from './components/HeroImageWall'
import { InterfaceSystem } from './components/InterfaceSystem'
import { ModularPlayground } from './components/ModularPlayground'
import { MotionPoster } from './components/MotionPoster'
import { SiteFooter } from './components/SiteFooter'
import { SiteNavigation, type DisplayMode } from './components/SiteNavigation'
import { ScrollReveal } from './components/ScrollReveal'
import { VisualStory } from './components/VisualStory'
import { WorkflowScene } from './components/WorkflowScene'
import { resolveSiteRoute, workViews } from './data/site-navigation'

function subscribeToHash(listener: () => void) {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

function getHash() {
  return window.location.hash
}

const displayModeKey = 'yoyo-display-mode'

function getDisplayMode(): DisplayMode {
  try {
    return window.localStorage.getItem(displayModeKey) === 'creative' ? 'creative' : 'simple'
  } catch {
    return 'simple'
  }
}

export default function App() {
  const hash = useSyncExternalStore(subscribeToHash, getHash)
  const route = resolveSiteRoute(hash)
  const [mode, setMode] = useState(getDisplayMode)
  const [commandsOpen, setCommandsOpen] = useState(false)
  const showContext = route.area === 'work' || Boolean(route.label)
  const experimentDetail =
    route.area === 'lab' && Boolean(route.label) && route.view !== 'interface-system'
  const main = useRef<HTMLElement>(null)
  useGalleryLight(main, mode === 'creative' && route.area !== 'home', route.view)
  const previousView = useRef(route.view)

  useEffect(() => {
    const openByShortcut = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return
      if (document.querySelector('dialog[open]')) return
      event.preventDefault()
      setCommandsOpen(true)
    }
    window.addEventListener('keydown', openByShortcut)
    return () => window.removeEventListener('keydown', openByShortcut)
  }, [])

  useLayoutEffect(() => {
    const fragment = hash.slice(1)
    const target = fragment !== route.view ? document.getElementById(fragment) : null
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })

    if (previousView.current !== route.view) main.current?.focus({ preventScroll: true })
    previousView.current = route.view
  }, [hash, route.view])

  function changeMode(next: DisplayMode) {
    setMode(next)
    try {
      window.localStorage.setItem(displayModeKey, next)
    } catch {
      // The in-memory preference also works when storage is unavailable.
    }
  }

  return (
    <div className="landing-page site-shell">
      <SiteNavigation area={route.area} mode={mode} onModeChange={changeMode} />
      {showContext && (
        <div
          className="shell-view-bar"
          data-mode={mode}
          data-experiment={experimentDetail || undefined}
        >
          <div className="shell-width shell-view-bar__inner">
            {route.area === 'work' ? (
              <nav className="shell-work-nav" aria-label="作品分类">
                {workViews.map(({ id, label }) => (
                  <a
                    href={'#' + id}
                    key={id}
                    aria-current={
                      route.view === id || (id === 'gallery' && route.view === 'scene-wall')
                        ? 'page'
                        : undefined
                    }
                  >
                    {label}
                  </a>
                ))}
              </nav>
            ) : route.label ? (
              <nav className="shell-context" aria-label="实验导航">
                <a href="#experiments">
                  <ArrowLeft aria-hidden="true" /> 实验目录
                </a>
                <span aria-current="page">{route.label}</span>
              </nav>
            ) : null}
          </div>
        </div>
      )}
      <main
        className="shell-main"
        ref={main}
        tabIndex={-1}
        data-view={route.view}
        data-mode={route.area === 'home' ? undefined : mode}
        data-experiment={experimentDetail || undefined}
        data-work-collection={
          (route.area === 'work' && route.view !== 'expanded-visuals') || undefined
        }
      >
        <ViewContent
          key={route.view}
          view={route.view}
          creative={mode === 'creative'}
          onOpenCommands={() => setCommandsOpen(true)}
        />
      </main>
      <SiteFooter />
      <CommandPalette open={commandsOpen} mode={mode} onClose={() => setCommandsOpen(false)} />
    </div>
  )
}

function ViewContent({
  view,
  creative,
  onOpenCommands,
}: {
  view: string
  creative: boolean
  onOpenCommands: () => void
}) {
  const [preview, setPreview] = useState<PreviewItem | null>(null)
  const views: Record<string, ReactNode> = {
    top: <HeroGallery creative={creative} />,
    'expanded-visuals': (
      <ExpandedVisuals view="expanded-visuals" onPreview={setPreview} creative={creative} />
    ),
    mascot: <ExpandedVisuals view="mascot" onPreview={setPreview} creative={creative} />,
    mockups: <ExpandedVisuals view="mockups" onPreview={setPreview} creative={creative} />,
    'icon-system': (
      <ExpandedVisuals view="icon-system" onPreview={setPreview} creative={creative} />
    ),
    gallery: <GalleryArchive onPreview={setPreview} />,
    'scene-wall': (
      <section className="scene-wall-view" id="scene-wall" aria-labelledby="scene-wall-title">
        <header className="shell-width shell-section-heading" data-reveal>
          <h1 id="scene-wall-title">滚动场景墙</h1>
          <a className="shell-inline-link" href="#gallery">
            <ArrowLeft aria-hidden="true" /> 场景画廊
          </a>
        </header>
        <HeroImageWall onPreview={setPreview} />
      </section>
    ),
    'motion-library': <ExpandedMotion onPreview={creative ? setPreview : undefined} />,
    experiments: <ExperimentsIndex creative={creative} onOpenCommands={onOpenCommands} />,
    'interface-system': <InterfaceSystem onOpenCommands={onOpenCommands} />,
    style: <VisualStory />,
    composition: <CompositionPlayground creative={creative} />,
    applications: <ApplicationsShowcase />,
    'scene-experiments': <ExpandedExperiments creative={creative} />,
    'motion-poster': <MotionPoster />,
    'workflow-scene': <WorkflowScene />,
    'modular-playground': <ModularPlayground creative={creative} />,
    assets: <AssetExplorer creative={creative} onPreview={setPreview} />,
  }

  return (
    <>
      {views[view]}
      <ScrollReveal />
      <ArtworkPreview creative={creative} item={preview} onClose={() => setPreview(null)} />
    </>
  )
}
