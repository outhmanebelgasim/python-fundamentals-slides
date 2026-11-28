<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'
import { usePython } from '../../composables/usePython'
import type { Status } from '../../types/python'
import PythonConsole from './PythonConsole.vue'
import PythonEditor from './PythonEditor.vue'
import PythonInputDialog from './PythonInputDialog.vue'

const props = withDefaults(
  defineProps<{
    title?: string
    code: string
    showLineNumbers?: boolean
    allowEditing?: boolean
    showReset?: boolean
    timeout?: number
    editorHeight?: string
    fontSize?: number
    consoleHeight?: string
    expectedOutput?: string
    sampleOutput?: string
    sampleOutputLabel?: string
    inputs?: string
    persistent?: boolean
  }>(),
  {
    title: 'Atelier Python',
    showLineNumbers: true,
    allowEditing: true,
    showReset: true,
    timeout: 5000,
    editorHeight: '100px',
    fontSize: 17,
    consoleHeight: '60px',
    inputs: '',
    persistent: false,
    sampleOutputLabel: 'Exemple de sortie · exécution illustrative',
  },
)

const emit = defineEmits<{ executed: [output: string | null] }>()
const inputSettings = ref<HTMLDetailsElement>()
const source = ref(props.code)
const inputLines = ref(props.inputs)
const interactive = ref(true)
const copied = ref(false)
const copyError = ref(false)
const id = `lab-${Math.random().toString(36).slice(2)}`
const { state, run, stop, input, clear } = usePython()
const isActive = useIsSlideActive()

const owns = computed(() => state.owner === id)
const busy = computed(() => ['running', 'loading', 'input'].includes(state.status))
const output = computed(() => (owns.value ? state.output : []))
const status = computed(() => (owns.value ? state.status : 'idle'))
const labels: Record<Status, string> = {
  idle: 'Prêt',
  loading: 'Chargement',
  running: 'Exécution',
  input: 'Saisie attendue',
  done: 'Terminé',
  error: 'Erreur',
  stopped: 'Arrêté',
}

async function execute(): Promise<void> {
  const result = await run(id, source.value, {
    timeout: props.timeout,
    inputs: inputLines.value.split('\n'),
    persistent: props.persistent,
    interactive: interactive.value,
  })
  emit('executed', result)
}

function reset(): void {
  if (owns.value && busy.value) stop()
  source.value = props.code
  if (owns.value) clear()
}

let copiedTimer: ReturnType<typeof setTimeout> | undefined

async function copyCode(): Promise<void> {
  try {
    await navigator.clipboard.writeText(source.value)
    copied.value = true
    copyError.value = false
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => (copied.value = false), 1800)
  } catch {
    copyError.value = true
  }
}

watch(isActive, (active) => {
  if (!active && owns.value && busy.value) {
    stop('Exécution arrêtée en quittant la diapositive.')
  }
})

onBeforeUnmount(() => {
  clearTimeout(copiedTimer)
  if (owns.value && busy.value) stop()
})
</script>

<template>
  <section class="playground live-only" :data-state="status" @keydown.stop @keyup.stop>
    <header class="lab-header">
      <div class="file-tab"><i class="i-lucide-file-code-2" /><span>main.py</span></div>
      <span class="lab-title">{{ title }}</span>
      <span class="status" role="status" :data-status="status">
        <span class="status-dot" />{{ labels[status] }}
      </span>
    </header>

    <PythonEditor
      v-model="source"
      :editable="allowEditing"
      :show-line-numbers="showLineNumbers"
      :height="editorHeight"
      :font-size="fontSize"
      @run="execute"
    />

    <div class="toolbar">
      <button class="primary" :disabled="busy" @click="execute">
        <i class="i-lucide-play" />Exécuter
      </button>
      <button :disabled="!owns || !busy" @click="stop()">
        <i class="i-lucide-square" />Arrêter
      </button>
      <button v-if="showReset" @click="reset">Réinitialiser</button>
      <button :disabled="!owns" @click="clear()">Effacer</button>
      <button :aria-label="copied ? 'Code copié' : 'Copier le code'" @click="copyCode">
        {{ copied ? 'Copié' : 'Copier' }}
      </button>
      <small>Ctrl / ⌘ + Entrée</small>
    </div>

    <details v-if="code.includes('input(')" ref="inputSettings" class="input-settings">
      <summary>Entrées du programme</summary>
      <label><input v-model="interactive" type="checkbox" /> Saisie interactive</label>
      <label>
        Réponses prédéfinies
        <textarea
          v-model="inputLines"
          aria-label="Réponses prédéfinies"
          placeholder="Une réponse par ligne"
        />
      </label>
      <small>Sans isolation du navigateur, Python lit ces réponses prédéfinies.</small>
      <button type="button" @click="inputSettings!.open = false">Appliquer les entrées</button>
    </details>

    <PythonConsole :output="output" :height="consoleHeight" :status="status" />
    <PythonInputDialog
      v-if="owns && state.status === 'input'"
      :prompt="state.inputPrompt"
      @submit="input"
      @cancel="stop()"
    />

    <p v-if="copyError" class="feedback">
      Copie indisponible : sélectionnez le code et utilisez Ctrl / ⌘ + C.
    </p>
    <p v-if="owns && state.status === 'done' && expectedOutput" class="feedback">
      {{
        output.filter((line) => line.kind === 'stdout').map((line) => line.text).join('\n').trim() ===
        expectedOutput.trim()
          ? '✓ La sortie correspond à l’objectif.'
          : 'Comparez la sortie avec la consigne, puis réessayez.'
      }}
    </p>
  </section>

  <section class="print-only static-code" :class="{ 'long-code': code.split('\n').length > 6 }">
    <strong>{{ title }} · code source</strong>
    <pre>{{ code }}</pre>
    <strong>{{ sampleOutputLabel }}</strong>
    <pre>{{ sampleOutput || expectedOutput || 'La sortie dépend des valeurs et des réponses saisies.' }}</pre>
  </section>
</template>
