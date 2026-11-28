<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'
import gsap from 'gsap'
import { useAnimation } from '../../composables/useAnimation'

defineProps<{ title: string; subtitle?: string }>()

const root = ref<HTMLElement>()
const { isActive, track, reduced } = useAnimation()

function enter(): void {
  if (!root.value || reduced()) return

  track(
    gsap.timeline().fromTo(
      root.value.children,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.75, stagger: 0.13, ease: 'power3.out' },
    ),
  )
}

onMounted(() => {
  if (isActive.value) nextTick(enter)
})

watch(isActive, (active) => {
  if (active) nextTick(enter)
})
</script>

<template>
  <div ref="root" class="animated-title">
    <h1>{{ title }}</h1>
    <p v-if="subtitle">{{ subtitle }}</p>
  </div>
</template>
