<script setup lang="ts">
import ChapterScene from '../components/animations/ChapterScene.vue'
import SlideFooter from '../components/ui/SlideFooter.vue'
</script>
<template><div class="slidev-layout cover-layout"><div class="cover-rule"/><p class="eyebrow">AN INTERACTIVE INTRODUCTION TO PROGRAMMING</p><div class="cover-logo"><img src="/logos/python.svg" alt="Official Python logo" /></div><main><slot /></main><ChapterScene/><SlideFooter/></div></template>
