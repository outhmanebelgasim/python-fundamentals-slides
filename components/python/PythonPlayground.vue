<script setup lang="ts">
import {computed,ref,onBeforeUnmount,watch} from 'vue'
import {useIsSlideActive} from '@slidev/client'
import {usePython} from '../../composables/usePython'
import PythonEditor from './PythonEditor.vue'
import PythonConsole from './PythonConsole.vue'
import PythonInputDialog from './PythonInputDialog.vue'
const props=withDefaults(defineProps<{title?:string;code:string;showLineNumbers?:boolean;allowEditing?:boolean;showReset?:boolean;timeout?:number;editorHeight?:string;fontSize?:number;consoleHeight?:string;expectedOutput?:string;sampleOutput?:string;sampleOutputLabel?:string;inputs?:string; persistent?:boolean}>(),{title:'Python lab',showLineNumbers:true,allowEditing:true,showReset:true,timeout:5000,editorHeight:'100px',fontSize:17,consoleHeight:'80px',inputs:'',persistent:false,sampleOutputLabel:'Sample output · illustrative run'})
const emit=defineEmits<{executed:[output:string|null]}>()
const source=ref(props.code),inputLines=ref(props.inputs),interactive=ref(true),copied=ref(false)
const id=`lab-${Math.random().toString(36).slice(2)}`
const {state,run,stop,input,clear}=usePython();const isActive=useIsSlideActive()
const owns=computed(()=>state.owner===id)
const busy=computed(()=>['running','loading','input'].includes(state.status))
const output=computed(()=>owns.value?state.output:[])
async function execute(){const result=await run(id,source.value,{timeout:props.timeout,inputs:inputLines.value.split('\n'),persistent:props.persistent,interactive:interactive.value});emit('executed',result)}
function reset(){if(owns.value&&busy.value)stop();source.value=props.code;if(owns.value)clear()}
async function copy(){try{await navigator.clipboard.writeText(source.value);copied.value=true;setTimeout(()=>copied.value=false,1500)}catch{copied.value=false}}
watch(isActive,active=>{if(!active&&owns.value&&busy.value)stop('Stopped after leaving this slide.')})
onBeforeUnmount(()=>{if(owns.value&&busy.value)stop()})
</script>
<template>
<section class="playground live-only" @keydown.stop @keyup.stop>
<header class="lab-header"><span><i class="i-lucide-terminal" /> {{title}}</span><span class="status" role="status">{{owns?state.status:'ready'}}</span></header>
<PythonEditor v-model="source" :editable="allowEditing" :show-line-numbers="showLineNumbers" :height="editorHeight" :font-size="fontSize" @run="execute" />
<div class="toolbar"><button class="primary" :disabled="busy" @click="execute">▶ Run</button><button :disabled="!owns||!busy" @click="stop()">■ Stop</button><button v-if="showReset" @click="reset">Reset</button><button @click="owns&&clear()">Clear console</button><button @click="copy">{{copied?'Copied':'Copy code'}}</button><small>Ctrl / ⌘ + Enter</small></div>
<details v-if="code.includes('input(')" class="input-settings"><summary>Input settings · interactive or predefined lines</summary><label><input v-model="interactive" type="checkbox" /> Interactive prompts (isolated server)</label><textarea v-model="inputLines" aria-label="Predefined input lines" placeholder="One response per line" /><small>Without cross-origin isolation, predefined lines are used.</small></details>
<PythonConsole :output="output" :height="consoleHeight" />
<PythonInputDialog v-if="owns&&state.status==='input'" :prompt="state.inputPrompt" @submit="input" @cancel="stop()" />
<p v-if="owns&&state.status==='done'&&expectedOutput" class="feedback">{{output.filter(x=>x.kind==='stdout').map(x=>x.text).join('\n').trim()===expectedOutput.trim()?'✓ Expected output achieved.':'Try again: compare your output with the task.'}}</p>
</section>
<section class="print-only static-code" :class="{'long-code': code.split('\n').length > 12}"><strong>{{title}} · source</strong><pre>{{code}}</pre><strong>{{sampleOutputLabel}}</strong><pre>{{sampleOutput||expectedOutput||'Output depends on your choices and input.'}}</pre></section>
</template>
