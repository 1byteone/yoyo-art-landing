import { siteAreas, type SiteArea } from '../data/site-navigation'

const displayModes = [
  { id: 'simple', label: '简洁', title: '管理简洁风' },
  { id: 'creative', label: '创意', title: '艺术创意风' },
] as const

export type DisplayMode = (typeof displayModes)[number]['id']

interface SiteNavigationProps {
  area: SiteArea
  mode: DisplayMode
  onModeChange: (mode: DisplayMode) => void
}

export function SiteNavigation({ area, mode, onModeChange }: SiteNavigationProps) {
  return (
    <header className="shell-header">
      <div className="shell-width shell-header__inner">
        <a className="wordmark" href="#top" aria-label="YOYO，返回首页">
          <span className="wordmark__symbol" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>
            YOYO<span className="wordmark__period">.</span>
          </span>
        </a>
        <nav className="shell-primary-nav" aria-label="主导航">
          {siteAreas.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={area === link.id ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="shell-mode" data-mode={mode} role="group" aria-label="展示风格">
          {displayModes.map(({ id, label, title }) => (
            <button
              type="button"
              key={id}
              title={title}
              aria-label={title}
              aria-pressed={mode === id}
              onClick={() => onModeChange(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
