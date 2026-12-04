export const scenes = [
  { id: 'accueil', name: 'Au-delà de la technologie', chapter: 'OUVERTURE', notes: 'Introduire le sujet : Microsoft est étudié comme une organisation qui doit continuellement se transformer. Annoncer les trois fils conducteurs : gestion, direction et innovation.' },
  { id: 'introduction', name: 'Une entreprise en mouvement', chapter: 'INTRODUCTION', notes: 'Poser la problématique. Distinguer évolution technologique et transformation organisationnelle. Les chiffres de cette étude sont arrêtés à l’exercice fiscal 2025, clos le 30 juin 2025.' },
  { id: 'chapitres', name: 'Les cinq dimensions', chapter: 'LE PARCOURS', notes: 'Présenter le plan : identité, direction, stratégie, organisation, puis étude de cas. Chaque chapitre analyse une dimension du même processus de transformation.' },
  { id: 'culture', name: 'Culture & identité', chapter: 'CHAPITRE 01', notes: 'Parcourir les jalons de la frise. La culture ne se réduit pas aux valeurs affichées : elle se traduit dans les comportements, les arbitrages et les pratiques de collaboration. Le jalon 2026 est une perspective de recherche, pas un résultat annoncé.' },
  { id: 'leadership', name: 'Entreprendre & diriger', chapter: 'CHAPITRE 02', notes: 'Distinguer la vision entrepreneuriale des fondateurs et la conduite du changement par Nadella. La période Ballmer, entre Gates et Nadella, fait partie de la continuité historique. L’empathie et l’apprentissage sont ici des leviers de coordination.' },
  { id: 'strategie', name: 'Stratégie de l’entreprise', chapter: 'CHAPITRE 03', notes: 'Sélectionner les produits pour explorer les logiques économiques. Un écosystème associe revenus récurrents, complémentarités et effets de réseau. Les six produits ne représentent pas six segments comptables.' },
  { id: 'cloud-ia', name: 'Informatique en nuage & intelligence artificielle', chapter: 'ZOOM STRATÉGIQUE', notes: 'Expliquer le lien infrastructure–modèles–applications. Discuter le compromis entre investissement, adoption et rentabilité. Un chiffre d’affaires de l’informatique en nuage ne constitue pas à lui seul une mesure du rendement de l’IA.' },
  { id: 'organisation', name: 'Gestion & organisation', chapter: 'CHAPITRE 04', notes: 'Le schéma est une lecture pédagogique simplifiée, pas l’organigramme officiel de Microsoft. Examiner la coordination entre métiers, fonctions et équipes. Le développement des compétences soutient l’adaptation.' },
  { id: 'business-case', name: 'La transformation Nadella', chapter: 'CHAPITRE 05', notes: 'Utiliser le curseur pour comparer les orientations. Éviter une causalité simpliste : les performances résultent aussi du marché, des acquisitions, des investissements et du travail collectif. La transformation comporte des coûts humains, dont les restructurations annoncées en 2014.' },
  { id: 'swot', name: 'Le diagnostic stratégique', chapter: 'ANALYSE FFOM', notes: 'Distinguer interne et externe : forces/faiblesses décrivent l’entreprise ; opportunités/menaces décrivent son environnement. Cette matrice constitue notre analyse académique fondée sur les sources, et non une évaluation officielle.' },
  { id: 'perspectives', name: 'Construire la suite', chapter: 'PERSPECTIVES', notes: 'Les trois horizons sont des pistes d’analyse, pas des prévisions. Faire débattre l’auditoire : comment concilier vitesse d’innovation, sécurité, soutenabilité et confiance ?' },
  { id: 'conclusion', name: 'Le progrès est collectif', chapter: 'CONCLUSION', notes: 'Revenir à la problématique : aligner vision, culture et organisation rend le renouvellement stratégique possible. Ouvrir la discussion sur la transférabilité de ces enseignements à d’autres organisations.' },
];

export const chapters = [
  { number: '01', title: 'Culture & identité', description: 'Les fondations d’une entreprise qui apprend.', id: 'culture', color: '#f35325', shape: 'squares' },
  { number: '02', title: 'Entreprendre & diriger', description: 'De la vision des fondateurs à la conduite du changement.', id: 'leadership', color: '#81bc06', shape: 'rings' },
  { number: '03', title: 'Stratégie de l’entreprise', description: 'Un écosystème connecté, une ambition mondiale.', id: 'strategie', color: '#05a6f0', shape: 'orb' },
  { number: '04', title: 'Gestion & organisation', description: 'Faire travailler l’intelligence collective.', id: 'organisation', color: '#ffba08', shape: 'network' },
  { number: '05', title: 'Étude de cas & perspectives', description: 'Transformer une entreprise. Préparer la suite.', id: 'business-case', color: '#7357ff', shape: 'portal' },
];

