<script setup lang="ts">
import {onMounted,onBeforeUnmount,ref,watch} from 'vue'
import {EditorView,keymap,lineNumbers} from '@codemirror/view'
import {EditorState,Compartment,Prec} from '@codemirror/state'
import {HighlightStyle,syntaxHighlighting,indentUnit} from '@codemirror/language'
import {tags} from '@lezer/highlight'
import {minimalSetup} from 'codemirror'
import {python} from '@codemirror/lang-python'
import {indentWithTab} from '@codemirror/commands'
const props=withDefaults(defineProps<{modelValue:string;editable?:boolean;showLineNumbers?:boolean;height?:string;fontSize?:number}>(),{editable:true,showLineNumbers:true,height:'150px',fontSize:17})
const emit=defineEmits<{'update:modelValue':[value:string];run:[]}>()
const host=ref<HTMLElement>();let view:EditorView|undefined
const editable=new Compartment(),numbers=new Compartment()
onMounted(()=>{
 view=new EditorView({parent:host.value,state:EditorState.create({doc:props.modelValue,extensions:[
  minimalSetup,python(),indentUnit.of('    '),syntaxHighlighting(HighlightStyle.define([
   {tag:tags.keyword,color:'#c4b5fd'},{tag:tags.string,color:'#a7e3b9'},{tag:tags.number,color:'#ffd788'},
   {tag:tags.comment,color:'#97a9c1',fontStyle:'italic'},{tag:tags.bool,color:'#ffd788'},
   {tag:tags.function(tags.variableName),color:'#8ed1fb'},{tag:tags.operator,color:'#cfdef0'},{tag:tags.punctuation,color:'#c2d0e1'}
  ])),numbers.of(props.showLineNumbers?lineNumbers():[]),editable.of(EditorView.editable.of(props.editable)),
  Prec.highest(keymap.of([{key:'Mod-Enter',run:()=>{emit('run');return true}},indentWithTab])),
  EditorView.contentAttributes.of({'aria-label':'Code Python','spellcheck':'false'}),
  EditorView.updateListener.of(u=>{if(u.docChanged)emit('update:modelValue',u.state.doc.toString())}),
  EditorView.theme({
   '&':{height:props.height,fontSize:`${props.fontSize}px`,background:'#111d30',color:'#e2e8f0'},
   '&.cm-focused':{outline:'none'},'.cm-scroller':{overflow:'auto',fontFamily:'JetBrains Mono, monospace',lineHeight:'1.55'},
   '.cm-content':{padding:'12px 14px',caretColor:'#ffd343'},'.cm-line':{padding:'0 2px'},
   '.cm-gutters':{background:'#111d30',border:'none',color:'#71859f',paddingRight:'8px',minWidth:'42px'},
   '.cm-selectionBackground, &.cm-focused .cm-selectionBackground':{background:'#26476b'},
   '.cm-cursor':{borderLeftColor:'#ffd343'},'.cm-activeLine':{background:'#17263c'}
  },{dark:true})
 ]})})
})
watch(()=>props.modelValue,value=>{if(view&&view.state.doc.toString()!==value)view.dispatch({changes:{from:0,to:view.state.doc.length,insert:value}})})
watch(()=>props.editable,value=>view?.dispatch({effects:editable.reconfigure(EditorView.editable.of(value))}))
watch(()=>props.showLineNumbers,value=>view?.dispatch({effects:numbers.reconfigure(value?lineNumbers():[])}))
onBeforeUnmount(()=>view?.destroy())
</script>
<template><div ref="host" class="python-editor" @keydown.stop @keyup.stop /></template>
