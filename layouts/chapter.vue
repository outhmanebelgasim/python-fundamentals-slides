<script setup lang="ts">
import { computed } from 'vue'
import AnimatedTitle from '../components/animations/AnimatedTitle.vue'
import ChapterScene from '../components/animations/ChapterScene.vue'
import SlideFooter from '../components/ui/SlideFooter.vue'

const props = withDefaults(
  defineProps<{
    chapter?: string
    title?: string
    subtitle?: string
    frontmatter?: { title?: string }
  }>(),
  {
    chapter: '01',
    title: 'PYTHON',
    subtitle: '',
  },
)

const chapterTitle = computed(() => props.frontmatter?.title ?? props.title)
</script>

<template>
  <div class="slidev-layout chapter-layout">
    <p class="eyebrow">
      CHAPITRE {{ chapter }}
      <span>/ LES FONDAMENTAUX</span>
    </p>
    <AnimatedTitle :title="chapterTitle" :subtitle="subtitle" />
    <div class="chapter-number">{{ chapter }}</div>
    <ChapterScene :topic="chapterTitle" />
    <slot />
    <SlideFooter />
  </div>
</template>
