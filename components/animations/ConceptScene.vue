<script setup lang="ts">
import {computed,nextTick,onBeforeUnmount,onMounted,ref,useId,watch} from 'vue'
import {useIsSlideActive} from '@slidev/client'
import gsap from 'gsap'
type Kind='execution'|'variable'|'types'|'operator'|'condition'|'loop'|'list'|'function'
const props=defineProps<{kind:Kind}>()
const step=ref(0),age=ref(18),iterations=ref(5),speed=ref(1),operator=ref('+'),playing=ref(false),root=ref<HTMLElement>()
const fruits=ref(['pomme','banane','orange'])
const marker=`fleche-${useId().replace(/:/g,'')}`
const count=computed(()=>Math.max(1,Math.min(8,Number(iterations.value)||1)))
const total=computed(()=>props.kind==='loop'?count.value+1:props.kind==='function'?3:props.kind==='list'?3+fruits.value.length:4)
const adult=computed(()=>age.value>=18)
const result=computed(()=>operator.value==='+'?'15':operator.value==='-'?'5':operator.value==='*'?'50':'True')
const descriptions=computed(()=>{
 switch(props.kind){
 case 'variable':return ['Choisissons un nom : age.','La valeur 20 est un entier.','L’affectation associe le nom age à la valeur 20.','Après age = 21, le même nom fait référence à une autre valeur.'][step.value]
 case 'types':return ['int : un nombre entier, comme un âge.','float : un nombre à virgule, écrit avec un point en Python.','str : du texte, délimité par des guillemets.','bool : une valeur de vérité, True ou False.'][step.value]
 case 'condition':return [`La donnée de départ : age = ${age.value}.`,`Le test ${age.value} >= 18 vaut ${adult.value?'True (vrai)':'False (faux)'}.`,adult.value?'On suit uniquement la branche if.':'On suit uniquement la branche else.',`Sortie : « ${adult.value?'Majeur':'Mineur'} ». L’autre branche est ignorée.`][step.value]
 case 'loop':return step.value>=count.value?'La borne est exclue : la boucle se termine.':`Tour ${step.value+1} : i vaut ${step.value}. On affiche ${step.value}, puis on avance.`
 case 'list':return step.value>=3?`Parcours : fruits[${step.value-3}] vaut « ${fruits.value[step.value-3]} ».`:['Les valeurs sont ordonnées ; les indices commencent à zéro.','L’indice désigne une position, pas la valeur de l’élément.','On peut modifier la liste : ajouter, remplacer ou retirer un élément.','Une boucle parcourt les éléments dans leur ordre.'][step.value]
 case 'function':return ['Les arguments 3 et 5 sont fournis lors de l’appel.','Les paramètres a et b reçoivent ces valeurs ; on calcule a + b.','return transmet le résultat 8 à l’endroit de l’appel.'][step.value]
 case 'operator':return ['Deux valeurs : 10 et 5.','L’opérateur indique le calcul ou la comparaison.','Python évalue cette expression.','L’expression produit une nouvelle valeur : '+result.value+'.'][step.value]
 default:return ['Une idée humaine : afficher un message.','On écrit des instructions précises en Python.','L’interpréteur exécute les instructions.','Le programme produit un résultat que l’on peut observer.'][step.value]
 }
})
const height=computed(()=>props.kind==='condition'?260:props.kind==='operator'?230:props.kind==='variable'?185:170)
const width=computed(()=>['condition','operator'].includes(props.kind)?520:800)
const pipeline=['Une idée','Du code','L’interpréteur','Un résultat']
const types=[{value:'25',name:'int',hint:'Entier'},{value:'3.14',name:'float',hint:'Décimal'},{value:'"Bonjour"',name:'str',hint:'Texte'},{value:'True',name:'bool',hint:'Vrai ou faux'}]
let timer:ReturnType<typeof setTimeout>|undefined, timeline:gsap.core.Timeline|undefined
const active=useIsSlideActive()
function pause(){playing.value=false;clearTimeout(timer)}
function next(){step.value=Math.min(step.value+1,total.value-1)}
function tick(){next();if(step.value===total.value-1){pause();return}timer=setTimeout(tick,1500/speed.value)}
function play(){if(playing.value){pause();return}if(step.value===total.value-1)step.value=0;playing.value=true;timer=setTimeout(tick,1500/speed.value)}
function reset(){pause();step.value=0;fruits.value=['pomme','banane','orange']}
function select(i:number){pause();step.value=i}
function animate(){
 timeline?.kill()
 if(new URLSearchParams(location.search).has('print')||!root.value||!active.value||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const nodes=root.value.querySelectorAll('[data-entrance]')
 timeline=gsap.timeline().fromTo(nodes,{opacity:.45},{opacity:1,duration:.32,stagger:.035,ease:'power2.out',clearProps:'opacity'})
}
watch([step,operator],()=>nextTick(animate));watch(age,()=>{pause();step.value=0});watch(iterations,reset)
watch(active,a=>{if(!a){pause();timeline?.pause()}else nextTick(animate)})
onMounted(()=>{if(new URLSearchParams(location.search).has('print')){step.value=['variable','condition','operator','execution'].includes(props.kind)?3:props.kind==='function'?2:0}else nextTick(animate)});onBeforeUnmount(()=>{pause();timeline?.kill()})
</script>
<template>
<figure ref="root" class="concept-scene" :class="`scene-${kind}`">
 <div class="diagram-heading"><span>MÉCANISME · {{kind==='variable'?'AFFECTATION':kind==='condition'?'DÉCISION':kind==='loop'?'RÉPÉTITION':kind==='function'?'APPEL DE FONCTION':kind==='list'?'COLLECTION':kind==='types'?'VALEURS ET TYPES':kind==='operator'?'EXPRESSION':'EXÉCUTION'}}</span><span class="step-indicator">Étape {{step+1}} / {{total}}</span></div>
 <div class="diagram-workbench" :class="{'with-code':kind==='condition'}">
 <pre v-if="kind==='condition'" class="condition-code"><span class="code-comment"># Une seule branche</span>
age = {{age}}

<span :class="{'code-focus':step===1}">if age &gt;= 18:</span>
<span :class="{'code-focus':step>=2&&adult}">    print("Majeur")</span>
else:
<span :class="{'code-focus':step>=2&&!adult}">    print("Mineur")</span></pre>
 <svg class="teaching-diagram" :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="descriptions">
  <defs><marker :id="marker" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M1 1L6 4L1 7" fill="none" stroke="currentColor" stroke-width="1.4"/></marker></defs>
  <template v-if="kind==='variable'">
   <text x="90" y="30" class="diagram-label">NOM</text><text x="505" y="30" class="diagram-label">VALEUR</text>
   <g data-entrance class="node is-current"><rect x="50" y="52" width="190" height="80" rx="10"/><text x="145" y="102" text-anchor="middle" class="code-label">age</text></g>
   <path v-if="step>=2" class="diagram-edge is-active" d="M255 92H475" :marker-end="`url(#${marker})`"/>
   <text v-if="step>=2" x="363" y="73" text-anchor="middle" class="edge-label">fait référence à</text>
   <g v-if="step>=1" data-entrance class="node value-node"><rect x="495" y="52" width="170" height="80" rx="10"/><text x="580" y="104" text-anchor="middle" class="value-label">{{step===3?'21':'20'}}</text></g>
   <text x="50" y="170" class="diagram-footnote">{{step===3?'age = 21  ·  réaffectation':'age = 20  ·  affectation'}}</text>
  </template>
  <template v-else-if="kind==='condition'">
   <g class="node" :class="{'is-current':step<2}" data-entrance><rect x="130" y="8" width="260" height="62" rx="10"/><text x="260" y="47" text-anchor="middle" class="code-label">{{age}} &gt;= 18 ?</text></g>
   <path class="diagram-edge" :class="{'is-active':step>=2&&adult}" d="M260 70V92H115V137" :marker-end="`url(#${marker})`"/>
   <path class="diagram-edge" :class="{'is-active':step>=2&&!adult}" d="M260 70V92H405V137" :marker-end="`url(#${marker})`"/>
   <text x="95" y="120" class="edge-label">Vrai · True</text><text x="350" y="120" class="edge-label">Faux · False</text>
   <g class="node" :class="{'is-current':step>=2&&adult,'is-muted':step>=2&&!adult}"><rect x="15" y="146" width="205" height="68" rx="10"/><text x="118" y="172" text-anchor="middle" class="diagram-label">BRANCHE IF</text><text x="118" y="198" text-anchor="middle" class="code-label">« Majeur »</text></g>
   <g class="node" :class="{'is-current':step>=2&&!adult,'is-muted':step>=2&&adult}"><rect x="300" y="146" width="205" height="68" rx="10"/><text x="403" y="172" text-anchor="middle" class="diagram-label">BRANCHE ELSE</text><text x="403" y="198" text-anchor="middle" class="code-label">« Mineur »</text></g>
   <text x="260" y="248" text-anchor="middle" class="diagram-footnote">Une seule branche est exécutée.</text>
  </template>
  <template v-else-if="kind==='types'">
   <g v-for="(item,i) in types" :key="item.name" class="node type-node" :class="{'is-current':step===i}" :transform="`translate(${i*200+8} 20)`" data-entrance>
    <rect width="180" height="126" rx="10"/><text x="20" y="30" class="diagram-label">{{item.name}}</text><text x="90" y="72" text-anchor="middle" class="code-label">{{item.value}}</text><text x="90" y="106" text-anchor="middle" class="edge-label">{{item.hint}}</text>
   </g>
  </template>
  <template v-else-if="kind==='loop'">
   <path class="diagram-edge" :class="{'is-active':step<count}" d="M173 68H310M470 68H610" :marker-end="`url(#${marker})`"/>
   <path class="diagram-edge return-edge" d="M686 110V147H390V110" :marker-end="`url(#${marker})`"/>
   <g class="node"><rect x="8" y="27" width="165" height="80" rx="10"/><text x="90" y="76" text-anchor="middle" class="code-label">range({{count}})</text></g>
   <g class="node is-current" data-entrance><rect x="310" y="27" width="160" height="80" rx="10"/><text x="390" y="76" text-anchor="middle" class="code-label">{{step<count?`i = ${step}`:'Fin'}}</text></g>
   <g class="node" :class="{'is-current':step<count}"><rect x="610" y="27" width="180" height="80" rx="10"/><text x="700" y="76" text-anchor="middle" class="code-label">{{step<count?`print(${step})`:'arrêt'}}</text></g>
   <text x="540" y="166" text-anchor="middle" class="edge-label">Valeur suivante</text>
  </template>
  <template v-else-if="kind==='list'">
   <g v-for="(fruit,i) in fruits" :key="i" class="node" :class="{'is-current':step>=3?i===step-3:i===0}" :transform="`translate(${i*195+12} 35)`" data-entrance><rect width="178" height="78" rx="10"/><text x="89" y="82" text-anchor="middle" dy="30" class="diagram-label">INDICE {{i}}</text><text x="89" y="48" text-anchor="middle" class="code-label">{{fruit}}</text></g>
  </template>
  <template v-else-if="kind==='operator'">
   <g class="node" :class="{'is-current':step===0}"><rect x="10" y="12" width="110" height="65" rx="10"/><text x="65" y="54" text-anchor="middle" class="value-label">10</text><rect x="10" y="137" width="110" height="65" rx="10"/><text x="65" y="179" text-anchor="middle" class="value-label">5</text></g>
   <path class="diagram-edge" :class="{'is-active':step>=1}" d="M120 45H150V105H192M120 170H150V105" :marker-end="`url(#${marker})`"/>
   <g class="node" :class="{'is-current':step===1||step===2}" data-entrance><rect x="192" y="63" width="135" height="85" rx="10"/><text x="260" y="119" text-anchor="middle" class="value-label">{{operator}}</text></g>
   <path class="diagram-edge" :class="{'is-active':step===3}" d="M327 105H385" :marker-end="`url(#${marker})`"/>
   <g class="node" :class="{'is-current':step===3}"><rect x="385" y="63" width="125" height="85" rx="10"/><text x="448" y="116" text-anchor="middle" class="value-label">{{step===3?result:'?'}}</text></g>
  </template>
  <template v-else-if="kind==='function'">
   <path class="diagram-edge" :class="{'is-active':step>=1}" d="M190 83H300M500 83H610" :marker-end="`url(#${marker})`"/>
   <g class="node" :class="{'is-current':step===0}"><rect x="10" y="40" width="180" height="85" rx="10"/><text x="100" y="70" text-anchor="middle" class="diagram-label">ARGUMENTS</text><text x="100" y="106" text-anchor="middle" class="code-label">3, 5</text></g>
   <g class="node" :class="{'is-current':step===1}" data-entrance><rect x="300" y="20" width="200" height="125" rx="10"/><text x="400" y="50" text-anchor="middle" class="diagram-label">additionner(a, b)</text><text x="400" y="88" text-anchor="middle" class="code-label">a = 3, b = 5</text><text x="400" y="119" text-anchor="middle" class="edge-label">return a + b</text></g>
   <g class="node" :class="{'is-current':step===2}"><rect x="610" y="40" width="180" height="85" rx="10"/><text x="700" y="70" text-anchor="middle" class="diagram-label">RÉSULTAT</text><text x="700" y="108" text-anchor="middle" class="value-label">8</text></g>
  </template>
  <template v-else>
   <g v-for="(label,i) in pipeline" :key="label" :transform="`translate(${i*205} 38)`"><path v-if="i<3" class="diagram-edge" :class="{'is-active':step>i}" d="M162 45H199" :marker-end="`url(#${marker})`"/><g class="node" :class="{'is-current':step===i}" data-entrance><rect width="162" height="90" rx="10"/><text x="20" y="28" class="diagram-label">0{{i+1}}</text><text x="81" y="63" text-anchor="middle" class="pipeline-label">{{label}}</text></g></g>
  </template>
 </svg>
 </div>
 <figcaption>{{descriptions}}</figcaption>
 <div class="scene-controls live-only" @keydown.stop>
  <label v-if="kind==='condition'" class="scene-setting">Âge <output>{{age}} ans</output><input v-model.number="age" type="range" min="10" max="25" aria-label="Âge"/></label>
  <label v-if="kind==='operator'" class="scene-setting">Opérateur <select v-model="operator"><option>+</option><option>-</option><option>*</option><option>&gt;</option></select></label>
  <template v-if="kind==='loop'"><label class="scene-setting">Tours <input v-model.number="iterations" type="number" min="1" max="8"/></label><label class="scene-setting">Vitesse <select v-model.number="speed"><option :value=".5">×0,5</option><option :value="1">×1</option><option :value="2">×2</option></select></label></template>
  <template v-if="kind==='types'"><button v-for="(t,i) in types" :key="t.name" :aria-pressed="step===i" @click="select(i)">{{t.name}}</button></template>
  <template v-if="kind==='list'"><button :disabled="fruits.length>=4" @click="fruits.push('mangue');select(2)">Ajouter</button><button @click="fruits[0]='poire';select(2)">Modifier [0]</button><button :disabled="fruits.length<2" @click="fruits.pop();select(2)">Retirer</button></template>
  <div class="transport"><button :aria-label="playing?'Mettre en pause':'Lire l’animation'" @click="play">{{playing?'Pause':'Lecture'}}</button><button aria-label="Étape précédente" :disabled="step===0" @click="pause();step--">←</button><button aria-label="Étape suivante" :disabled="step===total-1" @click="pause();next()">→</button><button aria-label="Recommencer l’animation" @click="reset">↺</button></div>
 </div>
 <pre v-if="kind==='loop'" class="loop-code"><span>for i in range({{count}}):</span>
<span :class="{executing:step<count}">    print(i)  # {{step<count?'affiche '+step:'boucle terminée'}}</span></pre>
</figure>
</template>
