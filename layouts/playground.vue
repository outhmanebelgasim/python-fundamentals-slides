<script setup lang="ts">
import SlideFooter from '../components/ui/SlideFooter.vue'
</script>
<template><div class="slidev-layout course-layout playground"><p class="eyebrow">THE PYTHON WORKSHOP <span>/ THINK · WRITE · RUN</span></p><header><slot name="title" /></header><section class="layout-body"><div class="prose"><slot /></div></section><SlideFooter/></div></template>
