<script setup lang="ts">
import {defineAsyncComponent} from 'vue'
const ConceptScene=defineAsyncComponent(()=>import('./ConceptScene.vue'))
</script>
<template><div class="chapter-scene"><ConceptScene kind="chapter" /></div></template>
