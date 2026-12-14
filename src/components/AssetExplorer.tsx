import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { auxiliaryAssets } from '../data/assets'
import type { AssetStatus } from '../data/assets'
import { yoyoAssets } from '../data/yoyo-assets'
import { expandedAssets, originalWorkflowVideo } from '../data/expanded-assets'
import { spriteFrames } from '../data/expansion-content'
import type { PreviewItem } from './ArtworkPreview'

type Scope = 'all' | 'primary' | 'auxiliary' | 'expanded'

interface AssetRecord {
  id: string
  name: string
  scope: 'primary' | 'auxiliary' | 'expanded'
  group: string
  path: string | null
  dimensions: string
  format: string
  transparency: string
  source: string
  usage: string
  status: AssetStatus
  bytes?: number
  description: string
  kind?: 'image' | 'video' | 'vector'
  poster?: string
}

interface AssetExplorerProps {
  onPreview: (item: PreviewItem) => void
}

const primaryRecords: AssetRecord[] = yoyoAssets.map((asset) => ({
  id: asset.id.toUpperCase(),
  name: asset.title,
  scope: 'primary',
  group: asset.category,
  path: asset.path,
  dimensions: asset.width + ' × ' + asset.height,
  format: asset.format,
  transparency: 'No',
  source: asset.fileName,
  usage: asset.usage,
  status: 'Integrated',
  bytes: asset.bytes,
  description: asset.content,
}))

const auxiliaryRecords: AssetRecord[] = auxiliaryAssets.map((asset) => ({
  id: 'AUX-' + asset.id,
  name: asset.name,
  scope: 'auxiliary',
  group: asset.group,
  path: asset.paths[0] ?? null,
  dimensions: asset.dimensions ?? '未提供',
  format: asset.format ?? '未提供',
  transparency:
    asset.transparency === 'yes' ? 'Yes' : asset.transparency === 'no' ? 'No' : asset.transparency,
  source: asset.source ?? '尚无可验证文件',
  usage: asset.intendedSection + ' / ' + asset.layer,
  status: asset.status,
  description: asset.paths.length
    ? '当前项目中已登记此资产路径。该条目不代表它拥有独立于源素材的新图像文件。'
    : '当前项目中未找到该项独立素材；不使用相近图片代替。',
}))

const expandedRecords: AssetRecord[] = expandedAssets.map((asset) => ({
  id: asset.id,
  name: asset.name,
  scope: 'expanded',
  group: asset.group,
  path: asset.path,
  dimensions: asset.dimensions,
  format: asset.format,
  transparency: asset.transparency,
  source: asset.source,
  usage: asset.group + ' / ' + asset.pack,
  status: asset.source.endsWith('/' + originalWorkflowVideo) ? 'Rejected' : 'Integrated',
  bytes: asset.bytes,
  description: asset.source.endsWith('/' + originalWorkflowVideo)
    ? '原始 V-04 的结尾变暗。动态区使用修正后的循环版。'
    : '来自 ' + asset.pack + ' 素材包。',
  kind: asset.kind,
  poster: asset.poster,
}))

const assetRecords = [...primaryRecords, ...auxiliaryRecords, ...expandedRecords]
const scopes: Array<{ id: Scope; label: string }> = [
  { id: 'all', label: '全部资产' },
  { id: 'primary', label: '16 张主图' },
  { id: 'auxiliary', label: '49 项辅助' },
  { id: 'expanded', label: expandedRecords.length + ' 项新增' },
]
const statusLabels: AssetStatus[] = [
  'Available',
  'Integrated',
  'Needs Optimization',
  'Missing',
  'Rejected',
]

function statusLabel(status: AssetStatus) {
  const labels: Record<AssetStatus, string> = {
    Available: '可用',
    Integrated: '已接入',
    'Needs Optimization': '待优化',
    Missing: '缺失',
    Rejected: '不采用',
  }
  return labels[status]
}

