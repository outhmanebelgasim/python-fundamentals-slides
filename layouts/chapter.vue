<script setup lang="ts">
import AnimatedTitle from '../components/animations/AnimatedTitle.vue'
import ChapterScene from '../components/animations/ChapterScene.vue'
import SlideFooter from '../components/ui/SlideFooter.vue'
withDefaults(defineProps<{chapter?:string;title?:string;subtitle?:string}>(),{chapter:'01',title:'PYTHON',subtitle:''})
</script>
<template><div class="slidev-layout chapter-layout"><p class="eyebrow">CHAPTER {{chapter}} <span> / PYTHON FOUNDATIONS</span></p><AnimatedTitle :title="title" :subtitle="subtitle"/><div class="chapter-number">{{chapter}}</div><ChapterScene/><slot/><SlideFooter/></div></template>
