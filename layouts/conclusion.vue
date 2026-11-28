<script setup lang="ts">
import CourseSlideLayout from '../components/layouts/CourseSlideLayout.vue'
</script>

<template>
  <CourseSlideLayout variant="conclusion">
    <template #title><slot name="title" /></template>
    <slot />
  </CourseSlideLayout>
</template>
