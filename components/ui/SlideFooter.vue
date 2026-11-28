<script setup lang="ts">
import { useNav } from '@slidev/client'

const { currentPage, total } = useNav()
</script>

<template>
  <footer class="slide-footer" aria-label="Pied de page de la présentation">
    <span class="footer-signature">
      <span class="footer-logos" aria-hidden="true">
        <img src="/images/ensm.jpeg" alt="" />
        <img src="/images/club_ai.jpeg" alt="" />
      </span>
      <span class="footer-institution">
        UNIVERSITÉ CADI AYYAD
        <span class="footer-divider">·</span>
        ENS MARRAKECH
        <span class="footer-divider">·</span>
        CLUB IA
      </span>
    </span>
    <span class="footer-pagination" aria-label="Numéro de diapositive">
      {{ String(currentPage).padStart(2, '0') }}
      <span class="footer-divider">/</span>
      {{ String(total).padStart(2, '0') }}
    </span>
  </footer>
</template>
