# Validation de la refonte française — 28 novembre 2026

## Vérifications après refactoring — 28 novembre 2026

- `npm run typecheck` : réussi.
- `npm run test:unit` : 9 tests réussis.
- `PRESENTATION_DIST_DIR=/tmp/python-presentation-build-verified npm run build -- --out /tmp/python-presentation-build-verified` : compilation et copie des notices réussies.
- `npm run test:browser` : 12 tests Chromium réussis, dont l’exécution Python réelle,
  la couverture et les 43 diapositives hors ligne. Les captures indiquent
  `errors: []` et `overflow: []`.
- `PRESENTATION_PDF_PATH=/tmp/python-presentation-final.pdf npm run export` : PDF
  exporté avec 43 pages. `pdfinfo` confirme le format 16:9 ; les pages de couverture
  et du schéma de condition ont été inspectées.
- Les deux exemples Python de `snippets/` passent l’analyse syntaxique Python.
- Les quatre logos de la couverture se chargent ; leurs proportions sont conservées
  avec `object-fit: contain`.

## Vérifications du thème et de l’export — 27 novembre 2026

- `npm run typecheck` : réussi.
- `npm run build` : réussi.
- `npm run test` : 9 tests unitaires et 10 tests navigateur réussis. Le navigateur a vérifié les interactions Python réelles, les états d’animation et les 43 diapositives ; `visual-report.json` indique `errors: []` et `overflow: []`.
- Les captures des diapositives et le PDF ont été parcourus en planches de contact. Le PDF contient 43 pages au format 16:9 ; `pdftotext` confirme que le texte est présent.
- Le premier essai de `slidev export` a créé un PDF vide : son chemin `/print` chargeait la diapositive normale au lieu du conteneur d’impression. `npm run export` utilise maintenant la route `/export` de Slidev avec Chromium, attend les polices et les images, puis contrôle la présence des pages et une taille minimale du fichier.
- Les images fournies sont intégrées depuis `public/images/ensm.jpeg` et `public/images/club_ai.jpeg` dans la couverture et la signature des pieds de page.

Vérifications effectuées sur le projet réel avec Node 24.19 et Chromium.

## Vérifications techniques et fonctionnelles

- `npm run typecheck` : réussi.
- `npm run test:unit` : 9 tests réussis, dont les explications d’erreurs françaises.
- Les 10 cas navigateur ont réussi au fil de l’exécution complète et des reprises ciblées après correction. Le dernier passage ciblé a validé l’ensemble des 43 diapositives et les espacements des SVG après animation.
- Python réel : sortie standard, sortie d’erreur, erreurs de syntaxe et d’exécution, espaces de noms indépendants, raccourci Ctrl / Commande + Entrée, arrêt, délai maximal, redémarrage du worker, réinitialisation et effacement vérifiés.
- Entrées : véritables invites françaises, saisie interactive, accents et réponses prédéfinies vérifiés. Le repli automatique fonctionne lorsque les en-têtes d’isolation sont retirés.
- Défis : validation de la sortie exécutée, indices et solutions volontaires vérifiés. Le quiz complet calcule bien « Score final : 2 sur 2 ».
- Navigation et commandes pas à pas vérifiées, y compris pendant une exécution.
- La taille réelle du canvas de chapitre correspond à sa taille projetée et au ratio de pixels utilisé. Les schémas pédagogiques ne contiennent aucun canvas : leurs textes restent en SVG.
- `npm run dev -- --port 3031` : démarrage réussi ; exécution réelle de « Bonjour, monde ! », document en français, en-tête COOP présent, aucune erreur navigateur. Le serveur de contrôle a ensuite été arrêté.

## Vérifications visuelles

Les 43 diapositives ont été capturées en 1600 × 900 et inspectées. Le dernier rapport contient `errors: []` et `overflow: []`. Toutes les images chargent. La langue HTML est `fr` sur chaque diapositive et les anciens libellés d’interface anglais ont été recherchés.

La vérification a notamment corrigé les débordements près des pieds de page, un panneau d’entrée qui couvrait Exécuter et une animation GSAP qui effaçait les positions des groupes SVG. Un test vérifie désormais que les types et les cellules d’une liste restent espacés après les animations.

Les schémas de réaffectation et de condition ont été inspectés dans leurs états avancés. Le réglage de l’âge est synchronisé avec le code affiché. Aucun texte pédagogique n’est dessiné en texture Three.js. Le mode de mouvement réduit est pris en charge par les composants et le CSS.

## Compilation, PDF et fonctionnement hors ligne

- `npm run build` : réussi ; sources et licences des médias copiées dans `dist/licenses/`.
- Les tests navigateur bloquent les requêtes non locales : le moteur Python, les polices et les logos fonctionnent sans dépendance réseau externe.
- `npm run export` : réussi ; 43 pages, titre « Python — De zéro au code », format proche de 16:9.
- Le PDF a été inspecté sous forme de planche de contact et par rendus de pages ciblées. Les schémas utilisent des états statiques utiles ; les objectifs d’exercice sont clairement distingués des sorties initiales. Le code long est réparti en colonnes pour préserver les pieds de page.

## Artefacts locaux, volontairement exclus de Git

- `output/python-from-zero-to-code.pdf`
- `output/playwright/slides/01.png` à `43.png`
- `output/playwright/contact-sheet-fr.png`
- `output/playwright/reaffectation.png`
- `output/playwright/condition-fausse.png`
- `output/playwright/atelier-fr-dev.png`
- `output/playwright/visual-report.json`
- `output/playwright/pdf-fr-contact-sheet.png`

## Limites conservées

Voir README.md et DEPENDENCY-AUDIT.md. L’audit amont existant signale quatre alertes élevées et quatre faibles dans les outils Slidev ; aucune migration majeure automatique n’a été appliquée. Les traces techniques natives de Python sont authentiques, avec des explications françaises. Les hôtes non isolés utilisent les entrées prédéfinies. Un arrêt abandonne volontairement l’état du moteur. La validation des défis contrôle la sortie de l’exemple, pas toutes les implémentations possibles.
