<script setup lang="ts">
import ChapterScene from '../components/animations/ChapterScene.vue'
import SlideFooter from '../components/ui/SlideFooter.vue'
</script>
<template><div class="slidev-layout cover-layout"><div class="cover-rule"/><p class="eyebrow">UNE INTRODUCTION INTERACTIVE À LA PROGRAMMATION</p><div class="cover-logo"><img src="/logos/python.svg" alt="Logo officiel Python" /></div><main><slot /></main><ChapterScene/><SlideFooter/></div></template>
