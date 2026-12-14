import { useState } from 'react'
import { robotEpisodes, videoGroups } from '../data/expansion-content'
import { VideoCard } from './VideoCard'
import type { PreviewItem } from './ArtworkPreview'

export function ExpandedMotion({ onPreview }: { onPreview?: (item: PreviewItem) => void }) {
  const [activeGroup, setActiveGroup] = useState(videoGroups[0].id)
  const visibleGroups =
    activeGroup === 'all' ? videoGroups : videoGroups.filter((group) => group.id === activeGroup)

  return (
    <section
      id="motion-library"
      className="expansion-section expansion-section--motion"
      aria-labelledby="motion-library-title"
    >
      <div className="shell-width expansion-stack">
        <header className="expansion-heading">
          <div className="shell-section-heading">
            <h1 id="motion-library-title">动态素材</h1>
          </div>
          <div className="expansion-segments motion-filters" role="group" aria-label="动态素材分组">
            {[...videoGroups, { id: 'all', title: '全部' }].map(({ id, title }) => (
              <button
                key={id}
                type="button"
                aria-controls="motion-clips"
                aria-pressed={activeGroup === id}
                onClick={() => setActiveGroup(id)}
              >
                {title}
              </button>
            ))}
          </div>
        </header>
        <div className="motion-groups" id="motion-clips">
          {visibleGroups.map((group) => (
            <div className="expansion-stack" key={group.id}>
              <h3 className={activeGroup === 'all' ? undefined : 'sr-only'}>{group.title}</h3>
              <div className="expansion-grid expansion-grid--motion">
                {group.videos.map((video) => (
                  <VideoCard
                    key={video.id}
                    {...video}
                    clickOnly={['V-10', 'V-13'].includes(video.id)}
                    onPreview={onPreview}
                  />
                ))}
              </div>
              {group.id === 'a' && (
                <details className="expansion-episodes">
                  <summary>查看机器人故事分集</summary>
                  <div className="expansion-grid expansion-grid--three">
                    {robotEpisodes.map((video) => (
                      <VideoCard key={video.id} {...video} onPreview={onPreview} />
                    ))}
                  </div>
                </details>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
