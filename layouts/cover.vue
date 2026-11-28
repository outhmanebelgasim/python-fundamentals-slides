<script setup lang="ts">
import InstitutionalLogos from '../components/ui/InstitutionalLogos.vue'
import SlideFooter from '../components/ui/SlideFooter.vue'
</script>

<template>
  <div class="slidev-layout cover-layout">
    <div class="cover-rule" />
    <InstitutionalLogos />
    <main>
      <p class="eyebrow cover-course-label">FORMATION PYTHON · POUR DÉBUTANTS</p>
      <slot />
    </main>
    <SlideFooter />
  </div>
</template>
