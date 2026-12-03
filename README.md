# Microsoft — Beyond Technology

Une expérience académique de management en français : douze scènes immersives, cinq chapitres et un environnement Three.js original. Les titres de marque demandés à l’ouverture et à la conclusion sont conservés en anglais.

## Lancer le projet

Node.js 24.x est utilisé pour les vérifications et configuré pour Vercel.

```powershell
npm --prefix microsoft-experience ci
npm run dev
```

Ouvrir l’adresse locale affichée par Vite. Les commandes à la racine délèguent à l’application dans `microsoft-experience/`.

```powershell
npm run build
npm run preview
npm run test:components
npm run test:e2e
```

La sortie de production se trouve dans `microsoft-experience/dist/`. Elle peut être servie par n’importe quel hébergement statique.

## Parcours

1. Introduction cinématique avec logo Microsoft en géométrie 3D.
2. Évolution de l’entreprise et problématique de management.
3. Sommaire interactif des cinq chapitres.
4. Identité, mission, valeurs et frise chronologique 1975–2026.
5. Profils de Bill Gates, Paul Allen et Satya Nadella.
6. Écosystème de six produits avec analyses de management.
7. Cloud, intelligence artificielle et adoption.
8. Schéma pédagogique de coordination organisationnelle.
9. Transformation Nadella avec comparaison avant/après.
10. Diagnostic SWOT interactif.
11. Perspectives : travail, confiance et valeur durable.
12. Conclusion, questions et retour au début.

## Présenter en classe

| Commande | Action |
| --- | --- |
| `P` | Entrer/quitter le mode présentation et demander le plein écran |
| `←` / `→` | Scène précédente/suivante |
| `Page précédente` / `Page suivante` | Scène précédente/suivante |
| `↑` / `↓` / `Espace` | Navigation supplémentaire en mode présentation |
| `Début` / `Fin` | Première/dernière scène en mode présentation |
| `N` | Notes de la scène active |
| `Échap` | Fermer un panneau ou quitter la présentation |

Le mode présentation affiche une scène à la fois. Les scènes longues restent défilables pour préserver la lisibilité, notamment sur mobile. Les flèches dans la frise et dans le curseur de comparaison conservent leurs fonctions natives. Si le navigateur refuse le plein écran, le mode présentation fonctionne dans la fenêtre.

## Architecture

```text
microsoft-experience/
  src/
    App.tsx                     navigation, présentation et panneaux
    components/
      ExperienceChrome.tsx      navigation, menu mobile et commandes
      World.tsx                 scène R3F, géométries et éclairage
      Scenes.tsx                les douze scènes documentaires
      UI.tsx                    composants partagés accessibles
    data/content.ts             contenus, notes et références
    hooks/useExperience.ts      Lenis, GSAP, clavier et ambiance
    styles.css                  direction artistique et responsive
  scripts/
    verify-dom.cjs              tests d’interaction des composants
    verify.mjs                  tests navigateur et captures
```

React 18, TypeScript, Vite, Three.js, React Three Fiber, Drei, GSAP/ScrollTrigger, Framer Motion, Lenis, Tailwind CSS et Lucide React.

Le moteur 3D est chargé à la demande et ne fait pas partie des modules préchargés avec la page. Le mode `?no3d` utilise directement une composition CSS sans télécharger Three.js. Une erreur de chargement de la 3D conserve la présentation et cette composition de repli. Une seule scène WebGL persistante est utilisée ; l’éclairage d’environnement est calculé une fois, le ratio de pixels est plafonné et les particules partagent une géométrie. Le mode de mouvement réduit utilise un rendu à la demande. Aucun modèle 3D externe ni HDR distant n’est nécessaire. Une composition CSS permet de conserver le parcours sans WebGL ou après une perte de contexte.

Ajouter `?no3d` à l’URL permet de vérifier explicitement le mode de repli. Les portraits proviennent de sources externes et possèdent un état de repli lorsque le réseau est indisponible. L’ambiance sonore est synthétisée localement et ne démarre qu’après une action volontaire.

## Contenu et sources

Les chiffres présentés se rapportent à **FY2025, exercice clos le 30 juin 2025**. Ils ne sont pas présentés comme les derniers résultats disponibles. Le jalon 2026 et les horizons futurs sont des perspectives académiques ; ils ne contiennent aucune prévision financière. Le SWOT, les implications managériales et le schéma organisationnel sont explicitement pédagogiques.

