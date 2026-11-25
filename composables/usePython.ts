import { reactive, readonly } from 'vue'
import type { Output, Status, WorkerReply } from '../types/python'
const state = reactive({status:'idle' as Status, output:[] as Output[], owner:'', inputPrompt:'', interactive:false})
let worker: Worker | undefined
let serial=0
let buffer: SharedArrayBuffer | undefined
let timer: ReturnType<typeof setTimeout> | undefined
let complete: ((value:string|null)=>void) | undefined
let runTimeout=5000
const finish = (value:string|null) => {clearTimeout(timer); complete?.(value); complete=undefined}
function armTimeout() {clearTimeout(timer);timer=setTimeout(()=>stop('Délai dépassé. Réduisez le nombre de tours ou vérifiez la condition de la boucle.'),runTimeout)}
function stop(reason='Exécution arrêtée. Python redémarrera au prochain lancement.') {
  worker?.terminate();worker=undefined;serial++;state.status='stopped';state.output.push({kind:'stderr',text:reason});finish(null)
}
function run(owner:string, code:string, options:{timeout?:number; inputs?:string[]; persistent?:boolean; interactive?:boolean}={}) {
  if (['running','loading','input'].includes(state.status)) return Promise.resolve(null)
  state.owner=owner;state.output=[];state.status=worker?'running':'loading';runTimeout=options.timeout??5000
  const id=++serial
  state.interactive=!!(options.interactive && globalThis.crossOriginIsolated && typeof SharedArrayBuffer!=='undefined')
  buffer=state.interactive?new SharedArrayBuffer(65544):undefined
  worker??=new Worker(new URL('../workers/python.worker.ts',import.meta.url),{type:'module'})
  worker.onmessage=({data:r}:MessageEvent<WorkerReply>)=>{
    if(r.id!==id) return
    if(r.type==='ready'){state.status='running';armTimeout()}
    if(r.type==='stdout'||r.type==='stderr') {
      if(state.output.length<500) state.output.push({kind:r.type,text:r.text??''})
    }
    if(r.type==='input'){clearTimeout(timer);state.status='input';state.inputPrompt=r.text||'Python attend votre réponse.'}
    if(r.type==='done'){state.status='done';finish(state.output.filter(x=>x.kind==='stdout').map(x=>x.text).join('\n'))}
    if(r.type==='error'){state.status='error';state.output.push({kind:'stderr',text:r.text??''});finish(null)}
  }
  worker.onerror=e=>{state.status='error';state.output.push({kind:'stderr',text:e.message});worker?.terminate();worker=undefined;finish(null)}
  // Loading gets a separate generous deadline; execution time starts at ready.
  timer=setTimeout(()=>stop('Python n’a pas pu démarrer en 60 secondes. Vérifiez les fichiers locaux du moteur.'),60000)
  const result=new Promise<string|null>(resolve=>{complete=resolve})
  worker.postMessage({type:'run',id,namespace:owner,code,inputs:options.inputs??[],persistent:options.persistent??false,buffer,base:new URL(import.meta.env.BASE_URL,location.origin).href})
  return result
}
function input(value:string) {
  if (!buffer || state.status!=='input')return
  const bytes=new TextEncoder().encode(value)
  if(bytes.length>65536) throw new Error('La réponse doit contenir moins de 64 Kio.')
  new Uint8Array(buffer,8).set(bytes)
  const stateBuffer=new Int32Array(buffer,0,2)
  Atomics.store(stateBuffer,1,bytes.length);Atomics.store(stateBuffer,0,1);Atomics.notify(stateBuffer,0)
  state.status='running';armTimeout()
}
export function usePython() {return {state:readonly(state),run,stop,input,clear:()=>{state.output=[]}}}
