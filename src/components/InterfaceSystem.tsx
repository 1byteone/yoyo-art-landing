import { ArrowDownToLine, Search } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { expandedAssets, type ExpandedAsset } from '../data/expanded-assets'

const assetKinds = [
  { id: 'image', label: '图像与动图' },
  { id: 'video', label: '视频' },
  { id: 'vector', label: '矢量' },
] as const

const breakdown = assetKinds.map(({ id, label }) => ({
  id,
  label,
  count: expandedAssets.filter((asset) => asset.kind === id).length,
}))

type AssetKind = ExpandedAsset['kind'] | 'all'

export function InterfaceSystem({ onOpenCommands }: { onOpenCommands: () => void }) {
  const [kind, setKind] = useState<AssetKind>('all')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')
  const nameRef = useRef<HTMLInputElement>(null)
  const selected =
    kind === 'all' ? expandedAssets : expandedAssets.filter((asset) => asset.kind === kind)

  function selectKind(value: AssetKind) {
    setKind(value)
    setFeedback('')
  }

  function exportList(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const title = name.trim()
    if (!title) {
      setError('请输入清单名称。')
      nameRef.current?.focus()
      return
    }
    const assets = selected.map(({ id, name, path, kind, format, dimensions, bytes }) => ({
      id,
      name,
      path,
      kind,
      format,
      dimensions,
      bytes,
    }))
    const file = new Blob([JSON.stringify({ title, count: assets.length, assets }, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download =
      (title.replace(/[\\/:*?"<>|]/g, '-').replace(/[. ]+$/u, '') || 'YOYO 素材清单') + '.json'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setFeedback(`已导出 ${assets.length} 项素材。`)
  }

  return (
    <section
      id="interface-system"
      className="shell-width interface-system"
      aria-labelledby="interface-title"
    >
      <header className="interface-system__heading">
        <div>
          <h1 id="interface-title">界面系统</h1>
          <p>查看扩展素材构成，筛选并导出项目清单。</p>
        </div>
        <button className="craft-control" type="button" onClick={onOpenCommands}>
          <Search aria-hidden="true" /> 快速跳转
        </button>
      </header>
      <div className="interface-system__grid">
        <section className="craft-panel" aria-labelledby="inventory-breakdown">
          <header>
            <h2 id="inventory-breakdown">扩展素材构成</h2>
            <strong>{expandedAssets.length} 项</strong>
          </header>
          <p>选择一类素材，更新右侧的导出范围。</p>
          <div className="inventory-chart" role="group" aria-label="按素材类型筛选清单">
            {breakdown.map(({ id, label, count }) => (
              <button
                type="button"
                key={id}
                aria-pressed={kind === id}
                onClick={() => selectKind(kind === id ? 'all' : id)}
              >
                <span>{label}</span>
                <strong>{count}</strong>
                <span className="inventory-chart__track" aria-hidden="true">
                  <span style={{ inlineSize: `${(count / expandedAssets.length) * 100}%` }} />
                </span>
              </button>
            ))}
          </div>
        </section>
        <form
          className="craft-panel export-form"
          onSubmit={exportList}
          noValidate
          aria-labelledby="export-title"
        >
          <header>
            <h2 id="export-title">导出素材清单</h2>
            <span>JSON</span>
          </header>
          <label htmlFor="export-name">清单名称</label>
          <input
            id="export-name"
            ref={nameRef}
            className="craft-input"
            required
            maxLength={60}
            value={name}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'export-error' : undefined}
            placeholder="例如：YOYO 网页素材"
            onChange={(event) => {
              setName(event.currentTarget.value)
              setError('')
              setFeedback('')
            }}
          />
          {error && (
            <p className="export-form__error" id="export-error" role="alert">
              {error}
            </p>
          )}
          <label htmlFor="export-kind">素材类型</label>
          <select
            id="export-kind"
            className="craft-input"
            value={kind}
            onChange={(event) => selectKind(event.currentTarget.value as AssetKind)}
          >
            <option value="all">全部素材</option>
            {assetKinds.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
          <button className="craft-control craft-control--primary" type="submit">
            <ArrowDownToLine aria-hidden="true" /> 导出 {selected.length} 项素材
          </button>
          <p className="export-form__feedback" role="status">
            {feedback}
          </p>
        </form>
      </div>
    </section>
  )
}
