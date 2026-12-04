# Microsoft — Au-delà de la technologie

Une expérience académique de management en français : douze scènes immersives, cinq chapitres et un environnement Three.js original. Les textes affichés, les titres et les libellés des références sont en français ; les marques et noms de produits sont conservés.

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

Ajouter `?no3d` à l’URL permet de vérifier explicitement le mode de repli. Le portrait de Bill Gates est intégré localement ; ceux de Paul Allen et Satya Nadella proviennent de sources externes et possèdent un état de repli lorsque le réseau est indisponible. L’ambiance sonore est synthétisée localement et ne démarre qu’après une action volontaire.

## Contenu et sources

Les chiffres présentés se rapportent à **FY2025, exercice clos le 30 juin 2025**. Ils ne sont pas présentés comme les derniers résultats disponibles. Le jalon 2026 et les horizons futurs sont des perspectives académiques ; ils ne contiennent aucune prévision financière. Le SWOT, les implications managériales et le schéma organisationnel sont explicitement pédagogiques.

Les quinze références sont accessibles depuis l’icône livre, à côté du mode présentation. Les sources principales comprennent le [rapport annuel 2025](https://www.microsoft.com/investor/reports/ar25/), les [mission et valeurs](https://www.microsoft.com/en-us/about), la [biographie officielle de Satya Nadella](https://news.microsoft.com/source/exec/satya-nadella/), les annonces historiques et les pages officielles des produits.

Crédits photographiques :

- Satya Nadella : Brian Smale / Microsoft, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [source](https://news.microsoft.com/source/exec/satya-nadella/).
- Bill Gates : portrait fourni pour cette présentation, conservé dans `microsoft-experience/public/images/bill-gates.jpg`.
- Paul Allen : Miles Harris, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), [source](https://commons.wikimedia.org/wiki/File:Paul_G._Allen.jpg).

Les portraits sont recadrés et présentés en niveaux de gris par CSS. Les licences des photographies demeurent applicables aux adaptations. Les marques appartiennent à leurs propriétaires. Ce projet est indépendant de Microsoft. La direction artistique est originale et s’inspire des principes d’interaction de [Shader](https://www.shader.se/).

## Vérification

`test:components` monte la véritable application dans JSDOM et vérifie les interactions, les douze scènes, les panneaux, le clavier et le mode de repli. Il ne valide pas le rendu GPU ni la mise en page.

`test:e2e` démarre un serveur de production temporaire, lance Chrome ou Edge en mode headless et vérifie les douze ancres, les interactions, le mode présentation, les débordements à 768/390/320 px et les erreurs console. Les captures et rapports sont écrits dans `microsoft-experience/artifacts/`. Définir `CHROME_PATH` pour utiliser un exécutable particulier, ou `BROWSER_CDP_URL` pour un navigateur de test déjà lancé. Sur Linux, installer Chromium ou fournir ce chemin.

Vérification du 3 décembre 2026 : compilation TypeScript/Vite réussie et 25 tests de composants réussis, dont un contrôle vérifiant que le mode léger ne charge pas le module 3D. Les fichiers référencés par la page de production ont également été contrôlés. Le moteur 3D est maintenant séparé du chargement initial ; son fichier reste volumineux (environ 919 ko, 253 ko gzip), ce qui produit un avertissement Vite sans bloquer la compilation.

Dans cet environnement, le lancement de Chrome est bloqué par une restriction de processus Windows (`spawn EPERM`). La validation visuelle et GPU reste donc à exécuter dans un navigateur autorisé. Une installation isolée depuis le lockfile a également été tentée : les scripts d'installation de dépendances sont bloqués par cette restriction. La compilation a été validée avec les dépendances déjà présentes. Aucun déploiement Vercel n'a été exécuté dans cette session.

## Publier sur Vercel

L'application autonome se trouve dans **`microsoft-experience`**. Le `package.json` racine fournit uniquement des raccourcis pour travailler depuis le dépôt : il ne déclare aucun workspace et ne possède pas de lockfile. Vercel doit utiliser le dossier de l'application comme racine.

La configuration existante a été déplacée vers `microsoft-experience/vercel.json`. Elle conserve le routage de l'application et fixe les commandes relativement à ce dossier, sans `--prefix`.

| Réglage Vercel | Valeur exacte |
| --- | --- |
| Root Directory | `microsoft-experience` |
| Framework Preset | Vite |
| Node.js | 24.x |
| Install Command | `npm ci --include=dev --include=optional` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Variables d'environnement | Aucune requise |

### Mettre à jour le projet Vercel existant

1. Enregistrer les fichiers corrigés dans Git puis pousser le commit sur GitHub.
2. Dans le projet Vercel existant, ouvrir **Settings → Build and Deployment**.
3. Définir **Root Directory** à `microsoft-experience` et enregistrer. Ce paramètre du tableau de bord n'est pas modifiable par `vercel.json`.
4. Supprimer les anciennes surcharges ou les remplacer par les valeurs du tableau. Retirer notamment l'ancienne commande `npm ci --prefix microsoft-experience --include=dev` et l'ancien chemin de sortie `microsoft-experience/dist` : ils ne sont plus valables depuis la nouvelle racine.
5. Ouvrir le nouveau déploiement déclenché par le push. Si nécessaire, utiliser **Deployments → Create Deployment** et sélectionner `main` ou le SHA du nouveau commit.
6. Vérifier le commit dans **Source**. Le bouton **Redeploy** réutilise le commit de la tentative sélectionnée ; il ne prend pas automatiquement le code le plus récent.
7. Lors d'un redéploiement du bon commit, désactiver **Use existing Build Cache** si cette option est proposée.
8. Après l'état **Ready**, ouvrir l'URL publique, tester `/#strategie`, le mode présentation et `/?no3d`.

Ne pas recréer un projet Vercel si le projet existant est déjà relié au bon dépôt GitHub. Aucun déploiement ni aucune URL publique ne sont déclarés vérifiés tant que ce processus distant n'a pas réussi.

### Vérifications locales

Depuis la racine du dépôt :

```powershell
npm run test:install
npm run build
npm run test:components
```

Ou directement dans le dossier retenu pour Vercel :

```powershell
cd microsoft-experience
npm ci --include=dev --include=optional
npm run build
```

L'installation complète nécessite un accès au registre npm et l'exécution des scripts natifs des dépendances. Dans l'environnement agent, ces scripts et le navigateur ont rencontré la restriction Windows `spawn EPERM`. Les simulations d'installation Linux valident le lockfile et la résolution des dépendances ; elles ne constituent pas une compilation sous Linux.

### Comprendre le message npm

Les lignes `Enable running a command in the context of the configured workspaces`, `--workspaces` et `exited with 1` sont un extrait de l'aide et de la fin du journal. Elles n'indiquent pas, à elles seules, la cause initiale. Aucun conflit de workspace n'a été identifié dans les fichiers de ce dépôt.

Le lockfile contenait auparavant 71 dépendances optionnelles sans version, dont des binaires Linux. Elles ont été réparées sans changer les versions déjà verrouillées. `npm run test:install` contrôle ce défaut et les quatre binaires Linux nécessaires avant chaque compilation.

Si le nouveau déploiement échoue encore, relever les premières lignes `npm error`, le commit utilisé et la commande d'installation. Le diagnostic doit alors partir de cette erreur complète, et non de la liste d'options située à la fin du journal.

Le détail de l'analyse et des résultats effectivement exécutés est disponible dans [docs/VERCEL-DIAGNOSTIC.md](docs/VERCEL-DIAGNOSTIC.md).

Références officielles : [configuration du build Vercel](https://vercel.com/docs/builds/configure-a-build), [Vite sur Vercel](https://vercel.com/docs/frameworks/frontend/vite), [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/).
