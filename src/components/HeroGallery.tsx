import { ArrowRight } from 'lucide-react'
import { expandedAsset } from '../data/expanded-assets'
import { AssetImage } from './AssetImage'

const workshop = expandedAsset('media-generation-01-modular-build-workshop-')

export function HeroGallery({ creative }: { creative: boolean }) {
  return (
    <section className="home-view" id="top" aria-labelledby="hero-title">
      <div className="shell-width">
        <div className="home-view__hero">
          <div className="home-view__copy">
            <h1 id="hero-title">
              用模块搭建
              <br />
              <span>视觉世界。</span>
            </h1>
            <p>YOYO 是一套用于网页、界面与动效的等距插画系统。</p>
            <a className="home-view__primary" href="#expanded-visuals">
              浏览作品 <ArrowRight aria-hidden="true" />
            </a>
          </div>
          <div className="home-view__artwork">
            <AssetImage
              asset={workshop}
              alt="YOYO 模块化建造工坊，紫色起重机将柠檬绿方块吊装到等距平台上"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
        <nav
          className="home-view__links"
          data-mode={creative ? 'creative' : undefined}
          aria-label="探索 YOYO"
        >
          <a href="#experiments">
            <strong>试试交互</strong>
            <span>搭建场景、切换昼夜和编辑图层</span>
            <ArrowRight aria-hidden="true" />
          </a>
          <a href="#assets">
            <strong>查找素材</strong>
            <span>搜索并下载插画、贴纸、图标或视频</span>
            <ArrowRight aria-hidden="true" />
          </a>
        </nav>
      </div>
    </section>
  )
}
