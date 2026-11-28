<script setup lang="ts">
import { computed, ref } from 'vue'
import { useThreeScene } from '../../composables/useThreeScene'

const props = defineProps<{ topic?: string }>()
const host = ref<HTMLElement>()
const { noGL } = useThreeScene(host, computed(() => props.topic ?? 'PYTHON'))
</script>

<template>
  <div class="chapter-scene" aria-hidden="true">
    <div v-if="!noGL" ref="host" class="three-host live-only" />
    <svg v-if="noGL" class="chapter-fallback" viewBox="0 0 400 300">
      <rect x="95" y="70" width="145" height="145" rx="8" fill="#3776ab" />
      <circle
        cx="245"
        cy="125"
        r="75"
        fill="none"
        stroke="#ffd343"
        stroke-width="9"
      />
    </svg>
  </div>
</template>
