export type Status = 'idle' | 'loading' | 'running' | 'input' | 'done' | 'error' | 'stopped'

export type Output = {
  kind: 'stdout' | 'stderr'
  text: string
}

export type RunOptions = {
  timeout?: number
  inputs?: string[]
  persistent?: boolean
  interactive?: boolean
}

export type RunRequest = {
  type: 'run'
  id: number
  namespace: string
  code: string
  inputs: string[]
  persistent: boolean
  buffer?: SharedArrayBuffer
  base: string
}

export type WorkerReply = {
  id: number
  type: 'ready' | 'stdout' | 'stderr' | 'input' | 'done' | 'error'
  text?: string
}
