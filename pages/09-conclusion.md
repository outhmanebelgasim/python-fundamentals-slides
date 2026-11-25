---
layout: chapter
chapter: "09"
title: "VOUS SAVEZ CODER"
subtitle: "Le prochain programme commence par votre idée."
---

<!--
Faire une pause pour annoncer le chapitre. Objectif : Le prochain programme commence par votre idée. Demander un exemple familier au public. Expliquer que nous allons observer le mécanisme, lire un petit programme, puis le modifier ensemble.
-->

---
layout: text
---

::title::

# Relier les notions entre elles

::default::

<v-clicks>

- Les **valeurs et les types** représentent les informations.
- Les **noms et les collections** les organisent.
- Les **opérateurs et les conditions** calculent et choisissent.
- Les **boucles** répètent les instructions.
- Les **fonctions** regroupent une tâche réutilisable.

</v-clicks>

<div class="takeaway">Lire → prédire → exécuter → modifier → expliquer.</div>

<!--
Demander au public de retrouver chaque notion dans le quiz. Réponses : score est un nom lié à un entier ; questions est une liste de dictionnaires ; if décide ; for répète ; poser est une fonction. Le but n’est pas de tout mémoriser immédiatement, mais de savoir expérimenter avec de petites étapes vérifiables.
-->

---
layout: playground
---

::title::

# Votre dernier défi

::default::

<PythonChallenge :instruction='"Écrivez doubler(nombre), puis affichez doubler(6)."' :code='"def doubler(nombre):\n    return 0\n\nprint(doubler(6))"' :solution='"def doubler(nombre):\n    return nombre * 2\n\nprint(doubler(6))"' :expected='"12"' :hints='["Utilisez le paramètre plutôt que d’écrire directement 12.", "Multipliez nombre par 2 et renvoyez le résultat."]' :kind='"function"' />

<!--
Laisser une minute de réflexion. Réponse attendue : return nombre * 2. Faire tester une autre valeur, comme 9, qui doit produire 18. Demander de distinguer paramètre, argument et valeur renvoyée. Montrer l’indice ou la solution uniquement sur demande, puis inviter à inventer une fonction similaire.
-->

---
layout: conclusion
---

::title::

# Continuer, une petite étape à la fois

::default::

**Les pièges fréquents**

Guillemets du texte · `=` et `==` · deux-points oubliés · indentation · indices à partir de 0.

**Votre prochaine semaine**

15 minutes par jour : un total de courses, un bulletin de notes ou un nouveau quiz.

**Des ressources fiables**

[Guide de démarrage Python](https://www.python.org/about/gettingstarted/) · [Tutoriel officiel en français](https://docs.python.org/fr/3/tutorial/) · [Visualiseur Python Tutor](https://pythontutor.com/)

<!--
Le tutoriel officiel en français devient plus accessible après cette initiation. Le guide de démarrage et Python Tutor peuvent comporter des textes en anglais ; ils restent des ressources externes. Les liens nécessitent Internet, contrairement au cours installé localement. Demander un projet minuscule que chacun veut essayer. Conclure : lire les erreurs et changer une chose à la fois est une compétence de programmation.
-->
