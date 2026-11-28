# Formation Python — Club IA ENS Marrakech

Une présentation Slidev en français pour découvrir Python par l’observation, la prédiction et
l’expérimentation. Elle s’adresse aux débutants, sans prérequis de programmation. Les exemples,
défis guidés et le mini-projet de quiz suivent une progression introductive.

## Technologies

Le projet utilise Slidev, Vue 3, TypeScript, CodeMirror 6, Pyodide dans un Web Worker, GSAP et
Three.js pour les scènes de chapitre, UnoCSS, Shiki, Inter et JetBrains Mono. Le code Python des
ateliers s’exécute réellement dans le navigateur.

## Prérequis

- Node.js **22.22 ou supérieur** (Node.js 24 recommandé), conformément à la version de Slidev installée.
- npm **10 ou supérieur** recommandé. Le projet utilise un `package-lock.json` de format 3.
- Chromium installé avec Playwright uniquement pour les tests navigateur et l’export PDF.

## Installation

```bash
git clone <URL_DU_DEPOT>
cd <DOSSIER_DU_PROJET>
npm install
```

Le projet ne publie pas d’URL de dépôt dans cette documentation : remplacez le marqueur par
l’adresse fournie par l’équipe. `npm install` prépare également les fichiers Pyodide locaux.

## Ordre recommandé

1. `npm install` installe les dépendances et prépare le moteur Python local.
2. `npm run dev` suffit pour modifier et présenter le cours en développement ; il n’est pas
   nécessaire de compiler avant.
3. `npm run build` crée la version statique dans `dist/` pour la diffusion.
4. Après la compilation, `npm run preview` permet de vérifier cette version localement.

## Développement

```bash
npm run dev
```

Ouvrez l’adresse locale affichée par Slidev dans le terminal (par défaut
`http://localhost:3030`). Utilisez les flèches pour naviguer. Dans un atelier, lancez le code
avec **Exécuter** ou **Ctrl / ⌘ + Entrée**. Le premier démarrage de Python peut prendre quelques
secondes.

## Commandes

| Commande | Action |
| --- | --- |
| `npm run dev` | Démarrer la présentation en développement. |
| `npm run typecheck` | Vérifier les types TypeScript et Vue. |
| `npm run test:unit` | Lancer les tests unitaires. |
| `npm run build` | Compiler le site statique dans `dist/`. |
| `npm run test:browser` | Tester le site compilé avec Playwright sur le port 4173. |
| `npm run test` | Lancer les tests unitaires et navigateur. |
| `npm run export` | Exporter les diapositives en PDF dans `output/python-from-zero-to-code.pdf`. |
| `npm run preview` | Servir la compilation locale, notamment hors ligne. |
| `npm run runtime` | Copier les fichiers Pyodide installés vers `public/pyodide/`. |

L’export PDF nécessite Chromium. S’il n’est pas disponible, installez-le une fois avec
`npx playwright install chromium`. `npm run export` lance Slidev et Chromium, puis écrit le PDF
dans `output/`. Compilez le projet avant `npm run test:browser` ou `npm run preview`.

## Structure

- `slides.md` assemble la couverture et les neuf chapitres de `pages/`.
- `pages/` contient le contenu pédagogique et les notes du présentateur.
- `layouts/` définit les dispositions Slidev ; `components/layouts/` factorise leur structure commune.
- `components/python/` contient l’éditeur, la console, la saisie et les défis.
- `components/ui/` contient le pied de page et les logos de la couverture.
- `workers/python.worker.ts` exécute le vrai code Python avec Pyodide.
- `composables/usePython.ts` gère le worker partagé, les espaces de noms, l’arrêt et les délais.
- `components/animations/` et `composables/` portent les schémas SVG et les scènes de chapitre.
- `styles/` centralise les couleurs, la typographie, les composants et les animations.
- `snippets/` contient les exemples Python réutilisés dans les diapositives.
- `public/images/` contient les logos ENS Marrakech, Club IA et ETeams ; `public/logos/`
  contient le logo Python et les identités des outils étudiés. Les images sont affichées sans
  retouche, avec leurs proportions conservées. Les sources et statuts de licence connus sont
  consignés dans `media/SOURCES.md`.

## Modifier les diapositives

Modifiez le Markdown français dans le fichier de `pages/` concerné. `slides.md` garde l’ordre
du cours. Les layouts, composants Vue et tokens visuels sont partagés : privilégiez leur
amélioration à la création de variantes locales. Les exemples d’atelier sont exécutés par
Pyodide ; la version PDF affiche un code complet et des sorties d’exemple clairement identifiées.

## Terminal pédagogique

L’éditeur CodeMirror et la console affichent distinctement le code, la sortie standard, les
erreurs et les messages d’état. Pyodide tourne dans un Web Worker ; les espaces de noms sont
indépendants par défaut. `input()` prend en charge une saisie interactive avec
`SharedArrayBuffer` lorsque les en-têtes COOP/COEP sont présents. Sinon, le programme reçoit
les réponses prédéfinies indiquées dans l’atelier. **Arrêter**, le délai maximal et le changement
de diapositive interrompent l’exécution.

Le serveur de développement et `npm run preview` fournissent les en-têtes d’isolation
nécessaires. Utilisez `localhost` ou HTTPS. Le worker améliore la réactivité de l’interface,
mais ne constitue pas un bac à sable pour exécuter du code hostile.

## PDF et résolution des problèmes

L’export nécessite Chromium Playwright. Les contrôles interactifs sont remplacés par des
résumés imprimables et des états statiques. Si Pyodide ne démarre pas, vérifiez que
`public/pyodide/` contient les fichiers locaux ; au besoin, relancez `npm run runtime`. Pour
`input()` sans boîte de saisie, utilisez localhost/HTTPS avec les en-têtes COOP/COEP ou
renseignez les réponses prédéfinies. Ne lancez pas le PDF ou le serveur de prévisualisation
directement depuis `file://`.

Les vérifications et limites connues sont consignées dans `docs/VALIDATION.md` et `docs/DEPENDENCY-AUDIT.md`.
