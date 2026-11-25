import {watch,onBeforeUnmount} from 'vue'
import {useIsSlideActive} from '@slidev/client'
export function useAnimation(){
  const isActive=useIsSlideActive();const timelines=new Set<gsap.core.Timeline>()
  watch(isActive,active=>timelines.forEach(t=>active?t.resume():t.pause()))
  onBeforeUnmount(()=>timelines.forEach(t=>t.kill()))
  return {isActive,track:(t:gsap.core.Timeline)=>{timelines.add(t);return t},reduced:()=>matchMedia('(prefers-reduced-motion: reduce)').matches}
}
