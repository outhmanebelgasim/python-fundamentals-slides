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
    let pending = ''
    const decoder = new TextDecoder()
    const flush = () => {if(pending){output('stdout',pending);pending=''}}
    py.setStdout({write: bytes=>{
      pending += decoder.decode(bytes,{stream:true})
      const lines=pending.split('\n');pending=lines.pop()??''
      lines.forEach(line=>output('stdout',line))
      if(pending.length>16384)flush()
      return bytes.length
    }})
    py.setStderr({batched: text=>output('stderr',text)})
    let inputIndex = 0
    py.setStdin({stdin:()=> {
      const prompt=pending
      flush()
      if (!r.buffer) return r.inputs[inputIndex++]
      const state = new Int32Array(r.buffer,0,2)
      Atomics.store(state,0,0)
      send('input',prompt)
      Atomics.wait(state,0,0)
      const length = Atomics.load(state,1)
      return new TextDecoder().decode(Uint8Array.from(new Uint8Array(r.buffer,8,length)))
    }})
    let globals = r.persistent ? saved.get(r.namespace) : undefined
    if(!globals){globals=py.toPy({});if(r.persistent)saved.set(r.namespace,globals)}
    try {const result=await py.runPythonAsync(r.code,{globals});if(result instanceof py.ffi.PyProxy)result.destroy();flush();send('done')} finally {flush();if (!r.persistent) globals.destroy()}
  } catch (error) {send('error',String(error))}
}
