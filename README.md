# Python — De zéro au code

Un atelier interactif de 43 diapositives, en français, pour débutants absolus. Le cours associe schémas vectoriels animés, exemples modifiables, défis guidés et véritable Python dans le navigateur. Le mini-projet final est un quiz jouable dans la présentation.

## Démarrer

Prérequis : Node.js 22.12 ou supérieur (Node 24 conseillé) et npm.

```bash
npm install
npm run dev
```

Ouvrir **http://localhost:3030** ou l’adresse indiquée dans le terminal. Utiliser les flèches pour naviguer, hors de l’éditeur. Dans un atelier : **Exécuter** ou **Ctrl / ⌘ + Entrée**. Le premier démarrage de Python prend quelques secondes. Aucune installation Python ni aucun serveur Python ne sont nécessaires.

## Commandes

```bash
npm run typecheck       # vérification TypeScript
npm run test:unit       # tests unitaires
npm run build           # site statique dans dist/
npx playwright install chromium
npm run test:browser    # tests sur le site compilé, port 4173
npm run test            # tests unitaires et navigateur
npm run export          # PDF dans output/python-from-zero-to-code.pdf
npm run preview         # site compilé : http://localhost:4173
```

Compiler avant les tests navigateur et avant `preview`. Les captures et le bilan de débordement sont dans `output/playwright/`. Le PDF présente le code complet, des sorties d’exemple clairement identifiées et des schémas statiques. Les objectifs des défis sont distingués de la sortie du code initial.

## Architecture conservée et améliorée

- `slides.md` importe les neuf fichiers de `pages/`. Le contenu et les notes du présentateur sont en français.
- `layouts/` organise les compositions et les emplacements nommés du cours.
- `components/python/` sépare l’éditeur CodeMirror, la sortie, la saisie et les défis.
- `composables/usePython.ts` partage un worker : démarrage différé, messages typés, annulation et délai maximal.
- `workers/python.worker.ts` exécute réellement Python avec Pyodide. Chaque exemple utilise un espace de noms neuf, sauf demande explicite de persistance.
- `components/animations/ConceptScene.vue` rassemble les schémas SVG pilotables. Les textes restent vectoriels ; aucune texture ne contient de texte pédagogique.
- `ChapterScene.vue` et `useThreeScene.ts` réservent Three.js aux chapitres. Le canvas est dimensionné à sa taille réellement projetée, avec anticrénelage et ratio de pixels plafonné à 2.
- `styles/` centralise les couleurs, les espacements, la typographie et le thème sombre de l’atelier. Shiki colore les exemples statiques ; CodeMirror colore le code éditable.

## Saisie, arrêt et fonctionnement hors ligne

L’installation lance `npm run runtime` : les fichiers Pyodide sont copiés dans `public/pyodide/`. Relancer cette commande si les fichiers manquent. Les binaires ne sont pas versionnés.

`input()` utilise une vraie entrée Python. Sur un serveur isolé, une boîte de saisie transmet la réponse au worker avec SharedArrayBuffer et Atomics. Les serveurs de développement et de consultation fournissent :

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

Utiliser localhost ou HTTPS. Sans ces en-têtes, Python lit les **réponses prédéfinies**, une par ligne, réglables dans **Entrées du programme**. Le délai d’exécution est suspendu pendant une saisie interactive. **Arrêter**, le délai maximal ou le départ de la diapositive interrompent le worker ; le lancement suivant recrée Python.

Pour présenter hors ligne : installer les dépendances une première fois, compiler, couper Internet et lancer `npm run preview`. Les polices, logos et fichiers Python sont locaux. Ne pas ouvrir `dist/index.html` avec `file://`. Les liens de ressources externes nécessitent Internet.

## Visuels et accessibilité

Le logo officiel Python et les logos technologiques sont conservés, sans modification de leurs proportions ni de leurs couleurs. Sources et licences : `media/SOURCES.md`, également copié dans `dist/licenses/`. Aucune image n’est générée par IA. Les SVG sont des schémas techniques originaux, pas des illustrations de marque.

Les schémas disposent d’étapes, de légendes et de commandes au clavier. Les animations s’arrêtent sur une composition stable, respectent la préférence de mouvement réduit et se mettent en pause hors de leur diapositive. Les ressources Three.js et GSAP sont libérées. Sans WebGL, le décor des chapitres a un repli SVG ; le contenu pédagogique n’en dépend pas.

## Limites connues

Les éditeurs défilent pour les exemples longs. La validation des défis compare la sortie réelle au résultat visé ; elle ne prouve pas la validité de toutes les implémentations possibles. Les traces techniques natives de Python restent dans leur langue d’origine, accompagnées d’explications pédagogiques françaises.

Les programmes de l’atelier doivent être de confiance : un worker garde l’interface réactive mais ne constitue pas un bac à sable de sécurité pour du code hostile. La sortie est limitée à 500 lignes et chaque réponse à 64 Kio. Voir `docs/DEPENDENCY-AUDIT.md` pour les alertes de dépendances amont et `docs/VALIDATION.md` pour les vérifications réellement effectuées.