export function AssetExplorer({ onPreview }: AssetExplorerProps) {
  const [scope, setScope] = useState<Scope>('all')
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('all')
  const [status, setStatus] = useState<'all' | AssetStatus>('all')
  const [page, setPage] = useState(0)
  const pageSize = 12

  const groups = useMemo(
    () => [
      ...new Set(
        assetRecords
          .filter((item) => scope === 'all' || item.scope === scope)
          .map((item) => item.group),
      ),
    ],
    [scope],
  )
  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    return assetRecords.filter((item) => {
      const matchesScope = scope === 'all' || item.scope === scope
      const matchesGroup = group === 'all' || item.group === group
      const matchesStatus = status === 'all' || item.status === status
      const searchable = [item.id, item.name, item.source, item.usage, item.group]
        .join(' ')
        .toLocaleLowerCase()
      return (
        matchesScope &&
        matchesGroup &&
        matchesStatus &&
        (!normalizedQuery || searchable.includes(normalizedQuery))
      )
    })
  }, [group, query, scope, status])
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const visibleRecords = filtered.slice(page * pageSize, (page + 1) * pageSize)

  const changeScope = (nextScope: Scope) => {
    setScope(nextScope)
    setGroup('all')
    setPage(0)
  }

  const openAsset = (asset: AssetRecord) => {
    const archiveOnly = asset.kind === 'video' && asset.status === 'Rejected'
    onPreview({
      title: asset.name,
      description: asset.description,
      image: archiveOnly ? (asset.poster ?? null) : asset.path,
      imageAlt: asset.path ? asset.group + '素材 ' + asset.name : '',
      label: asset.id + ' / ' + statusLabel(asset.status),
      video: asset.kind === 'video' && !archiveOnly,
      poster: asset.poster,
      downloadPath: asset.path ?? undefined,
      motionFallback: asset.format === 'GIF' ? spriteFrames[0].path : undefined,
      downloadName: asset.path?.split('/').pop(),
      details: [
        { label: '资产类别', value: asset.scope === 'primary' ? '主视觉' : asset.group },
        { label: '路径 / 来源', value: asset.path ?? asset.source },
        { label: '尺寸 / 格式', value: asset.dimensions + ' / ' + asset.format },
        { label: '透明通道', value: asset.transparency },
        { label: '用途 / 图层', value: asset.usage },
        { label: '接入状态', value: statusLabel(asset.status) },
        { label: '来源分组', value: asset.source },
        ...(asset.bytes
          ? [{ label: '文件大小', value: Math.round(asset.bytes / 1024) + ' KB' }]
          : []),
        ...(asset.scope === 'primary'
          ? [
              { label: 'object-fit', value: 'contain' },
              { label: '裁切建议', value: '不裁切，保持完整等距场景' },
            ]
          : []),
      ],
    })
  }

  return (
    <section className="asset-explorer" id="assets" aria-labelledby="asset-explorer-title">
      <div className="asset-explorer__inner">
        <header className="shell-section-heading">
          <h1 id="asset-explorer-title">资产库</h1>
          <p>搜索素材，打开详情查看规格或下载原文件。</p>
        </header>

        <div className="asset-explorer__toolbar" data-reveal>
          <label className="asset-search">
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">搜索资产名称、ID、路径或用途</span>
            <input
              type="search"
              value={query}
              placeholder="搜索名称、ID、路径或用途"
              onChange={(event) => {
                setQuery(event.currentTarget.value)
                setPage(0)
              }}
            />
          </label>
          <div className="asset-scope" role="group" aria-label="选择资产范围">
            {scopes.map((item) => (
              <button
                type="button"
                key={item.id}
                aria-pressed={scope === item.id}
                className={scope === item.id ? 'is-active' : ''}
                onClick={() => changeScope(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <label className="asset-select">
            <span>类别</span>
            <select
              value={group}
              onChange={(event) => {
                setGroup(event.currentTarget.value)
                setPage(0)
              }}
            >
              <option value="all">全部类别</option>
              {groups.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="asset-select">
            <span>状态</span>
            <select
              value={status}
              onChange={(event) => {
                setStatus(event.currentTarget.value as 'all' | AssetStatus)
                setPage(0)
              }}
            >
              <option value="all">全部状态</option>
              {statusLabels.map((item) => (
                <option key={item} value={item}>
                  {statusLabel(item)}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="asset-explorer__results" aria-live="polite">
          <span>{filtered.length} 项匹配</span>
        </div>
        {visibleRecords.length ? (
          <div className="asset-grid" data-testid="asset-grid">
            {visibleRecords.map((asset) => (
              <button
                type="button"
                key={asset.id}
                className="asset-entry"
                data-testid="asset-entry"
                onClick={() => openAsset(asset)}
              >
                <span
                  className={
                    asset.path ? 'asset-entry__preview' : 'asset-entry__preview is-missing'
                  }
                >
                  {asset.path ? (
                    asset.poster ? (
                      <img src={asset.poster} alt="" loading="lazy" />
                    ) : asset.kind === 'video' ? (
                      <span className="asset-entry__video">视频 · {asset.format}</span>
                    ) : (
                      <img
                        src={asset.format === 'GIF' ? spriteFrames[0].path : asset.path}
                        alt=""
                        loading="lazy"
                      />
                    )
                  ) : (
                    <span>无文件</span>
                  )}
                </span>
                <span className="asset-entry__meta">
                  <strong>{asset.name}</strong>
                  <span>
                    {asset.group} · {asset.dimensions}
                  </span>
                  {asset.status !== 'Integrated' && (
                    <span className="asset-status" data-status={asset.status}>
                      {statusLabel(asset.status)}
                    </span>
                  )}
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            ))}
          </div>
        ) : (
          <p className="asset-empty">没有符合条件的资产。调整搜索词或筛选条件。</p>
        )}

        <div className="asset-pagination">
          <span>
            第 {page + 1} / {pageCount} 页
          </span>
          <div>
            <button
              type="button"
              className="icon-button"
              aria-label="上一页资产"
              disabled={page === 0}
              onClick={() => setPage((current) => Math.max(0, current - 1))}
            >
              <ArrowLeft size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label="下一页资产"
              disabled={page + 1 >= pageCount}
              onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))}
            >
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
