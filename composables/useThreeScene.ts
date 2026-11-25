import {ref,onMounted,onBeforeUnmount,watch,type Ref} from 'vue'
import {useSlideContext} from '@slidev/client'
import type * as THREE from 'three'
export function useThreeScene(host:Ref<HTMLElement|undefined>,labels:Ref<string[]>,selected:Ref<number>){
 const noGL=ref(false),{isActive}=useSlideContext();let cleanup=()=>{};let update=()=>{};let disposed=false
 onMounted(async()=>{
  if(new URLSearchParams(location.search).has('print'))return
  const T=await import('three');const {default:gsap}=await import('gsap')
  if(disposed||!host.value)return
  let renderer:THREE.WebGLRenderer
  try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{noGL.value=true;return}
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));host.value.appendChild(renderer.domElement)
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.1,100);camera.position.set(0,3,10);camera.lookAt(0,0,0)
  scene.add(new T.AmbientLight(0xffffff,2));const light=new T.DirectionalLight(0xffffff,4);light.position.set(2,5,4);scene.add(light)
  const group=new T.Group();scene.add(group)
  let timeline:gsap.core.Timeline|undefined
  const render=()=>{if(isActive.value)renderer.render(scene,camera)}
  const free=()=>{while(group.children.length){const obj=group.children[0] as THREE.Mesh;group.remove(obj);obj.geometry?.dispose();if(obj.material){for(const m of Array.isArray(obj.material)?obj.material:[obj.material]){(m as THREE.MeshStandardMaterial).map?.dispose();m.dispose()}}}}
  update=()=>{
   timeline?.kill();free()
   labels.value.forEach((label,i)=>{
    const canvas=document.createElement('canvas');canvas.width=512;canvas.height=256;const ctx=canvas.getContext('2d')!;ctx.fillStyle=i===selected.value?'#FFD343':'#3776AB';ctx.fillRect(0,0,512,256);ctx.fillStyle=i===selected.value?'#0f172a':'white';ctx.font='bold 40px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,256,128,480)
    const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace
    const mesh=new T.Mesh(new T.BoxGeometry(2.15,1.15,.42),new T.MeshStandardMaterial({map:texture,roughness:.38}));mesh.position.set((i-(labels.value.length-1)/2)*2.5,0,0);mesh.rotation.set(-.08,.12,0);group.add(mesh)
   })
   const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
   timeline=gsap.timeline({onUpdate:render});if(motion)timeline.from(group.position,{y:-.6,duration:.6,ease:'power2.out'});render()
  }
  const resize=()=>{if(!host.value)return;const w=host.value.clientWidth,h=host.value.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();render()}
  const observer=new ResizeObserver(resize);observer.observe(host.value);update();resize()
  const unwatch=watch(isActive,active=>{if(active){timeline?.resume();resize()}else timeline?.pause()})
  cleanup=()=>{unwatch();observer.disconnect();timeline?.kill();free();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()}
 })
 watch([labels,selected],()=>update(),{deep:true});onBeforeUnmount(()=>{disposed=true;cleanup()})
 return {noGL}
}
