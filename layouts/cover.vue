<script setup lang="ts">
import SlideFooter from '../components/ui/SlideFooter.vue'
</script>

<template>
  <div class="slidev-layout cover-layout">
    <div class="cover-rule" />
    <header class="cover-identity" aria-label="Établissement et club organisateurs">
      <img
        class="cover-brand cover-brand-ens"
        src="/images/ensm.jpeg"
        alt="Université Cadi Ayyad · École Normale Supérieure de Marrakech"
      />
      <img
        class="cover-brand cover-brand-club"
        src="/images/club_ai.jpeg"
        alt="Club IA ENS Marrakech"
      />
    </header>
    <main>
      <p class="eyebrow cover-course-label">FORMATION PYTHON · POUR DÉBUTANTS</p>
      <slot />
    </main>
    <SlideFooter />
  </div>
</template>
