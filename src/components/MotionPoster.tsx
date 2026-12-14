import { Pause, Play } from 'lucide-react'
import { useRef, useState } from 'react'
import { motionPosterVideos } from '../data/expansion-content'
import { useReducedMotion } from './useReducedMotion'
import { useVideoPlayback } from './useVideoPlayback'

export function MotionPoster() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeAsset = motionPosterVideos[activeIndex]
  const reducedMotion = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  const playback = useVideoPlayback(videoRef, activeAsset.asset.path, reducedMotion)
  const { playing } = playback

  return (
    <section
      className="motion-poster"
      id="motion-poster"
      aria-labelledby="motion-poster-title"
      onPointerLeave={playback.pause}
    >
      <div className="motion-poster__inner">
        <div className="motion-poster__copy">
          <span className="eyebrow">EXPERIMENT 04 / MOTION POSTER</span>
          <h2 id="motion-poster-title">
            让画面呼吸，
            <br />
            <em>而不是不停旋转。</em>
          </h2>
          <p>以轻微的尺度与位移表现空间层次。动画可播放、暂停，也可切换为静态海报预览。</p>
          <button
            className="brand-button brand-button--dark"
            type="button"
            aria-label={
              reducedMotion ? '系统设置已减少动态效果' : playing ? '暂停海报动画' : '播放海报动画'
            }
            aria-pressed={playing}
            disabled={reducedMotion}
            onClick={playback.toggle}
          >
            {playing ? (
              <Pause size={16} aria-hidden="true" />
            ) : (
              <Play size={16} aria-hidden="true" />
            )}
            {reducedMotion ? '动效已关闭' : playing ? '暂停海报' : '播放海报'}
          </button>
          {activeAsset.note && <p>{activeAsset.note}</p>}
          {playback.error && <p role="status">播放失败，请重试。</p>}
        </div>
        <div
          className={playing ? 'poster-stage is-playing' : 'poster-stage'}
          data-testid="poster-stage"
          data-playing={playing}
          data-reveal
        >
          <div className="poster-stage__frame">
            <video
              key={activeAsset.id}
              ref={videoRef}
              {...playback.videoEvents}
              poster={activeAsset.asset.poster}
              muted
              loop
              playsInline
              preload="none"
              aria-label={activeAsset.title}
            />
            <span className="poster-stage__title">{activeAsset.title}</span>
            <span className="poster-stage__mark">
              YOYO
              <br />
              {activeAsset.id}
            </span>
            <span className="poster-stage__line" aria-hidden="true" />
          </div>
          <div className="poster-stage__selector" role="group" aria-label="选择动态海报素材">
            {motionPosterVideos.map((asset, index) => (
              <button
                type="button"
                key={asset.id}
                aria-pressed={activeIndex === index}
                aria-label={'海报 ' + String(index + 1) + '：' + asset.title}
                className={activeIndex === index ? 'is-active' : ''}
                onClick={() => {
                  if (index === activeIndex) return
                  playback.pause()
                  setActiveIndex(index)
                }}
              >
                <img src={asset.asset.poster} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
