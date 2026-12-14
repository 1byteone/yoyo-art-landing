import { Download, Maximize2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { applications, icons, nodeVector, stickers } from '../data/expansion-content'
import { expandedAsset } from '../data/expanded-assets'
import type { ExpandedAsset } from '../data/expanded-assets'
import type { PreviewItem } from './ArtworkPreview'
import { AssetImage } from './AssetImage'
import { KeyVisualStage } from './KeyVisualStage'

interface ExpandedVisualsProps {
  view: 'expanded-visuals' | 'mascot' | 'mockups' | 'icon-system'
  onPreview: (item: PreviewItem) => void
  creative?: boolean
}

const viewTitles: Record<ExpandedVisualsProps['view'], string> = {
  'expanded-visuals': '主视觉',
  mascot: '吉祥物',
  mockups: '应用载体',
  'icon-system': '图标系统',
}

const mascotSheet = expandedAsset('media-generation-i10a-')
const iconSheet = expandedAsset('media-generation-i12-')

export function ExpandedVisuals({ view, onPreview, creative }: ExpandedVisualsProps) {
  const imageItem = (
    asset: ExpandedAsset,
    title: string,
    description: string,
    alt: string,
  ): PreviewItem => ({
    title,
    description,
    image: asset.path,
    onPlinth: stickers.some((sticker) => sticker.asset === asset),
    imageAlt: alt,
    details: [{ label: '尺寸 / 格式', value: asset.dimensions + ' / ' + asset.format }],
  })

  function openImage(asset: ExpandedAsset, title: string, description: string, alt: string) {
    const item = imageItem(asset, title, description, alt)
    if (item.onPlinth)
      item.group = stickers.map((sticker) =>
        imageItem(
          sticker.asset,
          sticker.title + '贴纸',
          'YOYO 机器人透明贴纸。',
          sticker.title + '的 YOYO 机器人',
        ),
      )
    if (view === 'mockups')
      item.group = applications.map((app) =>
        imageItem(app.asset, app.title, app.use, app.title + '应用效果'),
      )
    onPreview(item)
  }

  const previewControl = (asset: ExpandedAsset, title: string, description: string, alt: string) =>
    creative && (
      <button
        className="icon-button work-card__action"
        type="button"
        aria-label={'预览' + title}
        onClick={() => openImage(asset, title, description, alt)}
      >
        <Maximize2 aria-hidden="true" />
      </button>
    )

  return (
    <section
      id={view}
      className="expansion-section expansion-section--visuals"
      aria-labelledby="expanded-visuals-title"
    >
      <div className="shell-width expansion-stack">
        <header className="shell-section-heading">
          <h1 id="expanded-visuals-title">{viewTitles[view]}</h1>
        </header>
        {view === 'expanded-visuals' && (
          <KeyVisualStage onPreview={onPreview} creative={creative} />
        )}

        {view === 'mascot' && (
          <div className="expansion-grid expansion-grid--split">
            <figure className="expansion-card">
              <AssetImage asset={mascotSheet} alt="YOYO 白色胶囊机器人角色表，包含多角度造型" />
              <figcaption>
                YOYO 机器人角色表
                {previewControl(
                  mascotSheet,
                  '机器人角色表',
                  'YOYO 角色的多角度造型。',
                  'YOYO 机器人角色表',
                )}
              </figcaption>
            </figure>
            <div className="expansion-collection expansion-stack">
              <div className="expansion-caption-links">
                <h4>{stickers.length} 枚贴纸</h4>
                <span>点击放大</span>
              </div>
              <ul className="expansion-mini-grid" aria-label="吉祥物贴纸">
                {stickers.map(({ asset, title }) => (
                  <li key={asset.id}>
                    <button
                      className="expansion-mini"
                      type="button"
                      aria-label={'放大贴纸：' + title}
                      onClick={() =>
                        openImage(
                          asset,
                          title + '贴纸',
                          'YOYO 机器人透明贴纸。',
                          title + '的 YOYO 机器人',
                        )
                      }
                    >
                      <AssetImage asset={asset} alt={title + '的 YOYO 机器人'} />
                      <span>{title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {view === 'mockups' && (
          <div className="expansion-stack">
            <div className="expansion-grid expansion-grid--four">
              {applications.slice(0, 4).map(({ asset, title, use }) => (
                <ApplicationCard
                  key={asset.id}
                  asset={asset}
                  title={title}
                  use={use}
                  action={previewControl(asset, title, use, title + '应用效果')}
                />
              ))}
            </div>
            <div className="expansion-grid expansion-grid--split">
              {applications.slice(4).map(({ asset, title, use }) => (
                <ApplicationCard
                  key={asset.id}
                  asset={asset}
                  title={title}
                  use={use}
                  action={previewControl(asset, title, use, title + '应用效果')}
                />
              ))}
            </div>
          </div>
        )}

        {view === 'icon-system' && (
          <div className="expansion-grid expansion-grid--split">
            <figure className="expansion-card">
              <AssetImage asset={iconSheet} alt="24 枚模块化界面图标总览" />
              <figcaption>
                图标总览
                {previewControl(iconSheet, '图标总览', '24 枚模块化界面图标。', '模块化图标总览')}
              </figcaption>
            </figure>
            <div className="expansion-collection expansion-stack">
              <div className="expansion-caption-links">
                <h4>{icons.length} 枚透明图标</h4>
                <a className="text-link" href={nodeVector.path} download>
                  下载节点 SVG <Download aria-hidden="true" />
                </a>
              </div>
              <ul className="expansion-mini-grid expansion-mini-grid--icons" aria-label="下载图标">
                {icons.map(({ asset, title }) => (
                  <li key={asset.id}>
                    <a
                      className="expansion-mini"
                      href={asset.path}
                      download
                      aria-label={'下载图标：' + title}
                    >
                      <AssetImage asset={asset} alt={title + '图标'} />
                      <span>{title}</span>
                      {creative && <Download className="work-mini__download" aria-hidden="true" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function ApplicationCard({
  asset,
  title,
  use,
  action,
}: (typeof applications)[number] & { action?: ReactNode }) {
  return (
    <figure className="expansion-card">
      <div className="expansion-image" data-shape="landscape">
        <AssetImage asset={asset} alt={title + '应用效果'} />
      </div>
      <figcaption>
        <h4>{title}</h4>
        <p>{use}</p>
        {action}
      </figcaption>
    </figure>
  )
}
