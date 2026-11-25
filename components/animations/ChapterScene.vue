<script setup lang="ts">
import {defineAsyncComponent} from 'vue'
defineProps<{topic?:string}>()
const ConceptScene=defineAsyncComponent(()=>import('./ConceptScene.vue'))
</script>
<template><div class="chapter-scene"><ConceptScene kind="chapter" :topic="topic" /></div></template>
