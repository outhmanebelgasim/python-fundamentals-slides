<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { EditorView, keymap, lineNumbers } from '@codemirror/view'
import { EditorState, Compartment, Prec } from '@codemirror/state'
import { minimalSetup } from 'codemirror'
import { python } from '@codemirror/lang-python'
import { indentWithTab } from '@codemirror/commands'
const props=withDefaults(defineProps<{modelValue:string;editable?:boolean;showLineNumbers?:boolean;height?:string;fontSize?:number}>(),{editable:true,showLineNumbers:true,height:'190px',fontSize:17})
const emit=defineEmits<{'update:modelValue':[value:string];run:[]}>()
const host=ref<HTMLElement>();let view:EditorView|undefined
const editable=new Compartment(), numbers=new Compartment()
onMounted(()=>{view=new EditorView({parent:host.value,state:EditorState.create({doc:props.modelValue,extensions:[minimalSetup,python(),numbers.of(props.showLineNumbers?lineNumbers():[]),editable.of(EditorView.editable.of(props.editable)),Prec.highest(keymap.of([{key:'Mod-Enter',run:()=>{emit('run');return true}},indentWithTab])),EditorView.updateListener.of(u=>{if(u.docChanged)emit('update:modelValue',u.state.doc.toString())}),EditorView.theme({'&':{height:props.height,fontSize:`${props.fontSize}px`,background:'#f8fafc'},'.cm-scroller':{overflow:'auto',fontFamily:'JetBrains Mono, monospace'},'.cm-content':{padding:'14px 0'},'.cm-gutters':{background:'#edf2f7',border:'none',color:'#64748b'}})]})})})
watch(()=>props.modelValue,value=>{if(view&&view.state.doc.toString()!==value)view.dispatch({changes:{from:0,to:view.state.doc.length,insert:value}})})
watch(()=>props.editable,value=>view?.dispatch({effects:editable.reconfigure(EditorView.editable.of(value))}))
watch(()=>props.showLineNumbers,value=>view?.dispatch({effects:numbers.reconfigure(value?lineNumbers():[])}))
onBeforeUnmount(()=>view?.destroy())
</script>
<template><div ref="host" class="python-editor" @keydown.stop @keyup.stop /></template>
