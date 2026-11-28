<script setup lang="ts">
import CourseSlideLayout from '../components/layouts/CourseSlideLayout.vue'
</script>

<template>
  <CourseSlideLayout variant="figure-text">
    <template #title><slot name="title" /></template>
    <slot />
    <template #figure><slot name="figure" /></template>
  </CourseSlideLayout>
</template>
