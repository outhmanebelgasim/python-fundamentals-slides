import { onBeforeUnmount, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

export function useAnimation() {
  const isActive = useIsSlideActive()
  const timelines = new Set<gsap.core.Timeline>()

  watch(isActive, (active) => {
    timelines.forEach((timeline) => {
      if (active) timeline.resume()
      else timeline.pause()
    })
  })

  onBeforeUnmount(() => {
    timelines.forEach((timeline) => timeline.kill())
    timelines.clear()
  })

  function track(timeline: gsap.core.Timeline): gsap.core.Timeline {
    timelines.add(timeline)
    return timeline
  }

  function reduced(): boolean {
    return matchMedia('(prefers-reduced-motion: reduce)').matches
  }

  return { isActive, track, reduced }
}
