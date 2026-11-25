---
layout: chapter
chapter: "08"
title: "VOTRE PREMIER PROJET"
subtitle: "Un jeu de quiz construit avec les notions apprises."
---

<!--
Faire une pause pour annoncer le chapitre. Objectif : Un jeu de quiz construit avec les notions apprises. Demander un exemple familier au public. Expliquer que nous allons observer le mécanisme, lire un petit programme, puis le modifier ensemble.
-->

---
layout: playground
---

::title::

# Commencer par une seule question

::default::

<PythonPlayground :code='"print(\"Bienvenue dans le quiz Python !\")\nscore = 0\nreponse = input(\"Combien font 2 + 3 ? \")\nif reponse == \"5\":\n    score += 1\nprint(\"Score :\", score)"' :title='"Un premier quiz"' :sample-output='"Bienvenue dans le quiz Python !\nCombien font 2 + 3 ? \nScore : 1"' :inputs='"5"' :editor-height='"130px"' />

<p class="small">Afficher un message, lire la réponse, la comparer et mettre le score à jour.</p>

<!--
Construire le jeu par étapes : message de bienvenue, score initial, question, réponse, test, score final. Avec 5, le score vaut 1 ; avec 4, il vaut 0. Expliquer les guillemets autour de "5" : input renvoie du texte. Cette comparaison ne nécessite donc pas de conversion numérique.
-->

---
layout: text
---

::title::

# Organiser le jeu avant de l’agrandir

::default::

<v-clicks>

1. Un dictionnaire décrit une question : `enonce` et `reponse`.
2. Une liste rassemble les questions.
3. La fonction `poser(question)` renvoie 1 si la réponse est juste, sinon 0.
4. Une boucle additionne les points dans `score`.
5. On affiche le score et le nombre de questions.

</v-clicks>

<div class="takeaway">Les mêmes briques : valeurs + conditions + boucles + fonctions.</div>

<!--
Faire retrouver le rôle de chaque notion avant d’afficher le jeu complet. Demander pourquoi une fonction peut être utile. Réponse : pour éviter de répéter la même logique pour chaque question. Expliquer que poser renvoie un point et que le code principal l’ajoute au score. Rien ne nécessite une nouvelle bibliothèque.
-->

---
layout: playground
---

::title::

# Jouez à votre quiz Python

::default::

<PythonPlayground :code='"def poser(question):\n    reponse = input(question[\"enonce\"])\n    if reponse == question[\"reponse\"]:\n        print(\"Bonne réponse !\")\n        return 1\n    print(\"À revoir pour la prochaine fois.\")\n    return 0\n\nquestions = [\n    {\"enonce\": \"Combien font 2 + 3 ? \", \"reponse\": \"5\"},\n    {\"enonce\": \"Premier indice d’une liste ? \", \"reponse\": \"0\"}\n]\nprint(\"Bienvenue dans le quiz Python !\")\nscore = 0\nfor question in questions:\n    score += poser(question)\nprint(\"Score final :\", score, \"sur\", len(questions))"' :title='"Le jeu complet"' :sample-output='"Bienvenue dans le quiz Python !\nCombien font 2 + 3 ? \nBonne réponse !\nPremier indice d’une liste ? \nBonne réponse !\nScore final : 2 sur 2"' :inputs='"5\n0"' :editor-height='"190px"' :font-size='15' :console-height='"60px"' />

<!--
Faire défiler l’éditeur pour présenter l’ensemble du programme. Lancer le quiz : saisir 5 puis 0. Score attendu : 2 sur 2. Rejouer avec une réponse fausse pour tester l’autre branche. Modifier un énoncé avec sa réponse attendue. La comparaison est exacte : les espaces et les majuscules comptent. Le jeu utilise uniquement les notions déjà vues et s’exécute entièrement dans le navigateur.
-->
