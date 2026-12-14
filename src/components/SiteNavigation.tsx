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
        <div className="shell-brand">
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
          <details className="version-switch">
            <summary aria-label="切换站点版本，当前为新版">
              <span>新版</span>
            </summary>
            <nav aria-label="站点版本">
              <strong>站点版本</strong>
              <span aria-current="page">
                <b>新版</b>
                <small>按栏目浏览，独立页面</small>
              </span>
              <a href="/versions/classic/index.html" aria-label="经典版">
                <b>经典版</b>
                <small>单页滚动，连续浏览</small>
              </a>
            </nav>
          </details>
        </div>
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
