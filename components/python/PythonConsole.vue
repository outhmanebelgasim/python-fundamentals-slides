<script setup lang="ts">
import type {Output} from '../../types/python'
import {explainError} from '../../utils/errors'
defineProps<{output:readonly Output[];height:string}>()
</script>
<template><div class="console" :style="{height}" role="log" aria-live="polite"><span class="console-label">OUTPUT · PYTHON</span><p v-if="!output.length" class="muted">Run the code to see what happens.</p><template v-for="(line,i) in output" :key="i"><pre :class="line.kind">{{line.text}}</pre><p v-if="line.kind==='stderr'" class="error-help">{{explainError(line.text)}}</p></template></div></template>
