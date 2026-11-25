---
layout: chapter
chapter: "02"
title: "VARIABLES"
subtitle: "Associer un nom à une valeur, puis la faire évoluer."
---

<!--
Faire une pause pour annoncer le chapitre. Objectif : Associer un nom à une valeur, puis la faire évoluer. Demander un exemple familier au public. Expliquer que nous allons observer le mécanisme, lire un petit programme, puis le modifier ensemble.
-->

---
layout: text
---

::title::

# Quelques règles pour se comprendre

::default::

```python
# Un commentaire explique le code
prenom = "Alice"
print(prenom)

if True:  # ce groupe est toujours exécuté
    print("Quatre espaces dans le bloc")
```

`#` commence un commentaire. L’**indentation** regroupe les instructions.

Un nom comme `age_eleve` commence par une lettre ou `_`. Il peut contenir des chiffres. Les majuscules comptent ; les mots-clés comme `if` sont réservés.

<!--
Lire le code de haut en bas. Expliquer que if True signifie ici « exécuter ce groupe » ; les conditions seront étudiées plus loin. Faire repérer les quatre espaces. Demander si prenom et Prenom sont le même nom. Réponse : non. Le commentaire est lu par les humains, pas exécuté comme une instruction.
-->

---
layout: figure-text
---

::title::

# Un nom fait référence à une valeur

::default::

Un nom fait **référence à une valeur**. Ce n’est pas une boîte physique.

::figure::

<Variable3D/>

<!--
Avancer avec la flèche droite : nom, valeur, liaison, réaffectation. Demander ce qui change après age = 21. Réponse : la valeur à laquelle age fait référence. Ne pas assimiler une variable à une case mémoire fixe. La scène reste volontairement vectorielle pour rendre la liaison lisible. Revenir à l’étape précédente pour comparer les états.
-->

---
layout: playground
---

::title::

# Modifiez les valeurs, observez le résultat

::default::

<PythonChallenge :instruction='"Remplacez le prénom par Sam et l’âge par 21. Affichez les deux valeurs."' :code='"prenom = \"Alice\"\nage = 20\nprint(prenom)\nprint(age)"' :solution='"prenom = \"Sam\"\nage = 21\nprint(prenom)\nprint(age)"' :expected='"Sam\n21"' :hints='["Modifiez les deux valeurs affectées aux noms.", "Gardez les guillemets autour du prénom, pas autour de l’âge."]' :kind='"variable"' />

<!--
Faire exécuter le programme initial. Demander quelles lignes modifier pour obtenir Sam puis 21. Réponse : les deux affectations, pas les print. Ouvrir les indices uniquement si nécessaire. La solution n’apparaît qu’à la demande. Transition : pourquoi certains éléments ont-ils des guillemets, et d’autres non ?
-->
