<script setup lang="ts">
import {ref} from 'vue'
import PythonPlayground from './PythonPlayground.vue'
const props=defineProps<{instruction:string;code:string;solution:string;expected:string;hints:string[];kind?:string}>()
const hintCount=ref(0),revealed=ref(false),feedback=ref(''),prediction=ref('')
function check(output:string|null){feedback.value=output===null?'Fix the error, then try again.':output.trim()===props.expected.trim()?'✓ The executed output matches the goal.':`Not yet. Aim for: ${props.expected}`}
</script>
<template><div class="challenge"><p class="challenge-instruction">{{instruction}}</p><label v-if="kind==='predict'" class="live-only">Your prediction <input v-model="prediction" aria-label="Your prediction" /></label><PythonPlayground :code="code" :sample-output="expected" sample-output-label="Goal output · after completing the task" title="Try it yourself" editor-height="95px" console-height="60px" @executed="check"/><div class="challenge-tools live-only"><button :disabled="hintCount>=hints.length" @click="hintCount++">Show a hint</button><button @click="revealed=!revealed">{{revealed?'Hide solution':'Reveal solution'}}</button><span role="status">{{feedback}}</span></div><p v-for="hint in hints.slice(0,hintCount)" :key="hint" class="hint">{{hint}}</p><pre v-if="revealed" class="solution">{{solution}}</pre><p v-if="kind==='predict'&&feedback&&prediction" class="live-only">{{prediction.trim()===expected.trim()?'Your prediction was correct.':'Compare your prediction with the executed output.'}}</p></div></template>
