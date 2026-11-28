<script setup lang="ts">
import { ref } from 'vue'
import PythonPlayground from './PythonPlayground.vue'

type ChallengeKind = 'variable' | 'debug' | 'condition' | 'predict' | 'function'

const props = defineProps<{
  instruction: string
  code: string
  solution: string
  expected: string
  hints: string[]
  kind?: ChallengeKind
}>()

const hintCount = ref(0)
const revealed = ref(false)
const feedback = ref('')
const prediction = ref('')
const lastOutput = ref('')

function normalizePrediction(value: string): string {
  return value.split(/[,\n]/).map((line) => line.trim()).join('\n')
}

function checkOutput(output: string | null): void {
  lastOutput.value = output ?? ''

  if (output === null) {
    feedback.value = 'Corrigez l’erreur puis réessayez.'
    return
  }

  if (output.trim() === props.expected.trim()) {
    feedback.value = '✓ La sortie correspond à l’objectif.'
    return
  }

  feedback.value = `Pas encore. Sortie attendue : ${props.expected}`
}
</script>

<template>
  <div class="challenge">
    <p class="challenge-instruction">{{ instruction }}</p>

    <label v-if="kind === 'predict'" class="live-only prediction-field">
      Votre prédiction
      <input
        v-model="prediction"
        aria-label="Votre prédiction"
        placeholder="Ex. : 0, 1, 2"
      />
    </label>

    <PythonPlayground
      :code="code"
      :sample-output="expected"
      sample-output-label="Sortie visée · après résolution"
      title="À vous de jouer"
      editor-height="90px"
      console-height="50px"
      @executed="checkOutput"
    />

    <div class="challenge-tools live-only">
      <button
        :disabled="hintCount >= hints.length"
        @click="hintCount += 1; revealed = false"
      >
        Un indice
      </button>
      <button @click="revealed = !revealed">
        {{ revealed ? 'Masquer la solution' : 'Voir la solution' }}
      </button>
      <span role="status" aria-live="polite">{{ feedback }}</span>
    </div>

    <aside v-if="hintCount && !revealed" class="hint-panel live-only">
      <p v-for="hint in hints.slice(0, hintCount)" :key="hint" class="hint">
        {{ hint }}
      </p>
      <button aria-label="Fermer les indices" @click="hintCount = 0">Fermer</button>
    </aside>

    <pre v-if="revealed" class="solution live-only">{{ solution }}</pre>

    <p
      v-if="kind === 'predict' && feedback && prediction"
      class="prediction-feedback live-only"
      aria-live="polite"
    >
      {{
        normalizePrediction(prediction) === lastOutput.trim()
          ? 'Votre prédiction était correcte.'
          : 'Comparez votre prédiction avec la sortie réelle.'
      }}
    </p>
  </div>
</template>
