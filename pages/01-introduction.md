---
layout: text
---

::title::

# Programmer, c’est donner des instructions

::default::

<p class="lead">Un programme décrit les actions qu’un ordinateur doit effectuer.</p>

<v-clicks>

- Un objectif : calculer le prix des courses.
- Des étapes : additionner les prix, puis afficher le total.
- Un langage : écrire ces étapes de façon précise.

</v-clicks>

<div class="takeaway">Python est un langage de programmation : une manière de transformer une idée en instructions.</div>

<!--
Comparer un programme à une recette. « Prépare le repas » n’est pas assez précis : il faut des étapes et des quantités. Demander au public si l’ordinateur peut deviner une étape oubliée. Réponse attendue : non. Un programme peut calculer, traiter des informations ou automatiser une tâche répétitive. Transition : quel langage utiliser pour débuter ?
-->

---
layout: media-text
---

::title::

# Un langage, de nombreuses possibilités

::default::

Python se lit facilement et dispose d’un grand écosystème.

**Une première ligne suffit pour commencer.**

Aujourd’hui, nous apprenons les bases communes à ces usages.

::media::

<div class="domain-row"><img src="/logos/django.svg" alt="Logo Django"/><div>Développement web<small>Créer des services et des sites</small></div></div>
<div class="domain-row"><img src="/logos/pytorch.svg" alt="Logo PyTorch"/><div>Intelligence artificielle<small>Apprendre à partir d’exemples</small></div></div>
<div class="domain-row"><img src="/logos/pandas.svg" alt="Logo pandas"/><div>Analyse de données<small>Explorer des tableaux de valeurs</small></div></div>
<div class="domain-row"><i class="i-lucide-workflow text-3xl"/><div>Automatisation<small>Répéter des tâches du quotidien</small></div></div>

<!--
Présenter les domaines sans expliquer leurs détails techniques. Django, PyTorch et pandas sont des outils de l’écosystème Python ; nous ne les installerons pas. Demander quelle tâche répétitive chacun aimerait automatiser. Retenir un exemple, comme calculer un total. Transition : comment les instructions deviennent-elles un résultat ?
-->

---
layout: figure-text
---

::title::

# De l’idée au résultat

::default::

L’**interpréteur** est le programme qui exécute nos instructions Python.

::figure::

<ExecutionFlow/>

<!--
Utiliser les flèches pas à pas : une idée, du code, l’interpréteur, un résultat. Exemple : saluer la classe. Dans cette présentation, un véritable interpréteur Python fonctionne dans le navigateur grâce à WebAssembly. Le schéma n’illustre pas des composants matériels. Demander où se situe le texte écrit par l’élève. Réponse : dans le code.
-->

---
layout: playground
---

::title::

# Votre première ligne de Python

::default::

<PythonPlayground :code='"print(\"Bonjour, monde !\")"' :title='"Votre premier programme"' :sample-output='"Bonjour, monde !"' />

<div class="takeaway"><code>print()</code> affiche une valeur. Les guillemets délimitent le texte ; les parenthèses entourent ce que l’on transmet.</div>

<!--
Demander ce qui sera affiché. Réponse : Bonjour, monde ! Cliquer sur Exécuter et laisser Python démarrer. Remplacer monde par le prénom d’une personne, puis relancer. Les guillemets ne sont pas affichés. Montrer Ctrl ou Commande + Entrée dans l’éditeur. Une petite modification suffit déjà à personnaliser un programme.
-->
