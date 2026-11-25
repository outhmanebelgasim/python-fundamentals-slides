<script setup lang="ts">
import SlideFooter from '../components/ui/SlideFooter.vue'
</script>
<template><div class="slidev-layout course-layout full-visualization"><p class="eyebrow">LES FONDAMENTAUX DE PYTHON <span>/ COMPRENDRE · ÉCRIRE · EXÉCUTER</span></p><header><slot name="title" /></header><section class="layout-body"><div class="prose"><slot /></div><div class="figure"><slot name="figure" /></div></section><SlideFooter/></div></template>
