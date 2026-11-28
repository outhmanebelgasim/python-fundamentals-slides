<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'

defineProps<{ prompt: string }>()

const emit = defineEmits<{
  submit: [value: string]
  cancel: []
}>()

const value = ref('')
const field = ref<HTMLInputElement>()

function submit(): void {
  emit('submit', value.value)
  value.value = ''
}

onMounted(() => nextTick(() => field.value?.focus()))
</script>

<template>
  <form class="input-dialog" @submit.prevent="submit" @keydown.stop>
    <label>
      <span>ENTRÉE ATTENDUE</span>
      {{ prompt }}
      <input
        ref="field"
        v-model="value"
        aria-label="Réponse pour Python"
        placeholder="Votre réponse…"
      />
    </label>
    <button type="submit" class="primary">Valider</button>
    <button type="button" @click="emit('cancel')">Annuler</button>
  </form>
</template>
