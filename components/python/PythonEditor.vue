<script setup lang="ts">
import { indentWithTab } from '@codemirror/commands'
import { python } from '@codemirror/lang-python'
import { indentUnit, HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import { Compartment, EditorState, Prec } from '@codemirror/state'
import { EditorView, keymap, lineNumbers } from '@codemirror/view'
import { tags } from '@lezer/highlight'
import { minimalSetup } from 'codemirror'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue: string
    editable?: boolean
    showLineNumbers?: boolean
    height?: string
    fontSize?: number
  }>(),
  {
    editable: true,
    showLineNumbers: true,
    height: '150px',
    fontSize: 17,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  run: []
}>()

const host = ref<HTMLElement>()
const editable = new Compartment()
const numbers = new Compartment()
let view: EditorView | undefined

const pythonHighlighting = HighlightStyle.define([
  { tag: tags.keyword, color: '#c4b5fd' },
  { tag: tags.string, color: '#a7e3b9' },
  { tag: tags.number, color: '#ffd788' },
  { tag: tags.comment, color: '#97a9c1', fontStyle: 'italic' },
  { tag: tags.bool, color: '#ffd788' },
  { tag: tags.function(tags.variableName), color: '#8ed1fb' },
  { tag: tags.operator, color: '#cfdef0' },
  { tag: tags.punctuation, color: '#c2d0e1' },
])

onMounted(() => {
  if (!host.value) return

  view = new EditorView({
    parent: host.value,
    state: EditorState.create({
      doc: props.modelValue,
      extensions: [
        minimalSetup,
        python(),
        indentUnit.of('    '),
        syntaxHighlighting(pythonHighlighting),
        numbers.of(props.showLineNumbers ? lineNumbers() : []),
        editable.of(EditorView.editable.of(props.editable)),
        Prec.highest(
          keymap.of([
            {
              key: 'Mod-Enter',
              run: () => {
                emit('run')
                return true
              },
            },
            indentWithTab,
          ]),
        ),
        EditorView.contentAttributes.of({ 'aria-label': 'Code Python', spellcheck: 'false' }),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) emit('update:modelValue', update.state.doc.toString())
        }),
        EditorView.theme(
          {
            '&': {
              height: props.height,
              fontSize: `${props.fontSize}px`,
              background: 'var(--editor)',
              color: 'var(--on-dark)',
            },
            '&.cm-focused': { outline: 'none' },
            '.cm-scroller': {
              overflow: 'auto',
              fontFamily: 'var(--mono)',
              lineHeight: '1.55',
            },
            '.cm-content': { padding: '12px 14px', caretColor: 'var(--python-gold)' },
            '.cm-line': { padding: '0 2px' },
            '.cm-gutters': {
              background: 'var(--editor)',
              border: 'none',
              color: '#71859f',
              paddingRight: '8px',
              minWidth: '42px',
            },
            '.cm-selectionBackground, &.cm-focused .cm-selectionBackground': {
              background: '#26476b',
            },
            '.cm-cursor': { borderLeftColor: 'var(--python-gold)' },
            '.cm-activeLine': { background: '#17263c' },
          },
          { dark: true },
        ),
      ],
    }),
  })
})

watch(
  () => props.modelValue,
  (value) => {
    if (!view || view.state.doc.toString() === value) return
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: value } })
  },
)

watch(
  () => props.editable,
  (value) => view?.dispatch({ effects: editable.reconfigure(EditorView.editable.of(value)) }),
)

watch(
  () => props.showLineNumbers,
  (value) => view?.dispatch({ effects: numbers.reconfigure(value ? lineNumbers() : []) }),
)

onBeforeUnmount(() => view?.destroy())
</script>

<template><div ref="host" class="python-editor" @keydown.stop @keyup.stop /></template>