export const milestones = [
  { year: '1975', title: 'L’intuition fondatrice.', text: 'Bill Gates et Paul Allen fondent Microsoft. Le logiciel devient le cœur d’un projet entrepreneurial.', lesson: 'Identifier une rupture et construire une proposition de valeur.', source: 2 },
  { year: '1985', title: 'Une fenêtre sur le monde.', text: 'La première version de Windows voit le jour. L’entreprise développe une plateforme pour l’informatique personnelle.', lesson: 'Faire de la plateforme un point de rencontre entre usages et partenaires.', source: 3 },
  { year: '2010', title: 'Le tournant de l’informatique en nuage.', text: 'Windows Azure entre en disponibilité commerciale. La logique de service complète la vente de licences.', lesson: 'Faire évoluer le modèle économique avant que l’ancien ne s’essouffle.', source: 4 },
  { year: '2014', title: 'Une nouvelle direction.', text: 'Satya Nadella devient directeur général. L’apprentissage et la coopération accompagnent le changement stratégique.', lesson: 'Aligner la culture sur une nouvelle ambition.', source: 5 },
  { year: '2023', title: 'L’IA entre dans le travail.', text: 'Microsoft présente Microsoft 365 Copilot, associant IA générative et applications de productivité.', lesson: 'Intégrer l’innovation dans les usages existants.', source: 6 },
  { year: '2026', title: 'Une question ouverte.', text: 'Notre perspective : transformer la diffusion de l’IA en valeur durable, sans sacrifier la confiance.', lesson: 'Arbitrer entre innovation, responsabilité et performance.', source: 0 },
];

export const products = [
  { name: 'Microsoft 365', short: '365', color: '#f46d47', category: 'PRODUCTIVITÉ', title: 'La valeur de la continuité.', text: 'Les abonnements et les services collaboratifs inscrivent la relation client dans la durée.', management: 'Enjeu : fidéliser, accompagner les usages et démontrer une valeur récurrente.', model: 'Abonnements · Entreprises et particuliers' },
  { name: 'Windows', short: 'W', color: '#00a8f3', category: 'PLATEFORME', title: 'La force d’un standard.', text: 'Windows relie utilisateurs, constructeurs et développeurs au sein d’un même environnement.', management: 'Enjeu : faire évoluer une plateforme mature tout en préservant sa compatibilité.', model: 'Licences · Écosystème partenaires' },
  { name: 'Azure', short: 'A', color: '#54c9ff', category: 'INFRASTRUCTURE', title: 'L’infrastructure de la transformation.', text: 'Les services d’informatique en nuage soutiennent les applications, les données et les projets d’intelligence artificielle.', management: 'Enjeu : équilibrer capacité, fiabilité, investissement et demande.', model: 'Consommation · Services d’informatique en nuage' },
  { name: 'Xbox', short: 'X', color: '#81bc06', category: 'DIVERTISSEMENT', title: 'Jouer l’écosystème.', text: 'Consoles, contenus et abonnements associent distribution, communautés et création de jeux.', management: 'Enjeu : coordonner studios, propriété intellectuelle et plateformes.', model: 'Contenus · Matériel · Abonnements' },
  { name: 'LinkedIn', short: 'in', color: '#5a9bf6', category: 'RÉSEAU PROFESSIONNEL', title: 'Le réseau crée la valeur.', text: 'Le réseau professionnel connecte les talents, les recruteurs, les annonceurs et les apprenants.', management: 'Enjeu : développer les effets de réseau tout en conservant la confiance.', model: 'Recrutement · Publicité · Offres payantes' },
  { name: 'Copilot', short: 'C', color: '#b698ff', category: 'INTELLIGENCE ARTIFICIELLE', title: 'Une nouvelle interface du travail.', text: 'L’IA générative s’intègre aux outils et aux processus de travail. L’adoption exige de nouveaux apprentissages.', management: 'Enjeu : transformer les capacités techniques en bénéfices observables.', model: 'Offres IA · Intégration aux applications' },
];

export const orgNodes = [
  { name: 'Direction & gouvernance', icon: 'lead', text: 'Fixer la direction, allouer les ressources et rendre compte. La gouvernance doit relier ambition, maîtrise des risques et responsabilité.', tags: ['Vision', 'Arbitrage', 'Responsabilité'] },
  { name: 'Métiers & produits', icon: 'product', text: 'Traduire la stratégie en propositions de valeur. Les équipes produits doivent coordonner expertise technique, besoins clients et résultats.', tags: ['Priorités', 'Clients', 'Exécution'] },
  { name: 'Talents & développement', icon: 'people', text: 'Recruter des compétences complémentaires et investir dans l’apprentissage. Le responsable d’équipe crée les conditions de la progression et de la coopération.', tags: ['Recrutement', 'Formation', 'Inclusion'] },
  { name: 'Équipes & collaboration', icon: 'team', text: 'Partager l’information, expérimenter et apprendre du retour client. L’autonomie exige des objectifs lisibles et des mécanismes de coordination.', tags: ['Autonomie', 'Retours d’expérience', 'Coopération'] },
];

