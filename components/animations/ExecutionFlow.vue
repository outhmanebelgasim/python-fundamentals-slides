<script setup lang="ts">
import {defineAsyncComponent} from 'vue'
const ConceptScene=defineAsyncComponent(()=>import('./ConceptScene.vue'))
</script>
<template><ConceptScene kind="execution" /></template>
