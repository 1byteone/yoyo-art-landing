import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

export function useVideoPlayback(
  ref: RefObject<HTMLVideoElement | null>,
  source: string,
  reducedMotion: boolean,
) {
  const [playback, setPlayback] = useState<{
    source: string
    status: 'playing' | 'paused' | 'error'
  }>()
  const setStatus = (status: NonNullable<typeof playback>['status']) =>
    setPlayback({ source, status })

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause()
    })
    observer.observe(video)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [ref, source])

  useEffect(() => {
    if (reducedMotion) ref.current?.pause()
  }, [reducedMotion, ref])

  const pause = () => {
    ref.current?.pause()
  }

  const play = () => {
    const video = ref.current
    if (!video?.paused) return
    setStatus('paused')
    if (!video.hasAttribute('src')) video.src = source
    else if (video.error) video.load()
    void video.play().catch((failure: DOMException) => {
      if (video === ref.current && failure.name !== 'AbortError') setStatus('error')
    })
  }

  return {
    playing: playback?.source === source && playback.status === 'playing',
    error: playback?.source === source && playback.status === 'error',
    pause,
    play,
    toggle: () => (ref.current?.paused ? play() : pause()),
    videoEvents: {
      onPlay: () => setStatus('playing'),
      onPause: () => setStatus('paused'),
      onError: () => setStatus('error'),
    },
  }
}
