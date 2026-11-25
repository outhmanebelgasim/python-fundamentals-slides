<script setup lang="ts">
import {nextTick,ref,watch} from 'vue'
import type {Output,Status} from '../../types/python'
import {explainError} from '../../utils/errors'
const props=defineProps<{output:readonly Output[];height:string;status:Status}>()
const host=ref<HTMLElement>()
watch(()=>props.output.length,()=>nextTick(()=>{if(host.value)host.value.scrollTop=host.value.scrollHeight}))
</script>
<template><div class="terminal-header"><span><i class="i-lucide-terminal"/> TERMINAL</span><span>Python · WebAssembly</span></div><div ref="host" class="console" :style="{height}" role="log" aria-live="polite"><p v-if="!output.length" class="terminal-empty">{{status==='loading'?'Initialisation de Python…':status==='running'?'Programme en cours…':'Exécutez le code pour afficher le résultat.'}}</p><div v-for="(line,i) in output" :key="i" class="terminal-entry"><pre :class="line.kind">{{line.text}}</pre><p v-if="line.kind==='stderr'&&/Error:/.test(line.text)" class="error-help">{{explainError(line.text)}}</p></div></div></template>
