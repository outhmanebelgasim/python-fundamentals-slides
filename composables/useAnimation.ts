import {watch,onBeforeUnmount} from 'vue'
import {useSlideContext} from '@slidev/client'
import gsap from 'gsap'
export function useAnimation(){
  const {isActive}=useSlideContext();const timelines=new Set<gsap.core.Timeline>()
  watch(isActive,active=>timelines.forEach(t=>active?t.resume():t.pause()))
  onBeforeUnmount(()=>timelines.forEach(t=>t.kill()))
  return {isActive,track:(t:gsap.core.Timeline)=>{timelines.add(t);return t},reduced:()=>matchMedia('(prefers-reduced-motion: reduce)').matches}
}
