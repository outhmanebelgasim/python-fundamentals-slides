import {ref,onMounted,onBeforeUnmount,watch,type Ref} from 'vue'
import {useIsSlideActive} from '@slidev/client'
import type * as THREE from 'three'
export function useThreeScene(host:Ref<HTMLElement|undefined>,labels:Ref<string[]>,selected:Ref<number>,kind:Ref<string>){
 const noGL=ref(false),isActive=useIsSlideActive();let cleanup=()=>{};let update=()=>{};let disposed=false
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
   const positions=labels.value.map((_,i)=>{
    if(kind.value==='condition') return i===0?[-3,0,0]:i===1?[0,0,0]:i===2?[3,1,0]:[3,-1,0]
    if(kind.value==='loop') return [[-2,0,0],[0,1,0],[2,0,0]][i]
    return [(i-(labels.value.length-1)/2)*2.5,0,0]
   })
   labels.value.forEach((label,i)=>{
    const canvas=document.createElement('canvas');canvas.width=512;canvas.height=256;const ctx=canvas.getContext('2d')!;ctx.fillStyle=i===selected.value?'#FFD343':kind.value==='types'?['#3776AB','#7257a8','#237861','#a36a16'][i]:'#3776AB';ctx.fillRect(0,0,512,256);ctx.fillStyle=i===selected.value?'#0f172a':'white';ctx.font='bold 40px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,256,128,480)
    const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace
    const geometry=kind.value==='types'?[()=>new T.BoxGeometry(1.7,1.1,.6),()=>new T.SphereGeometry(.85,24,16),()=>new T.CylinderGeometry(.8,.8,1.1,32),()=>new T.OctahedronGeometry(.85)][i]():new T.BoxGeometry(2.15,1.15,.42)
    const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({map:texture,roughness:.38}));mesh.position.set(...positions[i] as [number,number,number]);mesh.rotation.set(-.08,.12,0);group.add(mesh)
   })
   // Paths show relationships; a small packet travels only on a deliberate step.
   const line=(points:THREE.Vector3[],color:number)=>{
    const curve=new T.CatmullRomCurve3(points)
    const mesh=new T.Mesh(new T.TubeGeometry(curve,32,.025,6,false),new T.MeshStandardMaterial({color}));group.add(mesh)
   }
   if(kind.value!=='condition') positions.slice(1).forEach((p,i)=>line([new T.Vector3(...positions[i] as [number,number,number]),new T.Vector3(...p as [number,number,number])],0x94a3b8))
   if(kind.value==='condition'){
    line([new T.Vector3(-3,0,0),new T.Vector3(0,0,0)],0x94a3b8)
    line([new T.Vector3(0,0,0),new T.Vector3(3,1,0)],selected.value===2?0xd2a700:0x94a3b8)
    line([new T.Vector3(0,0,0),new T.Vector3(3,-1,0)],selected.value===3?0xd2a700:0x94a3b8)
   }
   if(kind.value==='loop')line([new T.Vector3(2,0,0),new T.Vector3(0,-1.5,0),new T.Vector3(-2,0,0)],0x3776ab)
   const packet=new T.Mesh(new T.SphereGeometry(.12,12,8),new T.MeshStandardMaterial({color:0xffd343,emissive:0x775000}));group.add(packet)
   const from=positions[Math.max(0,selected.value-1)]??positions[0],to=positions[selected.value]??positions[0];packet.position.set(...from as [number,number,number])
   const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
   timeline=gsap.timeline({onUpdate:render});if(motion){timeline.from(group.position,{y:-.3,duration:.45,ease:'power2.out'});timeline.to(packet.position,{x:to[0],y:to[1],z:to[2],duration:.7,ease:'power2.inOut'},0);timeline.fromTo(camera.position,{z:10.5},{z:10,duration:1},0)};if(!isActive.value)timeline.pause();render()
  }
  const resize=()=>{if(!host.value)return;const w=host.value.clientWidth,h=host.value.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.fov=2*Math.atan(2.1/10)*180/Math.PI;camera.updateProjectionMatrix();render()}
  const observer=new ResizeObserver(resize);observer.observe(host.value);update();resize()
  const unwatch=watch(isActive,active=>{if(active){timeline?.resume();resize()}else timeline?.pause()})
  cleanup=()=>{unwatch();observer.disconnect();timeline?.kill();free();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()}
 })
 watch([labels,selected],()=>update(),{deep:true});onBeforeUnmount(()=>{disposed=true;cleanup()})
 return {noGL}
}
