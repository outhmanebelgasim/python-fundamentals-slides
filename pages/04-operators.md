---
layout: chapter
chapter: "04"
title: "OPÉRATEURS"
subtitle: "Calculer, comparer et dialoguer avec un programme."
---

<!--
Faire une pause pour annoncer le chapitre. Objectif : Calculer, comparer et dialoguer avec un programme. Demander un exemple familier au public. Expliquer que nous allons observer le mécanisme, lire un petit programme, puis le modifier ensemble.
-->

---
layout: media-text
---

::title::

# Une expression produit une valeur

::default::

```python
print(10 + 5)  # addition : 15
print(10 - 5)  # soustraction : 5
print(10 * 5)  # multiplication : 50
print(10 / 5)  # division : 2.0
```

::media::

<OperatorMachine/>

<!--
Présenter les deux opérandes, puis l’opérateur, puis le résultat avec les flèches. Modifier l’opérateur pour comparer. Demander si 10 > 5 produit un nombre. Réponse : non, True est un booléen. Le schéma illustre une expression connue ; les exemples exécutables utilisent le véritable interpréteur.
-->

---
layout: playground
---

::title::

# Partager, compter les restes, élever

::default::

<PythonPlayground :code='"print(17 // 5)  # groupes entiers : 3\nprint(17 % 5)   # reste : 2\nprint(2 ** 3)   # puissance : 8"' :title='"Trois calculs utiles"' :sample-output='"3\n2\n8"' />

<p class="small">17 bonbons : 3 groupes de 5, avec 2 bonbons restants. Pour les nombres positifs, <code>//</code> compte les groupes entiers. Les parenthèses fixent l’ordre : <code>(2 + 3) * 4</code>.</p>

<!--
Demander combien de groupes complets de cinq on forme avec dix-sept bonbons. Réponses : trois groupes et deux restants. Expliquer que // arrondit généralement la division vers le bas, y compris avec les nombres négatifs ; notre exemple reste positif. ** signifie puissance, pas multiplication répétée par le second nombre. Tester (2 + 3) * 4 : résultat 20.
-->

---
layout: text
---

::title::

# Comparer : une question, deux réponses

::default::

```python
age = 18
print(age >= 18)        # True
print(age == 20)        # False
print(age != 20)        # True
print(age >= 18 and age < 25)  # True
```

`<`, `>`, `<=`, `>=` comparent des valeurs. `==` teste l’égalité ; `=` affecte une valeur.

**and** exige deux conditions vraies. **or** en exige au moins une. **not** inverse une valeur de vérité.

<!--
Faire comparer age = 18 et age == 18. Le premier affecte, le deuxième pose une question. True signifie vrai et False signifie faux. À 18 ans, la condition age >= 18 and age < 25 est vraie. Pour or, donner l’exemple d’une réduction pour les étudiants ou les moins de 18 ans. Ne pas confondre une condition vraie avec une instruction qui affiche quelque chose.
-->

---
layout: playground
---

::title::

# Une calculatrice qui vous répond

::default::

<PythonPlayground :code='"a = float(input(\"Premier nombre : \"))\nb = float(input(\"Deuxième nombre : \"))\nprint(\"Résultat :\", a + b)"' :title='"Votre calculatrice"' :sample-output='"Premier nombre : \nDeuxième nombre : \nRésultat : 12.0"' :inputs='"7\n5"' />

<p class="small"><code>input()</code> renvoie du texte. <code>float()</code> le convertit en nombre. Les virgules de <code>print()</code> séparent les valeurs à afficher.</p>

<!--
Lancer le programme et saisir 7, puis 5. Réponse attendue : Résultat : 12.0. Si le navigateur ne permet pas la saisie interactive, ouvrir Entrées du programme et utiliser les lignes prédéfinies. Ce sont de vraies entrées Python. Demander ce qui arrive avec bonjour : ValueError. Utiliser un point pour les décimaux.
-->
