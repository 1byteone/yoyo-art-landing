import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  FileCode2,
  FileQuestion,
  Search,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { auxiliaryAssets } from '../data/assets'
import type { AssetStatus } from '../data/assets'
import { sceneArtwork } from '../data/scene-artwork'
import { yoyoAssets } from '../data/yoyo-assets'
import { expandedAssets, originalWorkflowVideo } from '../data/expanded-assets'
import { spriteFrames } from '../data/expansion-content'
import type { PreviewItem } from './ArtworkPreview'

type Scope = 'all' | 'primary' | 'auxiliary' | 'expanded'

const sections = [
  { id: 'media', label: '素材文件' },
  { id: 'code', label: '代码实现' },
  { id: 'missing', label: '待补素材' },
] as const
type Section = (typeof sections)[number]['id']

interface AssetRecord {
  implementation?: string
  generatedName?: string
  lightEffect?: boolean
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
  creative: boolean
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
  generatedName: asset.generatedName,
  lightEffect: ['02', '08', '41'].includes(asset.id),
  bytes: asset.bytes,
  group: asset.group,
  path: asset.format === 'HTML/CSS' ? null : (asset.paths[0] ?? null),
  implementation: asset.format === 'HTML/CSS' ? asset.paths[0] : undefined,
  dimensions: asset.dimensions ?? '未提供',
  format: asset.format ?? '未提供',
  transparency:
    asset.transparency === 'yes' ? 'Yes' : asset.transparency === 'no' ? 'No' : asset.transparency,
  source: asset.source ?? '尚无可验证文件',
  usage: asset.intendedSection + ' / ' + asset.layer,
  status: asset.status,
  description:
    asset.format === 'HTML/CSS'
      ? '这项效果由页面组件或样式实现，可查看源码位置，没有独立图片可下载。'
      : asset.generatedName
        ? asset.generatedName +
          ' · YOYO 新生成的' +
          (asset.transparency === 'yes' ? '透明图层' : '独立插画') +
          (asset.group === 'motion' ? '，可用于动效制作的静态素材。' : '。')
        : asset.paths.length
          ? '这项辅助素材复用了现有原图，下载时会保留完整画面。'
          : '尚未提供独立源文件，暂时无法预览或下载。',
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
  { id: 'auxiliary', label: auxiliaryRecords.length + ' 项辅助' },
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

export function AssetExplorer({ creative, onPreview }: AssetExplorerProps) {
  const [scope, setScope] = useState<Scope>('all')
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('all')
  const [status, setStatus] = useState<'all' | AssetStatus>('all')
  const [page, setPage] = useState(0)
  const [section, setSection] = useState<Section>('media')
  const pageSize = 12

  function resetResults() {
    setSection('media')
    setPage(0)
  }

  const availableStatuses = statusLabels.filter((value) =>
    assetRecords.some((item) => (scope === 'all' || item.scope === scope) && item.status === value),
  )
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
      const searchable = [
        item.id,
        item.name,
        item.generatedName,
        item.path,
        item.implementation,
        item.source,
        item.usage,
        item.group,
      ]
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
  const results: Record<Section, AssetRecord[]> = { media: [], code: [], missing: [] }
  for (const item of filtered) {
    results[item.path ? 'media' : item.implementation ? 'code' : 'missing'].push(item)
  }
  const availableSections = sections.filter(({ id }) => results[id].length)
  const active = results[section].length ? section : (availableSections[0]?.id ?? 'media')
  const records = results[active]
  const pageCount = Math.max(1, Math.ceil(records.length / pageSize))
  const visibleRecords = records.slice(page * pageSize, (page + 1) * pageSize)

  const changeScope = (nextScope: Scope) => {
    setScope(nextScope)
    if (
      !assetRecords.some(
        (item) => (nextScope === 'all' || item.scope === nextScope) && item.status === status,
      )
    )
      setStatus('all')
    setGroup('all')
    resetResults()
  }

  const asPreview = (asset: AssetRecord): PreviewItem => {
    if (!asset.path) {
      return {
        title: asset.name,
        label: asset.id + ' / ' + (asset.implementation ? '代码实现' : '待补素材'),
        description: asset.description,
        image: null,
        imageAlt: '',
        details: [
          { label: '资产类别', value: asset.group },
          { label: '用途 / 图层', value: asset.usage },
          {
            label: asset.implementation ? '源码位置' : '文件状态',
            value: asset.implementation ?? asset.source,
          },
          { label: '接入状态', value: statusLabel(asset.status) },
        ],
      }
    }
    const scene = sceneArtwork.find((entry) => entry.original.path === asset.path)
    const archiveOnly = asset.kind === 'video' && asset.status === 'Rejected'
    return {
      title: asset.name,
      description: asset.description,
      image: archiveOnly ? (asset.poster ?? null) : asset.path,
      lightEffect: asset.lightEffect,
      hdVersion: scene
        ? {
            title: scene.title,
            label: scene.packId + ' / 同主题高清版',
            description: scene.content,
            image: scene.path,
            imageAlt: scene.content,
            details: [
              { label: '高清场景', value: scene.width + ' × ' + scene.height + ' / WebP' },
              { label: '版本说明', value: '来自扩展素材包，构图与原图不同。' },
              { label: '路径 / 来源', value: scene.path },
            ],
          }
        : undefined,
      imageAlt: asset.group + '素材 ' + asset.name,
      label: asset.id + ' / ' + statusLabel(asset.status),
      video: asset.kind === 'video' && !archiveOnly,
      poster: asset.poster,
      downloadPath: asset.path,
      motionFallback: asset.format === 'GIF' ? spriteFrames[0].path : undefined,
      downloadName: asset.path.split('/').pop(),
      details: [
        { label: '资产类别', value: asset.scope === 'primary' ? '主视觉' : asset.group },
        { label: '路径 / 来源', value: asset.path },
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
    }
  }

  function openAsset(asset: AssetRecord) {
    const item = asPreview(asset)
    if (creative && asset.path && asset.kind !== 'video')
      item.group = results.media.filter((record) => record.kind !== 'video').map(asPreview)
    onPreview(item)
  }
  return (
    <section className="asset-explorer" id="assets" aria-labelledby="asset-explorer-title">
      <div className="asset-explorer__inner">
        <header className="shell-section-heading">
          <h1 id="asset-explorer-title">资产库</h1>
          <p>搜索素材，查看规格或下载原文件。</p>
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
                resetResults()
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
                resetResults()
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
                resetResults()
              }}
            >
              <option value="all">全部状态</option>
              {availableStatuses.map((item) => (
                <option key={item} value={item}>
                  {statusLabel(item)}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="asset-explorer__results">
          <span role="status">{filtered.length} 项匹配</span>
          {availableSections.length > 1 && (
            <div className="asset-sections" role="group" aria-label="按交付形式查看">
              {availableSections.map(({ id, label }) => (
                <button
                  type="button"
                  key={id}
                  aria-pressed={id === active}
                  onClick={() => {
                    setSection(id)
                    setPage(0)
                  }}
                >
                  {label}
                  <span>{results[id].length}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        {active !== 'media' ? (
          <div className="asset-records" data-testid="asset-grid">
            <p>
              {active === 'code'
                ? '这些效果由代码实现，点击查看源码位置。'
                : '暂无独立源文件，点击查看登记用途。'}
            </p>
            {visibleRecords.map((asset) => (
              <button
                className="asset-record"
                key={asset.id}
                type="button"
                data-testid="asset-entry"
                onClick={() => openAsset(asset)}
              >
                {asset.implementation ? (
                  <FileCode2 aria-hidden="true" />
                ) : (
                  <FileQuestion aria-hidden="true" />
                )}
                <span>
                  <strong>{asset.name}</strong>
                  <small>
                    {asset.id} · {asset.group}
                  </small>
                </span>
                <span className="asset-status" data-status={asset.status}>
                  {asset.implementation ? '代码实现' : '缺失'}
                </span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
        ) : visibleRecords.length ? (
          <div className="asset-grid" data-testid="asset-grid">
            {visibleRecords.map((asset) => (
              <button
                type="button"
                key={asset.id}
                className="asset-entry"
                aria-label={
                  asset.generatedName ? asset.generatedName + ' · ' + asset.name : undefined
                }
                data-testid="asset-entry"
                onClick={() => openAsset(asset)}
              >
                <span
                  className="asset-entry__preview"
                  data-light-effect={asset.lightEffect || undefined}
                >
                  {asset.poster ? (
                    <img src={asset.poster} alt="" loading="lazy" />
                  ) : asset.kind === 'video' ? (
                    <span className="asset-entry__video">视频 · {asset.format}</span>
                  ) : (
                    <img
                      src={
                        asset.format === 'GIF' ? spriteFrames[0].path : (asset.path ?? undefined)
                      }
                      alt=""
                      loading="lazy"
                    />
                  )}
                </span>
                <span className="asset-entry__meta">
                  <strong>{asset.generatedName ?? asset.name}</strong>
                  <span>
                    {asset.generatedName ? asset.format : asset.group} ·{' '}
                    <span className="asset-size">{asset.dimensions}</span>
                  </span>
                  {(asset.generatedName || asset.status !== 'Integrated') && (
                    <span className="asset-status" data-status={asset.status}>
                      {asset.generatedName ? '新生成' : statusLabel(asset.status)}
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

        {pageCount > 1 && (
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
        )}
      </div>
    </section>
  )
}
