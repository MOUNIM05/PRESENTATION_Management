# Diagnostic de publication Microsoft Experience

## Structure réellement présente

| Emplacement | Contenu | Utilisation |
| --- | --- | --- |
| `package.json` à la racine | Raccourcis `npm --prefix ... run ...` | Développement depuis le dépôt |
| `microsoft-experience/package.json` | React, Vite, TypeScript, 3D, scripts de compilation | Véritable application |
| `microsoft-experience/package-lock.json` | Verrouillage npm v3 et dépendances natives | Installation reproductible |
| `microsoft-experience/vercel.json` | Commandes relatives au dossier application | Configuration Vercel retenue |

Aucun des deux `package.json` ne déclare de workspace. La configuration npm locale n'active pas les workspaces. Aucun fichier `.npmrc` du dépôt n'ajoute de configuration contradictoire.

## Ce que l'erreur permet de conclure

La commande distante `npm ci --prefix microsoft-experience --include=dev` termine avec un code 1. Les lignes `--workspaces` transmises sont une partie de l'aide npm. Elles ne constituent pas un diagnostic de conflit de workspaces. Le premier message d'erreur du nouveau journal et les paramètres du projet distant ne sont pas accessibles depuis ce checkout : la cause exacte de la tentative distante persistante ne peut donc pas être affirmée.

Deux défauts ou risques ont été vérifiés localement :

- L'ancien lockfile contenait 71 entrées optionnelles sans version. La correction précédente les a complétées et le lockfile actuel passe son contrôle.
- L'ancienne commande dépendait du dossier courant. Lancée depuis le dossier de l'application, son préfixe cherche un deuxième sous-dossier `microsoft-experience` absent et échoue avec l'aide de `npm ci`. Ce comportement a été reproduit dans un répertoire de test isolé. Cela démontre la fragilité de la configuration précédente, sans prouver le dossier effectivement choisi dans le projet Vercel distant.

## Correction retenue

La configuration Vercel existante a été déplacée de la racine vers l'application. Les commandes utilisent désormais le même dossier que le `package.json`, le lockfile et Vite. Il reste un seul `vercel.json`.

| Paramètre | Valeur |
| --- | --- |
| Root Directory dans Vercel | `microsoft-experience` |
| Framework Preset | Vite |
| Install Command | `npm ci --include=dev --include=optional` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Node.js | 24.x |
| Variables d'environnement nécessaires | Aucune |

La valeur **Root Directory doit être changée dans les paramètres Vercel**. Le fichier JSON ne peut pas effectuer cette modification du tableau de bord. Les anciennes surcharges contenant `--prefix microsoft-experience` ou `microsoft-experience/dist` doivent également être retirées ou corrigées.

Le code React, les douze scènes, les animations, l'audio, les sources et le mode présentation ont été conservés. Aucun ajout de dépendance n'est nécessaire. Les imports relatifs des dix fichiers source TypeScript/TSX ont été résolus. Aucun accès à une API applicative ni variable `VITE_*` n'est requis pour le fonctionnement du site.

## Vérifications

- Contrôle du lockfile et des binaires Linux requis.
- Simulation `npm ci` Linux x64/glibc dans une copie isolée du dossier application, avec les scripts natifs désactivés : réussie. Ce test ne prétend pas installer/exécuter les binaires Linux sous Windows.
- `npm run build` exécuté depuis `microsoft-experience`, le dossier retenu pour Vercel : réussi, TypeScript et Vite terminent avec un code 0. Le fichier volumineux du moteur 3D produit un avertissement non bloquant.
- `npm run test:components` exécuté dans ce même dossier : 25 vérifications réussies, aucune erreur React ou de composant relevée.
- Le fichier `dist/index.html` et tous ses fichiers locaux référencés sont présents. Une seule configuration Vercel est conservée, dans l'application.
- Aucun test visuel/GPU réussi n'est revendiqué : la tentative navigateur précédente est bloquée par la restriction Windows `spawn EPERM`.

## Publication distante

Vercel CLI n'est présent ni dans le PATH, ni parmi les exécutables locaux, ni dans le dossier global npm. Aucun `.vercel/project.json` n'est présent à la racine ou dans l'application. Aucun déploiement distant n'a donc été lancé et aucune URL publique n'a pu être vérifiée.

Suivre les étapes du README pour mettre à jour le projet Vercel existant puis déployer le nouveau commit. Si le déploiement échoue encore avec ces valeurs, transmettre le premier message npm du nouveau journal, le commit et la commande réellement exécutée.

Références : [Root Directory et commandes Vercel](https://vercel.com/docs/builds/configure-a-build), [installation propre npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/).
