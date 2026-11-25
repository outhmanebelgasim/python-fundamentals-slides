<script setup lang="ts">
import { ref } from 'vue'
defineProps<{prompt:string}>();const emit=defineEmits<{submit:[value:string];cancel:[]}>();const value=ref('')
</script>
<template><form class="input-dialog" @submit.prevent="emit('submit',value);value=''" @keydown.stop><label>{{prompt}}<input v-model="value" autofocus aria-label="Python input" placeholder="Type a response" /></label><button type="submit">Send input</button><button type="button" @click="emit('cancel')">Cancel</button></form></template>
