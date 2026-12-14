import { Maximize2, Pause, Play } from 'lucide-react'
import { useRef, useState } from 'react'
import type { ExpandedAsset } from '../data/expanded-assets'
import { useReducedMotion } from './useReducedMotion'
import { useVideoPlayback } from './useVideoPlayback'
import type { PreviewItem } from './ArtworkPreview'

interface VideoCardProps {
  id: string
  title: string
  asset: ExpandedAsset
  note?: string
  clickOnly?: boolean
  onPreview?: (item: PreviewItem) => void
}

export function VideoCard({
  id,
  title,
  asset,
  note,
  clickOnly = false,
  onPreview,
}: VideoCardProps) {
  const reducedMotion = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  const playback = useVideoPlayback(videoRef, asset.path, reducedMotion)
  const [usePoster, setUsePoster] = useState(false)
  const shape = id.startsWith('V-08') ? 'portrait' : id === 'V-14' ? 'square' : 'landscape'

  return (
    <figure className="video-card" data-video-id={id}>
      <div
        className="video-card__media"
        data-shape={shape}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') playback.pause()
        }}
      >
        {asset.poster && (
          <img src={asset.poster} alt="" loading="lazy" onLoad={() => setUsePoster(true)} />
        )}
        <video
          ref={videoRef}
          {...playback.videoEvents}
          poster={usePoster ? asset.poster : undefined}
          data-started={usePoster || playback.playing}
          muted
          loop
          playsInline
          preload="none"
          aria-label={title}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse' && !clickOnly && !reducedMotion && !playback.playing)
              playback.play()
          }}
        />
        <button
          className="icon-button video-card__control"
          type="button"
          aria-label={(playback.playing ? '暂停' : '播放') + title}
          aria-pressed={playback.playing}
          onClick={playback.toggle}
        >
          {playback.playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
      </div>
      <figcaption>
        <h4>{title}</h4>
        <p>
          {id} · {asset.dimensions}
        </p>
        {note && <p>{note}</p>}
        {playback.error && <p role="status">播放失败，请重试。</p>}
        {onPreview && (
          <button
            className="icon-button work-card__action"
            type="button"
            aria-label={'预览' + title}
            onClick={() => {
              playback.pause()
              onPreview({
                title,
                label: id,
                description: note ?? '动态作品原始视频。',
                image: asset.path,
                imageAlt: title,
                video: true,
                poster: asset.poster,
                details: [{ label: '尺寸 / 格式', value: asset.dimensions + ' / ' + asset.format }],
              })
            }}
          >
            <Maximize2 aria-hidden="true" />
          </button>
        )}
      </figcaption>
    </figure>
  )
}
