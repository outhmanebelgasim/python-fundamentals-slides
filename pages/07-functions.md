---
layout: chapter
chapter: "07"
title: "FONCTIONS"
subtitle: "Nommer une tâche utile et la réutiliser."
---

<!--
Faire une pause pour annoncer le chapitre. Objectif : Nommer une tâche utile et la réutiliser. Demander un exemple familier au public. Expliquer que nous allons observer le mécanisme, lire un petit programme, puis le modifier ensemble.
-->

---
layout: comparison
---

::title::

# Définir une tâche, puis l’appeler

::default::

```python
def saluer():
    print("Bonjour !")

saluer()
saluer()
```

**def** définit une fonction. L’appel `saluer()` exécute ses instructions.

::media::

Maintenant, personnalisons le message :

```python
def saluer(prenom):
    print("Bonjour", prenom)

saluer("Alice")
```

<!--
Distinguer la définition de l’appel. Définir une fonction ne lance pas immédiatement ses instructions. Demander combien de fois Bonjour apparaît à gauche. Réponse : deux fois. À droite, le paramètre prenom permet de personnaliser le même comportement. Alice est la valeur donnée lors de l’appel. Transition : comment récupérer un résultat ?
-->

---
layout: figure-text
---

::title::

# Des arguments au résultat

::default::

**Paramètres** : noms de la définition (`a`, `b`). **Arguments** : valeurs de l’appel (`3`, `5`).

::figure::

<FunctionMachine/>

<!--
Faire progresser le schéma : arguments fournis, paramètres associés, valeur renvoyée. Demander si a et 3 sont tous deux des arguments. Réponse : a est un paramètre, 3 est un argument. return transmet une valeur au code appelant ; il ne l’affiche pas. Le prochain exercice utilisera print pour voir cette valeur.
-->

---
layout: playground
---

::title::

# Écrire une fonction qui renvoie une valeur

::default::

<PythonChallenge :instruction='"Complétez additionner(a, b) pour afficher 8."' :code='"def additionner(a, b):\n    # Remplacez la ligne suivante\n    return 0\n\nresultat = additionner(5, 3)\nprint(resultat)"' :solution='"def additionner(a, b):\n    return a + b\n\nresultat = additionner(5, 3)\nprint(resultat)"' :expected='"8"' :hints='["Calculez avec les paramètres a et b.", "return a + b transmet la somme à l’appelant."]' :kind='"function"' />

<!--
Faire exécuter le code initial : il renvoie toujours zéro. Demander quelle expression doit remplacer 0. Réponse : a + b. Tester ensuite additionner(10, 2) pour vérifier que la fonction ne contient pas simplement le résultat 8 écrit en dur. La validation automatique de l’exercice vérifie la sortie de la démonstration ; le raisonnement complète ce contrôle.
-->

---
layout: playground
---

::title::

# print affiche ; return transmet

::default::

<PythonPlayground :code='"def afficher_somme(a, b):\n    print(a + b)\n\ndef additionner(a, b):\n    return a + b\n\nprint(afficher_somme(5, 3))\nprint(additionner(5, 3) * 2)"' :title='"Afficher ou réutiliser"' :sample-output='"8\nNone\n16"' :editor-height='"145px"' :console-height='"65px"' />

<p class="small">Sans <code>return</code> explicite, une fonction renvoie <code>None</code> : aucune valeur de résultat n’a été fournie.</p>

<!--
Prédire les trois lignes. afficher_somme affiche 8, puis renvoie None ; print affiche ce None. additionner renvoie 8, que l’on multiplie par deux avant affichage : 16. Insister sur la différence entre un effet visible et une valeur réutilisable. None reste le mot de Python ; on l’explique comme absence de résultat fourni.
-->
