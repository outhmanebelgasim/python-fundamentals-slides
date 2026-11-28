<script setup lang="ts">
import { useNav } from '@slidev/client'

const { currentPage, total } = useNav()

const logos = [
  '/images/ensm.jpeg',
  '/images/club_ai.jpeg',
  '/images/club_eteams.jpeg',
]
</script>

<template>
  <footer class="slide-footer" aria-label="Pied de page de la présentation">
    <span class="footer-logos" aria-hidden="true">
      <img v-for="logo in logos" :key="logo" :src="logo" alt="" />
    </span>

    <span class="footer-institution" aria-label="Organisateurs de la formation">
      <span>UNIVERSITÉ CADI AYYAD</span>
      <span class="footer-divider" aria-hidden="true">·</span>
      <span>ENS MARRAKECH</span>
      <span class="footer-divider" aria-hidden="true">·</span>
      <span>CLUB IA</span>
      <span class="footer-divider" aria-hidden="true">·</span>
      <span>ETEAMS CLUB</span>
    </span>

    <span class="footer-pagination" aria-label="Numéro de diapositive">
      {{ String(currentPage).padStart(2, '0') }}
      <span class="footer-divider" aria-hidden="true">/</span>
      {{ String(total).padStart(2, '0') }}
    </span>
  </footer>
</template>
