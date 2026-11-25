---
layout: chapter
chapter: "05"
title: "CONDITIONS ET BOUCLES"
subtitle: "Choisir un chemin, puis répéter une action utile."
---

<!--
Faire une pause pour annoncer le chapitre. Objectif : Choisir un chemin, puis répéter une action utile. Demander un exemple familier au public. Expliquer que nous allons observer le mécanisme, lire un petit programme, puis le modifier ensemble.
-->

---
layout: figure-text
---

::title::

# Une condition, deux chemins possibles

::default::

Avec `if`, le programme choisit les instructions à exécuter.

::figure::

<ConditionFlow/>

<!--
Faire varier l’âge : le code et le test se mettent à jour ensemble. Cliquer sur les étapes : donnée de départ, évaluation, branche choisie, affichage. À 18 ans, True mène à Majeur ; à 16 ans, False mène à Mineur. Une seule branche est parcourue. Le bouton Lecture déroule ces mêmes états, sans boucle décorative. Expliquer le rôle des deux-points et de l’indentation dans le code à gauche.
-->

---
layout: playground
---

::title::

# Inclure la valeur limite

::default::

<PythonChallenge :instruction='"À 25 degrés, on veut aussi afficher « Il fait chaud ». Modifiez la condition."' :code='"temperature = 25\nif temperature > 25:\n    print(\"Il fait chaud\")\nelse:\n    print(\"Il fait frais\")"' :solution='"temperature = 25\nif temperature >= 25:\n    print(\"Il fait chaud\")\nelse:\n    print(\"Il fait frais\")"' :expected='"Il fait chaud"' :hints='["La valeur 25 doit être incluse dans le test.", ">= signifie supérieur ou égal."]' :kind='"condition"' />

<!--
Exécuter d’abord : le programme initial affiche Il fait frais. Demander si 25 > 25 est vrai. Réponse : non. On veut inclure l’égalité ; remplacer > par >=. Tester 24 puis 26 pour vérifier les deux branches. La décision dépend de la condition écrite, pas d’une interprétation du mot chaud.
-->

---
layout: playground
---

::title::

# Prévoir plusieurs possibilités

::default::

<PythonPlayground :code='"note = 75\nif note >= 90:\n    print(\"Excellent\")\nelif note >= 60:\n    print(\"Admis\")\nelse:\n    print(\"Continuez à pratiquer\")"' :title='"Choisir selon une note"' :sample-output='"Admis"' :editor-height='"145px"' />

<p class="small"><code>elif</code> signifie « sinon, si ». Python retient la première condition vraie, puis ignore les autres branches.</p>

<!--
Tester successivement 95, 75 et 45. Sorties attendues : Excellent, Admis, Continuez à pratiquer. À 95, les deux tests numériques seraient vrais, mais seule la première branche s’exécute. Demander ce qui arriverait en mettant note >= 60 avant note >= 90. Cette question prépare à l’importance de l’ordre des tests.
-->

---
layout: figure-text
---

::title::

# Répéter avec une boucle for

::default::

`range(5)` fournit `0, 1, 2, 3, 4`. La borne finale est **exclue**.

::figure::

<LoopAnimation/>

<!--
Avancer d’un tour à la fois. i reçoit successivement chaque valeur. Demander la dernière valeur de range(3). Réponse : 2. Faire varier le nombre de tours, puis Lecture et Pause. La flèche précédente rejoue un état du schéma : elle n’annule pas une instruction Python déjà exécutée. La boucle s’arrête lorsque la séquence est épuisée.
-->

---
layout: playground
---

::title::

# Répéter tant qu’une condition est vraie

::default::

<PythonPlayground :code='"compteur = 0\nwhile compteur < 5:\n    print(compteur)\n    compteur += 1"' :title='"Une boucle qui se termine"' :sample-output='"0\n1\n2\n3\n4"' />

<p class="small"><code>compteur += 1</code> signifie <code>compteur = compteur + 1</code>. Sans mise à jour, la boucle peut devenir infinie. Arrêter et le délai maximal protègent la présentation.</p>

<!--
Lire dans l’ordre : initialisation, test, affichage, mise à jour. Demander pourquoi 5 n’est pas affiché. Réponse : compteur < 5 devient faux. Retirer volontairement la mise à jour pour démontrer une boucle infinie, puis utiliser Arrêter. Rétablir le code avec Réinitialiser. Le travail s’exécute dans un worker : le navigateur reste utilisable.
-->

---
layout: playground
---

::title::

# Prédire, puis modifier la boucle

::default::

<PythonChallenge :instruction='"Prédisez la sortie, puis remplacez range(3) par range(5)."' :code='"for i in range(3):\n    print(i)"' :solution='"for i in range(5):\n    print(i)"' :expected='"0\n1\n2\n3\n4"' :hints='["La première valeur est zéro.", "range(5) s’arrête avant 5."]' :kind='"predict"' />

<!--
Demander d’abord la sortie initiale : 0, 1 et 2. La zone de prédiction peut être utilisée pour la sortie visée après modification : 0 à 4, une valeur par ligne. Faire modifier la borne et exécuter. Le texte de retour compare la sortie réelle avec l’objectif. Ne montrer la solution qu’après une tentative.
-->
