<script setup lang="ts">
const logos = [
  {
    src: '/images/ensm.jpeg',
    alt: 'Université Cadi Ayyad · École Normale Supérieure de Marrakech',
    className: 'cover-brand-ens',
  },
  {
    src: '/images/club_ai.jpeg',
    alt: 'Club IA ENS Marrakech',
    className: 'cover-brand-club',
  },
  {
    src: '/images/club_eteams.jpeg',
    alt: 'ETeams ENS Marrakech',
    className: 'cover-brand-eteams',
  },
] as const
</script>

<template>
  <header class="cover-identity" aria-label="Établissement et clubs organisateurs">
    <img
      v-for="logo in logos"
      :key="logo.src"
      class="cover-brand"
      :class="logo.className"
      :src="logo.src"
      :alt="logo.alt"
      decoding="async"
    />
  </header>
</template>
