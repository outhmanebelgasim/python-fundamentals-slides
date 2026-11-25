<script setup lang="ts">
import {ref,onMounted,nextTick,watch} from 'vue'
import gsap from 'gsap'
import {useAnimation} from '../../composables/useAnimation'
defineProps<{title:string;subtitle?:string}>()
const root=ref<HTMLElement>();const {isActive,track,reduced}=useAnimation()
function enter(){if(root.value&&!reduced())track(gsap.timeline().fromTo(root.value.children,{y:24,opacity:0},{y:0,opacity:1,duration:.75,stagger:.13,ease:'power3.out'}))}
onMounted(()=>{if(isActive.value)nextTick(enter)});watch(isActive,a=>{if(a)nextTick(enter)})
</script>
<template><div ref="root" class="animated-title"><h1>{{title}}</h1><p v-if="subtitle">{{subtitle}}</p></div></template>
