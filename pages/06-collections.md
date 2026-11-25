---
layout: chapter
chapter: "06"
title: "LISTES ET DICTIONNAIRES"
subtitle: "Rassembler des valeurs, par position ou par nom."
---

<!--
Faire une pause pour annoncer le chapitre. Objectif : Rassembler des valeurs, par position ou par nom. Demander un exemple familier au public. Expliquer que nous allons observer le mécanisme, lire un petit programme, puis le modifier ensemble.
-->

---
layout: figure-text
---

::title::

# Une liste conserve un ordre

::default::

`fruits = ["pomme", "banane", "orange"]`

::figure::

<ListVisualization/>

<!--
Repérer les valeurs dans les blocs et les indices en dessous. Les deux informations sont visuellement séparées. Ajouter une mangue, modifier le premier élément, puis retirer le dernier. Demander l’indice de banane : 1. Ne pas présenter le départ à zéro comme une règle mathématique universelle ; c’est la convention d’indexation de Python.
-->

---
layout: playground
---

::title::

# Lire, modifier, puis parcourir une liste

::default::

<PythonPlayground :code='"fruits = [\"pomme\", \"banane\", \"orange\"]\nprint(fruits[0])\nfruits[1] = \"poire\"\nfruits.append(\"mangue\")\nfruits.remove(\"orange\")\nprint(len(fruits))\nfor fruit in fruits:\n    print(fruit)"' :title='"Votre liste de courses"' :sample-output='"pomme\n3\npomme\npoire\nmangue"' :editor-height='"145px"' :console-height='"60px"' />

<p class="small">Les crochets créent une liste ou accèdent à un indice. <code>len()</code> compte ses éléments. Le point donne accès à une opération comme <code>append()</code>.</p>

<!--
Le code peut défiler dans l’éditeur. Faire prédire la liste finale : pomme, poire, mangue. Afficher len avant la boucle et expliquer pourquoi la longueur vaut trois après un ajout et un retrait. remove retire une valeur ; ce n’est pas un indice. Expliquer la différence entre fruit, un élément courant, et fruits, la liste entière.
-->

---
layout: playground
---

::title::

# Un dictionnaire utilise des clés

::default::

<PythonPlayground :code='"eleve = {\n    \"prenom\": \"Alice\",\n    \"age\": 20\n}\nprint(eleve[\"prenom\"])"' :title='"Des étiquettes plutôt que des positions"' :sample-output='"Alice"' :editor-height='"125px"' />

Les accolades regroupent des paires **clé: valeur**.

Une liste répond à « quelle position ? ». Un dictionnaire répond à « quelle étiquette ? ».

<!--
Comparer une fiche élève à un dictionnaire : une étiquette mène à une information. Expliquer accolades, deux-points et virgules avec les deux paires seulement. Demander ce que renvoie eleve["age"]. Réponse : 20. Il n’y a pas d’indice numérique à mémoriser pour rechercher le prénom.
-->