export const swot = [
  { letter: 'F', label: 'Forces', color: '#00c8ff', title: 'Un système qui se renforce.', points: ['Complémentarité des plateformes et profondeur des relations entreprises.', 'Compétences, infrastructure d’informatique en nuage et capacités de financement.', 'Diversité des activités et revenus récurrents.'], implication: 'Mobiliser les complémentarités sans rendre l’offre inutilement complexe.' },
  { letter: 'F', label: 'Faiblesses', color: '#b194ff', title: 'La complexité a un coût.', points: ['Coordination difficile à l’échelle d’un groupe diversifié.', 'Investissements lourds et coûts d’exploitation de l’IA.', 'Héritage technique et complexité des offres.'], implication: 'Simplifier les interfaces entre équipes et mesurer la valeur créée.' },
  { letter: 'O', label: 'Opportunités', color: '#93d34a', title: 'Réinventer les usages.', points: ['Adoption de l’IA dans les processus métiers.', 'Transformation vers l’informatique en nuage et demande de cybersécurité.', 'Formation et outils d’accessibilité.'], implication: 'Accompagner le changement chez les clients autant que la technologie.' },
  { letter: 'M', label: 'Menaces', color: '#ff9570', title: 'La confiance se mérite.', points: ['Concurrence intense dans l’informatique en nuage et l’intelligence artificielle.', 'Cyberattaques, exigences réglementaires et risques de réputation.', 'Contraintes énergétiques et incertitude sur les rendements de l’IA.'], implication: 'Traiter sécurité, conformité et soutenabilité comme des choix stratégiques.' },
];

export const sources = [
  { title: 'Rapport annuel 2025', org: 'Microsoft · relations investisseurs', url: 'https://www.microsoft.com/investor/reports/ar25/', detail: 'Exercice clos le 30 juin 2025. Résultats, activités, risques et capital humain.' },
  { title: 'Mission et valeurs', org: 'Microsoft', url: 'https://www.microsoft.com/en-us/about', detail: 'Mission institutionnelle et valeurs : respect, intégrité, responsabilité.' },
  { title: 'L’histoire de Microsoft — 1975', org: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/shows/history/history-of-microsoft-1975', detail: 'Origines de l’entreprise et travail de Bill Gates et Paul Allen.' },
  { title: 'Les 25 ans de Windows', org: 'Microsoft · communauté', url: 'https://techcommunity.microsoft.com/blog/askds/happy-25th-birthday-windows-tomorrow/398717', detail: 'Lancement de Windows en novembre 1985.' },
  { title: 'Disponibilité générale de Windows Azure', org: 'Blog officiel de Microsoft', url: 'https://blogs.microsoft.com/blog/2010/02/01/windows-azure-general-availability/', detail: 'Disponibilité commerciale de Windows Azure en février 2010.' },
  { title: 'Satya Nadella — biographie', org: 'Microsoft Source', url: 'https://news.microsoft.com/source/exec/satya-nadella/', detail: 'Parcours et nomination à la direction générale en février 2014.' },
  { title: 'Présentation de Microsoft 365 Copilot', org: 'Blog Microsoft Copilot', url: 'https://www.microsoft.com/en-us/copilot/blog/2023/03/16/introducing-microsoft-365-copilot-a-whole-new-way-to-work/', detail: 'Annonce du 16 mars 2023.' },
  { title: 'Faire évoluer notre organisation et notre culture', org: 'Microsoft Source · 17 juillet 2014', url: 'https://news.microsoft.com/source/2014/07/17/starting-to-evolve-our-organization-and-culture/', detail: 'Simplification de l’organisation et restructuration annoncée en 2014.' },
  { title: 'Rapport annuel 2015', org: 'Microsoft · relations investisseurs', url: 'https://www.microsoft.com/investor/reports/ar15/', detail: 'Évolution du projet stratégique et place de l’état d’esprit de développement.' },
  { title: 'Microsoft 365', org: 'Microsoft · présentation officielle', url: 'https://www.microsoft.com/en-us/microsoft-365', detail: 'Applications, abonnements et services de productivité.' },
  { title: 'Windows', org: 'Microsoft · présentation officielle', url: 'https://www.microsoft.com/en-us/windows', detail: 'Plateforme Windows, usages et écosystème de PC.' },
  { title: 'Microsoft Azure', org: 'Microsoft · présentation officielle', url: 'https://azure.microsoft.com/en-us/', detail: 'Infrastructure, services d’informatique en nuage et intelligence artificielle.' },
  { title: 'Xbox', org: 'Xbox · présentation officielle', url: 'https://www.xbox.com/en-US/', detail: 'Jeux, consoles, contenus et services.' },
  { title: 'LinkedIn pour les entreprises', org: 'LinkedIn · présentation officielle', url: 'https://business.linkedin.com/', detail: 'Solutions de recrutement, publicité, vente et formation.' },
  { title: 'Microsoft Copilot', org: 'Microsoft · présentation officielle', url: 'https://www.microsoft.com/en-us/copilot', detail: 'Applications et usages de l’intelligence artificielle.' },
];
