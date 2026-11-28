<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import type { Output, Status } from '../../types/python'
import { explainError } from '../../utils/errors'

const props = defineProps<{
  output: readonly Output[]
  height: string
  status: Status
}>()

const host = ref<HTMLElement>()
const emptyMessage = {
  idle: 'Exécutez le code pour afficher le résultat.',
  loading: 'Initialisation de Python…',
  running: 'Programme en cours…',
  input: 'Python attend une réponse…',
  done: 'Le programme n’a produit aucun texte.',
  error: 'Une erreur est survenue pendant l’exécution.',
  stopped: 'Exécution arrêtée.',
} satisfies Record<Status, string>

watch(
  () => [props.output.length, props.status],
  () =>
    nextTick(() => {
      if (host.value) host.value.scrollTop = host.value.scrollHeight
    }),
)
</script>

<template>
  <div class="terminal-header">
    <span class="terminal-title"><i class="i-lucide-terminal" /> TERMINAL</span>
    <span class="terminal-context">Python · Pyodide</span>
  </div>

  <div
    ref="host"
    class="console"
    :data-status="status"
    :style="{ height }"
    role="log"
    aria-live="polite"
    aria-label="Sortie du programme Python"
  >
    <p v-if="!output.length" class="terminal-empty">
      {{ emptyMessage[status] }}
      <span v-if="status === 'running'" class="terminal-cursor" aria-hidden="true" />
    </p>

    <div v-for="(line, index) in output" :key="index" class="terminal-entry">
      <pre :class="line.kind">{{ line.text }}</pre>
      <p
        v-if="line.kind === 'stderr' && /Error:/.test(line.text)"
        class="error-help"
      >
        {{ explainError(line.text) }}
      </p>
    </div>

    <span v-if="status === 'running' && output.length" class="terminal-cursor" aria-hidden="true" />
  </div>
</template>
