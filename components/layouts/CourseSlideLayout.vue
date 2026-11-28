<script setup lang="ts">
import SlideFooter from '../ui/SlideFooter.vue'

defineProps<{
  variant:
    | 'text'
    | 'media-text'
    | 'figure-text'
    | 'lab-layout'
    | 'comparison'
    | 'conclusion'
    | 'full-visualization'
}>()
</script>

<template>
  <div class="slidev-layout course-layout" :class="variant">
    <p class="eyebrow">
      LES FONDAMENTAUX DE PYTHON
      <span>/ COMPRENDRE · ÉCRIRE · EXÉCUTER</span>
    </p>

    <header>
      <slot name="title" />
    </header>

    <section class="layout-body">
      <div class="prose">
        <slot />
      </div>

      <div v-if="variant === 'media-text' || variant === 'comparison'" class="media">
        <slot name="media" />
      </div>

      <div
        v-if="variant === 'figure-text' || variant === 'full-visualization'"
        class="figure"
      >
        <slot name="figure" />
      </div>
    </section>

    <SlideFooter />
  </div>
</template>
