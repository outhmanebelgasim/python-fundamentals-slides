import {onBeforeUnmount,onMounted,ref,watch,type Ref} from 'vue'
import {useIsSlideActive} from '@slidev/client'
import type * as THREE from 'three'
/** Décor de chapitre sans texte bitmap : les titres restent en HTML. */
export function useThreeScene(host:Ref<HTMLElement|undefined>,topic:Ref<string>){
 const noGL=ref(false),active=useIsSlideActive();let disposed=false,cleanup=()=>{}
 onMounted(async()=>{
  if(new URLSearchParams(location.search).has('print'))return
  const T=await import('three'),{default:gsap}=await import('gsap')
  if(disposed||!host.value)return
  let renderer:THREE.WebGLRenderer
  try{renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})}catch{noGL.value=true;return}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))
  renderer.setClearColor(0x0f172a,0);renderer.outputColorSpace=T.SRGBColorSpace
  host.value.appendChild(renderer.domElement)
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,100)
  camera.position.set(0,1,11);camera.lookAt(0,0,0)
  scene.add(new T.AmbientLight(0xffffff,2))
  const key=new T.DirectionalLight(0xffffff,3);key.position.set(4,6,5);scene.add(key)
  const rim=new T.DirectionalLight(0x3776ab,2);rim.position.set(-4,2,-2);scene.add(rim)
  const group=new T.Group();scene.add(group)
  const blue=new T.MeshStandardMaterial({color:0x3776ab,metalness:.25,roughness:.35}),yellow=new T.MeshStandardMaterial({color:0xffd343,metalness:.15,roughness:.4})
  const geometries:THREE.BufferGeometry[]=[]
  const add=(geometry:THREE.BufferGeometry,material:THREE.Material,x:number,y:number,z:number)=>{geometries.push(geometry);const mesh=new T.Mesh(geometry,material);mesh.position.set(x,y,z);group.add(mesh);return mesh}
  const isCollection=/LIST|COLLECTION/.test(topic.value),isControl=/CONDITION|BOUCLE/.test(topic.value)
  if(isCollection){for(let i=0;i<3;i++)add(new T.BoxGeometry(.9,.9,.9),i===1?yellow:blue,(i-1)*1.35,0,0)}
  else if(isControl){add(new T.TorusGeometry(1.2,.12,16,80),blue,0,0,0);add(new T.SphereGeometry(.25,32,24),yellow,1.2,0,0)}
  else {const cube=add(new T.BoxGeometry(1.6,1.6,1.6),blue,-.6,0,0);cube.rotation.set(.35,.55,.08);const ring=add(new T.TorusGeometry(1.1,.1,16,80),yellow,.9,.25,.1);ring.rotation.set(.4,-.5,.2)}
  let timeline:gsap.core.Timeline|undefined
  const render=()=>{if(active.value)renderer.render(scene,camera)}
  const enter=()=>{
   timeline?.kill();group.rotation.set(0,0,0)
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){render();return}
   timeline=gsap.timeline({onUpdate:render}).fromTo(group.rotation,{y:-.25},{y:.15,duration:1.1,ease:'power2.out'}).fromTo(group.position,{y:-.15},{y:0,duration:1.1,ease:'power2.out'},0)
  }
  const resize=()=>{if(!host.value)return;const {width:w,height:h}=host.value.getBoundingClientRect();if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();render()}
  let frame=0
  const windowResize=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(resize)}
  window.addEventListener('resize',windowResize)
  const observer=new ResizeObserver(resize);observer.observe(host.value);resize();if(active.value)enter()
  const unwatch=watch(active,a=>{if(a){resize();enter()}else timeline?.pause()})
  cleanup=()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',windowResize);unwatch();observer.disconnect();timeline?.kill();geometries.forEach(g=>g.dispose());blue.dispose();yellow.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()}
 })
 onBeforeUnmount(()=>{disposed=true;cleanup()})
 return {noGL}
}