Les quinze références sont accessibles depuis l’icône livre, à côté du mode présentation. Les sources principales comprennent le [rapport annuel 2025](https://www.microsoft.com/investor/reports/ar25/), les [mission et valeurs](https://www.microsoft.com/en-us/about), la [biographie officielle de Satya Nadella](https://news.microsoft.com/source/exec/satya-nadella/), les annonces historiques et les pages officielles des produits.

Crédits photographiques :

- Satya Nadella : Brian Smale / Microsoft, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [source](https://news.microsoft.com/source/exec/satya-nadella/).
- Bill Gates : Simon Davis / DFID, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), [source](https://commons.wikimedia.org/wiki/File:Bill_Gates_June_2015.png).
- Paul Allen : Miles Harris, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), [source](https://commons.wikimedia.org/wiki/File:Paul_G._Allen.jpg).

Les portraits sont recadrés et présentés en niveaux de gris par CSS. Les licences des photographies demeurent applicables aux adaptations. Les marques appartiennent à leurs propriétaires. Ce projet est indépendant de Microsoft. La direction artistique est originale et s’inspire des principes d’interaction de [Shader](https://www.shader.se/).

## Vérification

`test:components` monte la véritable application dans JSDOM et vérifie les interactions, les douze scènes, les panneaux, le clavier et le mode de repli. Il ne valide pas le rendu GPU ni la mise en page.

`test:e2e` démarre un serveur de production temporaire, lance Chrome ou Edge en mode headless et vérifie les douze ancres, les interactions, le mode présentation, les débordements à 768/390/320 px et les erreurs console. Les captures et rapports sont écrits dans `microsoft-experience/artifacts/`. Définir `CHROME_PATH` pour utiliser un exécutable particulier, ou `BROWSER_CDP_URL` pour un navigateur de test déjà lancé. Sur Linux, installer Chromium ou fournir ce chemin.

Vérification du 3 décembre 2026 : compilation TypeScript/Vite réussie et 25 tests de composants réussis, dont un contrôle vérifiant que le mode léger ne charge pas le module 3D. Les fichiers référencés par la page de production ont également été contrôlés. Le moteur 3D est maintenant séparé du chargement initial ; son fichier reste volumineux (environ 919 ko, 253 ko gzip), ce qui produit un avertissement Vite sans bloquer la compilation.

Dans cet environnement, le lancement de Chrome est bloqué par une restriction de processus Windows (`spawn EPERM`). La validation visuelle et GPU reste donc à exécuter dans un navigateur autorisé. Une installation isolée depuis le lockfile a également été tentée : les scripts d'installation de dépendances sont bloqués par cette restriction. La compilation a été validée avec les dépendances déjà présentes. Aucun déploiement Vercel n'a été exécuté dans cette session.

## Publier sur Vercel

La configuration `vercel.json` à la racine prépare le déploiement du dépôt complet :

| Réglage Vercel | Valeur |
| --- | --- |
| Root Directory | Racine du dépôt (`./`) |
| Framework Preset | Vite |
| Node.js | 24.x |
| Install Command | `npm ci --prefix microsoft-experience --include=dev` |
| Build Command | `npm run build` |
| Output Directory | `microsoft-experience/dist` |

1. Enregistrer les changements avec Git et pousser le dépôt sur GitHub depuis votre terminal.
2. Dans Vercel, choisir **Add New → Project**, puis importer ce dépôt.
3. Conserver la racine du dépôt comme **Root Directory**. Les commandes sont fournies par `vercel.json` ; retirer les anciennes surcharges contradictoires dans les paramètres du projet.
4. Cliquer sur **Deploy**. Aucune variable d'environnement ni base de données n'est nécessaire.
5. Vérifier l'accueil, une ancre telle que `/#strategie`, le mode présentation et `/?no3d` sur l'URL publiée.

Ne pas sélectionner `microsoft-experience` comme Root Directory avec les chemins ci-dessus : ils sont relatifs à la racine du dépôt. La configuration impose l'installation dans le sous-dossier et utilise son lockfile pour des dépendances reproductibles. Les outils de compilation sont explicitement inclus. Une réécriture vers `index.html` prend en charge les accès directs à l'application.

Le fichier `.vercelignore` exclut les caches, dépendances locales, captures et compilations de l'envoi par la CLI. Les assets avec noms hachés sont produits par Vite ; ne pas modifier manuellement le dossier `dist`.

Références officielles : [Vite sur Vercel](https://vercel.com/docs/frameworks/frontend/vite), [configuration du projet](https://vercel.com/docs/project-configuration), [versions Node.js](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

### Correction de l'erreur npm ci sous Linux

Le lockfile contenait 71 dépendances optionnelles sans numéro de version, notamment les binaires Linux de Rollup, esbuild, Tailwind et Lightning CSS. Cette anomalie pouvait laisser fonctionner les dépendances déjà installées sous Windows tout en empêchant l'installation sur Vercel. Ces entrées ont été complétées à partir des métadonnées npm correspondant aux versions attendues ; les versions déjà verrouillées ont été conservées.

`npm run test:install` vérifie maintenant l'intégrité de ces entrées avant chaque compilation. La commande `npm ci` a également été validée en mode simulation avec la cible Linux x64/glibc. Cela vérifie le lockfile et la résolution des dépendances ; cela ne remplace pas une compilation exécutée sur un serveur Linux.

Après avoir poussé le commit de correction, créer un nouveau déploiement Vercel en désactivant **Use existing Build Cache**. Vérifier que le déploiement utilise ce nouveau commit et que **Root Directory** reste la racine du dépôt (`./`). Ne pas remplacer la commande d'installation par un `npm ci` sans le préfixe `microsoft-experience`, car le lockfile se trouve dans ce sous-dossier.
