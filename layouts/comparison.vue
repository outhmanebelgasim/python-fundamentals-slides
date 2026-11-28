<script setup lang="ts">
import CourseSlideLayout from '../components/layouts/CourseSlideLayout.vue'
</script>

<template>
  <CourseSlideLayout variant="comparison">
    <template #title><slot name="title" /></template>
    <slot />
    <template #media><slot name="media" /></template>
  </CourseSlideLayout>
</template>
