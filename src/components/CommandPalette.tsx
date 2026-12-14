import { ArrowUpRight, Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { experimentDirectory } from '../data/landing-content'
import { siteAreas, workViews } from '../data/site-navigation'

const commands = [
  ...siteAreas
    .filter(({ id }) => id !== 'work')
    .map(({ href, label }) => ({ href, label, group: '导航' })),
  ...workViews.map(({ id, label }) => ({ href: '#' + id, label, group: '作品' })),
  ...experimentDirectory.map(({ href, label }) => ({ href, label, group: '实验' })),
  { href: '#interface-system', label: '界面系统', group: '实验' },
]

export function CommandPalette({
  open,
  mode,
  onClose,
}: {
  open: boolean
  mode: 'simple' | 'creative'
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const linksRef = useRef<HTMLUListElement>(null)
  const [query, setQuery] = useState('')
  const needle = query.trim().toLowerCase()
  const results = commands.filter(({ label, href, group }) =>
    (label + href + group).toLowerCase().includes(needle),
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      searchRef.current?.focus()
    } else if (!open && dialog.open) dialog.close()
  }, [open])

  function dismiss() {
    setQuery('')
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="command-palette craft-dialog"
      data-mode={mode}
      aria-labelledby="command-title"
      onCancel={(event) => {
        event.preventDefault()
        dismiss()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) dismiss()
      }}
    >
      <div
        className="command-palette__body"
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            dismiss()
            return
          }
          const links = Array.from(linksRef.current?.querySelectorAll('a') ?? [])
          if (!links.length) return
          const index = links.indexOf(document.activeElement as HTMLAnchorElement)
          if (event.key === 'Enter' && event.target === searchRef.current) {
            event.preventDefault()
            links[0].click()
          }
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            const next =
              event.key === 'ArrowDown'
                ? (links[index + 1] ?? links[0])
                : (links[index - 1] ?? searchRef.current)
            next?.focus()
          }
        }}
      >
        <header className="command-palette__heading">
          <h2 id="command-title">快速跳转</h2>
          <button
            type="button"
            className="craft-control"
            aria-label="关闭快速跳转"
            onClick={dismiss}
          >
            <X aria-hidden="true" />
          </button>
        </header>
        <label className="command-palette__search">
          <Search aria-hidden="true" />
          <span className="sr-only">搜索页面与实验</span>
          <input
            className="craft-input"
            ref={searchRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder="搜索页面与实验"
          />
        </label>
        <p className="sr-only" role="status">
          {results.length} 个匹配页面
        </p>
        {results.length ? (
          <ul ref={linksRef} className="command-palette__results">
            {results.map(({ href, label, group }) => (
              <li key={href}>
                <a href={href} onClick={dismiss}>
                  <strong>{label}</strong>
                  <span>{group}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="command-palette__empty">没有找到页面。试试「场景」或「素材」。</p>
        )}
      </div>
    </dialog>
  )
}
