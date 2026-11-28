import { reactive, readonly } from 'vue'
import type { Output, RunOptions, Status, WorkerReply } from '../types/python'

const MAX_OUTPUT_LINES = 500
const MAX_INPUT_BYTES = 65_536
const PYODIDE_START_TIMEOUT = 60_000
const DEFAULT_RUN_TIMEOUT = 5_000

const state = reactive({
  status: 'idle' as Status,
  output: [] as Output[],
  owner: '',
  inputPrompt: '',
  interactive: false,
})

let worker: Worker | undefined
let serial = 0
let buffer: SharedArrayBuffer | undefined
let timer: ReturnType<typeof setTimeout> | undefined
let complete: ((value: string | null) => void) | undefined
let runTimeout = DEFAULT_RUN_TIMEOUT

function finish(value: string | null): void {
  clearTimeout(timer)
  complete?.(value)
  complete = undefined
}

function armTimeout(): void {
  clearTimeout(timer)
  timer = setTimeout(
    () =>
      stop('Délai dépassé. Réduisez le nombre de tours ou vérifiez la condition de la boucle.'),
    runTimeout,
  )
}

function stop(reason = 'Exécution arrêtée. Python redémarrera au prochain lancement.'): void {
  worker?.terminate()
  worker = undefined
  serial += 1
  state.status = 'stopped'
  state.output.push({ kind: 'stderr', text: reason })
  finish(null)
}

function run(owner: string, code: string, options: RunOptions = {}): Promise<string | null> {
  if (['running', 'loading', 'input'].includes(state.status)) return Promise.resolve(null)

  state.owner = owner
  state.output = []
  state.status = worker ? 'running' : 'loading'
  runTimeout = options.timeout ?? DEFAULT_RUN_TIMEOUT

  const id = ++serial
  state.interactive = Boolean(
    options.interactive &&
      globalThis.crossOriginIsolated &&
      typeof SharedArrayBuffer !== 'undefined',
  )
  buffer = state.interactive ? new SharedArrayBuffer(65_544) : undefined
  worker ??= new Worker(new URL('../workers/python.worker.ts', import.meta.url), {
    type: 'module',
  })

  worker.onmessage = ({ data: reply }: MessageEvent<WorkerReply>) => {
    if (reply.id !== id) return

    if (reply.type === 'ready') {
      state.status = 'running'
      armTimeout()
    }

    if (reply.type === 'stdout' || reply.type === 'stderr') {
      if (state.output.length < MAX_OUTPUT_LINES) {
        state.output.push({ kind: reply.type, text: reply.text ?? '' })
      }
    }

    if (reply.type === 'input') {
      clearTimeout(timer)
      state.status = 'input'
      state.inputPrompt = reply.text || 'Python attend votre réponse.'
    }

    if (reply.type === 'done') {
      state.status = 'done'
      const stdout = state.output
        .filter((line) => line.kind === 'stdout')
        .map((line) => line.text)
        .join('\n')
      finish(stdout)
    }

    if (reply.type === 'error') {
      state.status = 'error'
      state.output.push({ kind: 'stderr', text: reply.text ?? '' })
      finish(null)
    }
  }

  worker.onerror = (error) => {
    state.status = 'error'
    state.output.push({ kind: 'stderr', text: error.message })
    worker?.terminate()
    worker = undefined
    finish(null)
  }

  // Le démarrage a son propre délai ; le délai du programme commence au message ready.
  timer = setTimeout(
    () =>
      stop('Python n’a pas pu démarrer en 60 secondes. Vérifiez les fichiers locaux du moteur.'),
    PYODIDE_START_TIMEOUT,
  )

  const result = new Promise<string | null>((resolve) => {
    complete = resolve
  })

  worker.postMessage({
    type: 'run',
    id,
    namespace: owner,
    code,
    inputs: options.inputs ?? [],
    persistent: options.persistent ?? false,
    buffer,
    base: new URL(import.meta.env.BASE_URL, location.origin).href,
  })

  return result
}

function input(value: string): void {
  if (!buffer || state.status !== 'input') return

  const bytes = new TextEncoder().encode(value)
  if (bytes.length > MAX_INPUT_BYTES) {
    throw new Error('La réponse doit contenir moins de 64 Kio.')
  }

  new Uint8Array(buffer, 8).set(bytes)
  const sharedState = new Int32Array(buffer, 0, 2)
  Atomics.store(sharedState, 1, bytes.length)
  Atomics.store(sharedState, 0, 1)
  Atomics.notify(sharedState, 0)

  state.status = 'running'
  armTimeout()
}

function clear(): void {
  state.output = []
}

export function usePython() {
  return {
    state: readonly(state),
    run,
    stop,
    input,
    clear,
  }
}
