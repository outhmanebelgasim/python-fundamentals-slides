/// <reference lib="webworker" />

import type { PyodideInterface } from 'pyodide'
import type { RunRequest, WorkerReply } from '../types/python'

const ctx = self as unknown as DedicatedWorkerGlobalScope
let python: PyodideInterface | undefined
const saved = new Map<string, ReturnType<PyodideInterface['toPy']>>()

ctx.onmessage = async ({ data: request }: MessageEvent<RunRequest>) => {
  const send = (type: WorkerReply['type'], text?: string) =>
    ctx.postMessage({ id: request.id, type, text })

  try {
    if (!python) {
      const { loadPyodide } = await import(
        /* @vite-ignore */ `${request.base}pyodide/pyodide.mjs`
      )
      python = await loadPyodide({ indexURL: `${request.base}pyodide/` })
    }

    const py = python!
    send('ready')
    let outputCount = 0
    const output = (kind: 'stdout' | 'stderr', text: string) => {
      if (outputCount++ < 500) send(kind, text)
    }

    let pending = ''
    const decoder = new TextDecoder()
    const flush = () => {
      if (!pending) return
      output('stdout', pending)
      pending = ''
    }

    py.setStdout({
      write: (bytes) => {
        pending += decoder.decode(bytes, { stream: true })
        const lines = pending.split('\n')
        pending = lines.pop() ?? ''
        lines.forEach((line) => output('stdout', line))
        if (pending.length > 16_384) flush()
        return bytes.length
      },
    })
    py.setStderr({ batched: (text) => output('stderr', text) })

    let inputIndex = 0
    py.setStdin({
      stdin: () => {
        const prompt = pending
        flush()
        if (!request.buffer) return request.inputs[inputIndex++]

        const sharedState = new Int32Array(request.buffer, 0, 2)
        Atomics.store(sharedState, 0, 0)
        send('input', prompt)
        Atomics.wait(sharedState, 0, 0)

        const length = Atomics.load(sharedState, 1)
        const bytes = new Uint8Array(request.buffer, 8, length)
        return new TextDecoder().decode(Uint8Array.from(bytes))
      },
    })

    let globals = request.persistent ? saved.get(request.namespace) : undefined
    if (!globals) {
      globals = py.toPy({})
      if (request.persistent) saved.set(request.namespace, globals)
    }

    try {
      const result = await py.runPythonAsync(request.code, { globals })
      if (result instanceof py.ffi.PyProxy) result.destroy()
      flush()
      send('done')
    } finally {
      flush()
      if (!request.persistent) globals.destroy()
    }
  } catch (error) {
    send('error', String(error))
  }
}
