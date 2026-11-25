/// <reference lib="webworker" />
import type { PyodideInterface } from 'pyodide'
import type { RunRequest, WorkerReply } from '../types/python'
const ctx = self as unknown as DedicatedWorkerGlobalScope
let python: PyodideInterface | undefined
const saved = new Map<string, ReturnType<PyodideInterface['toPy']>>()
ctx.onmessage = async ({data:r}: MessageEvent<RunRequest>) => {
  const send = (type: WorkerReply['type'], text?: string) => ctx.postMessage({id:r.id,type,text})
  try {
    if (!python) {
      const {loadPyodide} = await import(/* @vite-ignore */ `${r.base}pyodide/pyodide.mjs`)
      python = await loadPyodide({indexURL:`${r.base}pyodide/`})
    }
    const py = python!
    send('ready')
    let outputCount = 0
    const output = (kind:'stdout'|'stderr',text:string)=>{if(outputCount++<500)send(kind,text)}
    py.setStdout({batched: text=>output('stdout',text)})
    py.setStderr({batched: text=>output('stderr',text)})
    let inputIndex = 0
    py.setStdin({stdin:()=> {
      if (!r.buffer) return r.inputs[inputIndex++]
      const state = new Int32Array(r.buffer,0,2)
      Atomics.store(state,0,0)
      send('input')
      Atomics.wait(state,0,0)
      const length = Atomics.load(state,1)
      return new TextDecoder().decode(Uint8Array.from(new Uint8Array(r.buffer,8,length)))
    }})
    let globals = r.persistent ? saved.get(r.namespace) : undefined
    if(!globals){globals=py.toPy({});if(r.persistent)saved.set(r.namespace,globals)}
    try {await py.runPythonAsync(r.code,{globals});send('done')} finally {if (!r.persistent) globals.destroy()}
  } catch (error) {send('error',String(error))}
}
