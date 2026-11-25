# Référence et analyse de la refonte

Référence inspectée : https://github.com/Ray-Man05/SVM-s3-presentation, commit `63c7cebc3a5ade545fe5d5aab0f2497b9e6a4623`. La copie locale a été réexaminée avant la refonte française.

Le projet de référence utilise Slidev 53, Vue 3 et Three.js. Ses dispositions media-text et figure-text exposent des emplacements de titre, de contenu et de figure. Ses démonstrations sont déterministes, pilotables par le présentateur et attentives au cycle de vie des scènes. Son CSS partage des couleurs sémantiques et des commandes cohérentes.

Le cours conserve ces principes : contenu Markdown séparé des interactions, dispositions réutilisables, progression contrôlée et ressources locales. Aucun contenu pédagogique ni asset de la référence n’est copié.

## Diagnostic du projet existant

- Les textes étaient dessinés dans des CanvasTexture de 512 × 256, puis réduits sur de petits objets : caractères peu nets et hiérarchie insuffisante.
- Les visualisations pédagogiques apparaissaient deux fois, sous forme 3D puis de flux 2D, sans bénéfice d’explication.
- La définition du canvas ignorait la taille projetée par la transformation de Slidev.
- Le thème de l’éditeur, les contrôles et les sorties manquaient d’unité ; les libellés et les notes étaient en anglais.
- Le moteur Python existant était déjà réel et partagé : il a été conservé, avec ses annulations, délais et entrées.

## Choix de refonte

Les concepts utilisent désormais une géométrie SVG avec textes nets, étapes numérotées, états sémantiques et transitions GSAP sobres. Le code d’une condition et son âge de démonstration sont synchronisés. La 3D reste un décor géométrique de chapitre, sans texture de texte ni post-traitement floutant.

L’atelier adopte un éditeur sombre, une coloration adaptée, un onglet main.py, une barre d’actions, un terminal distinct et des états français. Les invites input sont transmises explicitement à la boîte de saisie. Les notes, exemples, défis et documents utilisateur sont français.
