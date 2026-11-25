---
layout: chapter
chapter: "03"
title: "TYPES DE DONNÉES"
subtitle: "Des valeurs différentes pour des usages différents."
---

<!--
Faire une pause pour annoncer le chapitre. Objectif : Des valeurs différentes pour des usages différents. Demander un exemple familier au public. Expliquer que nous allons observer le mécanisme, lire un petit programme, puis le modifier ensemble.
-->

---
layout: figure-text
---

::title::

# De quel type est cette valeur ?

::default::

Un **type** indique la nature d’une valeur et les opérations qui ont du sens.

::figure::

<DataTypes3D/>

<!--
Sélectionner successivement int, float, str et bool. Donner les exemples : âge, prix, prénom, réponse oui ou non. Préciser que Python écrit un nombre décimal avec un point : 3.14, pas 3,14. True et False commencent par une majuscule. Demander le type de "25" : c’est du texte à cause des guillemets.
-->

---
layout: playground
---

::title::

# Observer un type, convertir une valeur

::default::

<PythonPlayground :code='"age = 20\nprix = 12.5\nprenom = \"Alice\"\nest_etudiant = True\nprint(type(age), type(prenom))\nnombre = int(\"25\")\nprint(nombre + 5)"' :title='"Les fonctions type() et int()"' :sample-output='"<class &#39;int&#39;> <class &#39;str&#39;>\n30"' :editor-height='"150px"' />

<p class="small">Python est à typage dynamique : un même nom peut ensuite faire référence à une valeur d’un autre type.</p>

<!--
Exécuter et lire les noms int et str dans la sortie technique de type(). int transforme ici un texte numérique en entier. Demander le résultat de nombre + 5. Réponse : 30. Distinguer le nom, qui peut être réaffecté, et la valeur, qui a bien un type. Un message technique Python peut conserver ses termes d’origine ; les explications restent en français.
-->

---
layout: playground
---

::title::

# Déboguer : du texte n’est pas un nombre

::default::

<PythonChallenge :instruction='"Corrigez le programme pour afficher 30."' :code='"nombre = \"25\"\nprint(nombre + 5)"' :solution='"nombre = int(\"25\")\nprint(nombre + 5)"' :expected='"30"' :hints='["\"25\" est du texte ; 5 est un entier.", "int(\"25\") convertit ce texte en entier."]' :kind='"debug"' />

<!--
Exécuter d’abord le programme incorrect. Lire le TypeError et l’explication française. Les erreurs sont des informations pour progresser. Demander quelle conversion convient. Réponse : int. Essayer ensuite int("bonjour") : ValueError, car ce texte n’écrit pas un nombre. Ne pas introduire la gestion avancée des exceptions.
-->
