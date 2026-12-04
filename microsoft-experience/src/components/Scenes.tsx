import { useState } from 'react';
import type { CSSProperties } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Mouse, Sparkles, ShieldCheck, Cloud, Network, Users, Layers3, Lightbulb, Globe2, Check, MessageCircle, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { chapters, milestones, orgNodes, products, swot } from '../data/content';
import { Eyebrow, MicrosoftMark, MiniVisual, SourceLink, SceneHeading, InsightPanel, ProductGlyph, Metric, PerspectiveAccordion } from './UI';

type SceneProps = { navigate: (indexOrId: number | string) => void };
export function Hero({ navigate }: SceneProps) {
  return <div className="hero-inner">
    <div className="hero-topline"><span>UNE ÉTUDE DE GESTION</span><span>1975 — 2026</span></div>
    <div className="hero-art-frame" aria-hidden="true"><span className="art-corner art-corner-start" /><span className="art-corner art-corner-end" /><span className="hero-art-label">UNE ICÔNE.<br />UNE AMBITION COLLECTIVE.</span><span className="hero-art-caption">CULTURE · STRATÉGIE · TRANSFORMATION</span></div>
    <div className="hero-copy">
      <div className="hero-brand reveal"><span className="tiny-line" />MICROSOFT</div>
      <h1 className="reveal">Au-delà de la<br /><span>technologie.</span></h1>
      <p className="hero-translation reveal">Une entreprise, une vision collective.</p>
      <p className="hero-description reveal">Derrière chaque innovation, une vision.<br />Derrière chaque transformation, des femmes et des hommes.</p>
      <div className="hero-presenters reveal" aria-label="Présentateurs">
        <span className="small-label">PRÉSENTÉ PAR</span>
        <ol><li>Abdelmounim Maani</li><li>Oussama Laqsour</li></ol>
      </div>
      <button className="primary-button hero-cta reveal" onClick={() => navigate('introduction')}>Entrer dans l’expérience <span className="round-icon"><Plus size={17} /></span></button>
    </div>
    <div className="hero-bottom">
      <button className="scroll-cue" onClick={() => navigate('introduction')}><Mouse size={20} strokeWidth={1.25} /><span>FAIRE DÉFILER POUR DÉCOUVRIR</span><span className="scroll-track"><i /></span></button>
      <div className="hero-disciplines"><span><i />Gestion</span><span><i />Direction</span><span><i />Innovation</span></div>
      <span className="hero-edition">12 SCÈNES · 5 CHAPITRES</span>
    </div>
  </div>;
}

export function Introduction() {
  return <div className="scene-inner intro-layout">
    <Eyebrow>LE POINT DE DÉPART</Eyebrow>
    <h2 className="editorial-title reveal">Plus qu’une<br />entreprise<br /><span>technologique.</span></h2>
    <div className="intro-context reveal"><span className="small-label">UN DEMI-SIÈCLE DE RÉINVENTION</span><p>Née en 1975 de la rencontre entre Bill Gates et Paul Allen, Microsoft a accompagné l’essor de l’informatique personnelle, puis développé ses activités dans les services d’informatique en nuage et l’intelligence artificielle.</p><p>Son évolution pose une question de gestion : comment renouveler une organisation à cette échelle ?</p><SourceLink index={2} /></div>
    <div className="central-question reveal"><span className="small-label">NOTRE PROBLÉMATIQUE</span><h3>Comment Microsoft a-t-elle transformé ses pratiques de gestion, sa stratégie et sa culture organisationnelle pour rester compétitive dans un environnement technologique en constante évolution ?</h3></div>
    <div className="parallax-band" aria-hidden="true"><span className="parallax-word">TOUJOURS EN MOUVEMENT.</span></div>
  </div>;
}

export function Contents({ navigate }: SceneProps) {
  return <div className="scene-inner contents-layout">
    <SceneHeading eyebrow="LE PARCOURS" title={<>Cinq dimensions.<br /><span>Une transformation.</span></>} description="Explorez les idées, les décisions et les dynamiques qui façonnent Microsoft." />
    <div className="chapter-list">{chapters.map(chapter => <button className="chapter-row reveal" key={chapter.id} style={{ '--chapter-color': chapter.color } as CSSProperties} onClick={() => navigate(chapter.id)}>
      <span className="chapter-number">{chapter.number}</span><MiniVisual type={chapter.shape} /><span className="chapter-text"><strong>{chapter.title}</strong><span>{chapter.description}</span></span><span className="chapter-open"><Plus size={23} strokeWidth={1} /></span>
    </button>)}</div>
    <div className="section-footnote"><span>UN REGARD ACADÉMIQUE, UNE EXPLORATION INTERACTIVE.</span><span>CHOISISSEZ VOTRE CHAPITRE</span></div>
  </div>;
}

export function Culture() {
  const [selected, setSelected] = useState(3);
  const milestone = milestones[selected];
  return <div className="scene-inner culture-layout">
    <Eyebrow color="#f35325">CULTURE & IDENTITÉ</Eyebrow>
    <div className="section-heading"><h2 className="reveal">Changer d’époque.<br /><span>Garder un cap.</span></h2><div className="mission-copy reveal"><span className="small-label">LA MISSION</span><p>Permettre à chaque personne et à chaque organisation de la planète de réaliser davantage.</p><SourceLink index={1} /></div></div>
    <div className="values-line reveal"><span>RESPECT</span><i /><span>INTÉGRITÉ</span><i /><span>RESPONSABILITÉ</span><span className="growth-tag"><Sparkles size={15} /> Esprit de développement</span></div>
    <div className="culture-principle reveal"><h3>Une culture qui apprend.</h3><p>L’<em>état d’esprit de développement</em> valorise l’apprentissage et l’expérimentation. Notre lecture : remettre en question ses certitudes aide à renouveler la stratégie, tout en conservant une mission et une identité communes.</p><SourceLink index={8} label="Culture et apprentissage · rapport 2015" /></div>
    <div className="timeline reveal" role="tablist" aria-label="Histoire de Microsoft">{milestones.map((item, index) => <button key={item.year} id={`year-${item.year}`} role="tab" aria-selected={selected === index} aria-controls="timeline-detail" tabIndex={selected === index ? 0 : -1} className={selected === index ? 'active' : ''} onClick={() => setSelected(index)} onKeyDown={event => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault();event.stopPropagation();const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + milestones.length) % milestones.length;setSelected(next);document.getElementById(`year-${milestones[next].year}`)?.focus(); } }}><span>{item.year}</span><i /></button>)}</div>
    <div className="timeline-detail" id="timeline-detail" role="tabpanel" aria-labelledby={`year-${milestone.year}`}>
      <AnimatePresence mode="wait"><motion.div key={selected} className="timeline-story" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .25 }}><span className="timeline-big-year">{milestone.year}</span><div><h3>{milestone.title}</h3><p>{milestone.text}</p><div className="management-insight"><span>LECTURE MANAGÉRIALE</span><p>{milestone.lesson}</p></div>{selected !== 5 ? <SourceLink index={milestone.source} /> : <span className="source-label">Perspective académique · horizon 2026</span>}</div></motion.div></AnimatePresence>
    </div>
  </div>;
}

const leaders = [
  { name: 'Bill Gates', role: 'COFONDATEUR', era: 'L’ambition entrepreneuriale', title: 'Voir le potentiel.<br />Construire un marché.', text: 'Avec Paul Allen, Bill Gates transforme une intuition sur le logiciel en projet d’entreprise. Cette histoire illustre la rencontre entre expertise, vision et capacité à saisir une opportunité.', principle: 'Vision · Exigence · Passage à l’échelle', image: '/images/bill-gates.jpg', credit: 'Portrait fourni pour cette présentation', source: 2 },
  { name: 'Paul Allen', role: 'COFONDATEUR', era: 'L’intuition de l’innovation', title: 'Repérer la rupture.<br />Rendre l’idée possible.', text: 'La complémentarité des fondateurs rappelle que l’entrepreneuriat est aussi une construction collective. L’exploration technique et la compréhension des usages se renforcent.', principle: 'Curiosité · Complémentarité · Exploration', image: 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Paul_G._Allen.jpg', credit: 'Miles Harris · CC BY-SA 3.0', source: 2 },
  { name: 'Satya Nadella', role: 'DIRECTEUR GÉNÉRAL DEPUIS 2014', era: 'La direction du renouveau', title: 'Faire grandir les idées.<br />Et les personnes.', text: 'Nadella place l’apprentissage au cœur du renouvellement culturel. L’empathie, l’écoute du client et la collaboration deviennent des repères pour accompagner la stratégie d’informatique en nuage et d’intelligence artificielle.', principle: 'Empathie · Apprentissage · Collaboration', image: 'https://news.microsoft.com/source/wp-content/uploads/2024/07/MS-Exec-Nadella-Satya-2017-08-31-22-2-455x683.jpg', credit: 'Brian Smale / Microsoft · CC BY-SA 4.0', source: 5 },
];

export function Leadership() {
  const [selected, setSelected] = useState(2);
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const leader = leaders[selected];
  return <div className="scene-inner leadership-layout">
    <div className="leadership-copy"><Eyebrow color="#81bc06">ENTREPRENDRE & DIRIGER</Eyebrow><span className="small-label reveal">{leader.era}</span>
      <AnimatePresence mode="wait"><motion.div key={selected} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .25 }}><h2>{leader.title.split('<br />').map((line, index) => <span className="leader-title-line" key={line}>{index > 0 && <br />}{line}</span>)}</h2><p className="body-copy">{leader.text}</p><div className="leadership-principle">{leader.principle}</div><SourceLink index={leader.source} /></motion.div></AnimatePresence>
      <div className="leader-selector reveal" role="group" aria-label="Explorer les dirigeants">{leaders.map((person, index) => <button key={person.name} onClick={() => setSelected(index)} aria-pressed={selected === index} className={selected === index ? 'active' : ''}><span>{person.name}</span><small>{index < 2 ? '1975 · FONDATEUR' : '2014 · RENOUVEAU'}</small></button>)}</div>
      <p className="continuity-note">Une continuité historique : Steve Ballmer dirige l’entreprise de 2000 à 2014, entre les mandats de Gates et Nadella.</p>
    </div>
    <div className="portrait-stage reveal"><div className="portrait-frame"><AnimatePresence mode="wait"><motion.div key={leader.name} className="portrait-image" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .5 }}>
      {failedImages.includes(leader.image) ? <div className="portrait-fallback"><Users size={80} strokeWidth={.6} /><span>{leader.name}</span><small>Portrait indisponible hors connexion</small></div> : <img src={leader.image} alt={`Portrait de ${leader.name}`} loading="lazy" onError={() => setFailedImages(current => [...current, leader.image])} />}
    </motion.div></AnimatePresence><div className="portrait-caption"><span>{leader.role}</span><h3>{leader.name}</h3></div><div className="portrait-corner" /></div><span className="image-credit">{leader.credit}</span></div>
  </div>;
}

export function Strategy({ selected, onSelect }: { selected: number; onSelect: (index: number) => void }) {
  const product = products[selected];
  return <div className="scene-inner strategy-layout">
    <div className="strategy-copy"><Eyebrow>STRATÉGIE DE L’ENTREPRISE</Eyebrow><h2 className="reveal">Tout est<br /><span>connecté.</span></h2><p className="body-copy reveal">La force de Microsoft se lit dans les liens entre ses plateformes. Chaque activité enrichit un écosystème de clients, de partenaires et d’usages.</p>
      <div className="product-selector reveal" role="group" aria-label="Explorer les produits">{products.map((item, index) => <button key={item.name} aria-pressed={selected === index} onClick={() => onSelect(index)} style={{ '--product-color': item.color } as CSSProperties}><ProductGlyph index={index} /><span className="product-choice-name">{item.name}</span><Plus size={13} /></button>)}</div>
      <InsightPanel className="product-detail" accent={product.color}><AnimatePresence mode="wait"><motion.div key={selected} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .2 }}><span className="small-label" style={{ color: product.color }}>{product.category}</span><h3>{product.title}</h3><p>{product.text}</p><p className="product-management">{product.management}</p><span className="business-model">{product.model}</span></motion.div></AnimatePresence></InsightPanel><SourceLink index={9 + selected} label={`${product.name} · présentation officielle`} />
    </div><div className="orbit-instruction"><span className="interaction-target"><Plus size={19} /></span><span>UN ÉCOSYSTÈME À EXPLORER<br /><small>Sélectionnez un produit</small></span></div>
  </div>;
}

export function CloudAI() {
  const [layer, setLayer] = useState(0);
  const layers = [
    { icon: <Cloud />, name: 'L’infrastructure', title: 'La capacité avant la promesse.', text: 'Centres de données, calcul et stockage forment le socle. Le défi managérial : investir à temps sans perdre la maîtrise des coûts et de la fiabilité.' },
    { icon: <Network />, name: 'L’intelligence', title: 'Connecter modèles et besoins.', text: 'Les modèles et les données deviennent utiles lorsqu’ils répondent à un problème précis. La gouvernance des données et l’évaluation des résultats sont décisives.' },
    { icon: <Sparkles />, name: 'Les usages', title: 'L’adoption crée la valeur.', text: 'Copilot intègre l’IA au travail quotidien. La formation, la refonte des processus et le contrôle humain conditionnent les bénéfices.' },
  ];
  return <div className="scene-inner cloud-layout"><Eyebrow>INFORMATIQUE EN NUAGE & INTELLIGENCE ARTIFICIELLE</Eyebrow><h2 className="reveal">L’invisible.<br /><span>Devenu essentiel.</span></h2><p className="body-copy reveal">Une infrastructure mondiale. Une nouvelle manière de travailler. Et un même impératif : convertir l’innovation en valeur.</p>
    <div className="cloud-layer-tabs reveal" role="group" aria-label="Les trois niveaux de la transformation">{layers.map((item, index) => <button key={item.name} onClick={() => setLayer(index)} aria-pressed={layer === index}>{item.icon}<span>{item.name}</span></button>)}</div>
    <InsightPanel className="cloud-layer-detail"><h3>{layers[layer].title}</h3><p>{layers[layer].text}</p></InsightPanel>
    <div className="cloud-stat reveal"><Metric value="168,9" unit="Md$" label="Chiffre d’affaires Microsoft Cloud" detail="Exercice fiscal 2025 · +23 % sur un an" /><SourceLink /></div>
    <div className="network-legend"><i /><span>INFRASTRUCTURE × INTELLIGENCE × USAGES</span></div>
  </div>;
}

export function Organization() {
  const [node, setNode] = useState(0);
  const icons = [<Globe2 key="globe" />, <Layers3 key="layers" />, <Users key="users" />, <Network key="network" />];
  return <div className="scene-inner organisation-layout"><SceneHeading eyebrow="GESTION & ORGANISATION" color="#ffba08" title={<>L’intelligence<br /><span>est collective.</span></>} description="Une stratégie prend vie lorsque la vision, les talents et les équipes avancent ensemble." />
    <div className="org-layout reveal"><div className="org-diagram"><button className={`org-root ${node === 0 ? 'selected' : ''}`} onClick={() => setNode(0)} aria-pressed={node === 0}><MicrosoftMark /><span>Direction & gouvernance</span><Plus size={16} /></button><div className="org-connectors"><i /><i /><i /></div><div className="org-branches">{orgNodes.slice(1).map((item, index) => <button key={item.name} className={node === index + 1 ? 'selected' : ''} aria-pressed={node === index + 1} onClick={() => setNode(index + 1)}>{icons[index + 1]}<span>{item.name}</span><Plus size={14} /></button>)}</div><div className="collaboration-line"><span />COORDINATION TRANSVERSALE<span /></div><p className="diagram-note">Schéma pédagogique simplifié · ne constitue pas l’organigramme officiel</p></div>
      <InsightPanel className="org-detail" accent="#ffba08"><span className="org-detail-icon">{icons[node]}</span><AnimatePresence mode="wait"><motion.div key={node} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><h3>{orgNodes[node].name}</h3><p>{orgNodes[node].text}</p><div className="tags">{orgNodes[node].tags.map(tag => <span key={tag}>{tag}</span>)}</div></motion.div></AnimatePresence></InsightPanel>
    </div><div className="org-takeaway reveal"><Lightbulb size={22} strokeWidth={1.2} /><p><strong>Le rôle du responsable d’équipe évolue :</strong> donner du sens, développer les compétences et faciliter la coopération.</p><SourceLink label="Capital humain · rapport annuel 2025" /></div>
  </div>;
}

export function BusinessCase() {
  const [comparison, setComparison] = useState(50);
  return <div className="scene-inner case-layout"><SceneHeading eyebrow="ÉTUDE DE CAS" color="#7357ff" title={<>La transformation<br /><span>Satya Nadella.</span></>} description={<>Changer le cap ne suffit pas.<br />Il faut aussi changer la manière d’avancer.</>} />
    <div className="case-comparison reveal"><div className="comparison-layer comparison-before"><span className="small-label">L’HÉRITAGE · AVANT 2014</span><h3>Une logique<br />de produits.</h3><div className="comparison-lines"><span>Windows au centre de l’identité</span><span>Priorité historique aux licences</span><span>Coordination entre silos à améliorer</span></div><span className="comparison-word">SAVOIR</span></div><div className="comparison-layer comparison-after" style={{ clipPath: `inset(0 0 0 ${comparison}%)` }}><span className="small-label">LE RENOUVEAU · À PARTIR DE 2014</span><h3>Une logique<br />de plateformes.</h3><div className="comparison-lines"><span>Informatique en nuage et services connectés</span><span>Apprentissage et ouverture</span><span>Coopération et écoute client</span></div><span className="comparison-word">APPRENDRE</span></div><div className="comparison-divider" style={{ left: `${comparison}%` }}><span><ChevronLeft size={14} /><ChevronRight size={14} /></span></div><input className="comparison-range" type="range" min="0" max="100" value={comparison} onChange={event => setComparison(Number(event.target.value))} aria-label="Comparer les orientations avant et après 2014" /><span className="comparison-instruction">FAITES GLISSER POUR COMPARER</span></div>
    <div className="case-lessons reveal"><div><span className="small-label">LA DÉCISION</span><p>Réorienter les ressources vers l’informatique en nuage et ouvrir les plateformes.</p></div><div><span className="small-label">LE LEVIER CULTUREL</span><p>Passer d’une posture de certitude à une dynamique d’apprentissage.</p></div><div><span className="small-label">L’ENSEIGNEMENT</span><p>Aligner le modèle économique, les comportements et l’organisation.</p></div></div>
    <div className="case-evidence reveal"><Metric value="281,7" unit="Md$" label="Chiffre d’affaires · Exercice 2025" /><p>Un résultat collectif, dans un marché porteur. Il ne permet pas d’isoler l’effet de la direction. Les restructurations rappellent aussi le coût humain du changement.</p><div><SourceLink /><SourceLink index={7} label="Changement organisationnel · 2014" /></div></div>
    <p className="diagram-note">Comparaison pédagogique des orientations dominantes, sans supposer une rupture instantanée ni une causalité unique.</p>
  </div>;
}

export function SwotAnalysis({ selected, onSelect: setSelected }: { selected: number; onSelect: (index: number) => void }) {
  const item = swot[selected];
  return <div className="scene-inner swot-layout"><SceneHeading eyebrow="LE DIAGNOSTIC STRATÉGIQUE" title={<>Voir les forces.<br /><span>Penser les tensions.</span></>} description="Une grille de lecture pour relier les ressources de l’entreprise aux évolutions de son environnement." />
    <div className="swot-interaction reveal"><div className="swot-grid" role="group" aria-label="Sélectionner une dimension FFOM">{swot.map((area, index) => <button key={area.label} className={`swot-tile ${selected === index ? 'selected' : ''}`} style={{ '--swot-color': area.color } as CSSProperties} aria-pressed={selected === index} onClick={() => setSelected(index)}><span className="swot-scope">{index < 2 ? 'INTERNE' : 'EXTERNE'}</span><span className="swot-letter">{area.letter}</span><span className="swot-label">{area.label}</span><Plus size={18} /></button>)}</div>
      <InsightPanel className="swot-detail" accent={item.color}><AnimatePresence mode="wait"><motion.div key={selected} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: .2 }}><span className="small-label" style={{ color: item.color }}>{item.label.toLocaleUpperCase('fr-FR')} · {selected < 2 ? 'DIAGNOSTIC INTERNE' : 'DIAGNOSTIC EXTERNE'}</span><h3>{item.title}</h3><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul><div className="swot-implication"><span className="small-label">IMPLICATION MANAGÉRIALE</span><p>{item.implication}</p></div></motion.div></AnimatePresence></InsightPanel>
    </div><div className="section-footnote"><span>ANALYSE ACADÉMIQUE · NON OFFICIELLE</span><SourceLink label="Fondements : activités et facteurs de risque" /></div>
  </div>;
}

export function Future() {
  const [horizon, setHorizon] = useState(0);
  const horizons = [
    { icon: <Sparkles />, label: 'Réinventer le travail', title: 'L’IA au service de l’autonomie.', text: 'L’enjeu dépasse la diffusion d’outils : il s’agit de redessiner les processus, former les équipes et évaluer les effets sur le travail.', question: 'Comment mesurer le progrès au-delà du temps gagné ?' },
    { icon: <ShieldCheck />, label: 'Mériter la confiance', title: 'La responsabilité comme fondation.', text: 'Cybersécurité, protection des données et supervision humaine doivent accompagner l’innovation. La confiance se construit dans les décisions quotidiennes.', question: 'Qui répond des décisions prises avec une IA ?' },
    { icon: <Globe2 />, label: 'Créer une valeur durable', title: 'Grandir dans un monde contraint.', text: 'La concurrence et les besoins énergétiques de l’informatique en nuage imposent de nouveaux arbitrages. La performance doit intégrer la soutenabilité et l’utilité sociale.', question: 'Comment concilier croissance numérique et limites physiques ?' },
  ];
  return <div className="scene-inner future-layout"><Eyebrow>FUTUR & PERSPECTIVES</Eyebrow><h2 className="reveal">Le prochain chapitre<br /><span>reste à écrire.</span></h2><p className="body-copy reveal">Trois horizons pour penser la suite.<br />Trois responsabilités pour la gestion.</p><PerspectiveAccordion items={horizons} selected={horizon} onSelect={index => setHorizon(current => current === index ? -1 : index)} /><span className="source-label">Pistes d’analyse · aucune prévision chiffrée</span><SourceLink label="Risques, innovation et engagements · rapport 2025" /></div>;
}

export function Finale({ navigate, onQuestions }: SceneProps & { onQuestions: () => void }) {
  return <div className="scene-inner finale-layout"><span className="small-label reveal">LA TECHNOLOGIE OUVRE DES POSSIBLES. LA GESTION LEUR DONNE UN SENS.</span><div className="finale-message"><h2 className="reveal">Permettre à chacun,<br />à chaque organisation,<br /><span>de réaliser davantage.</span></h2><p className="reveal">Le progrès se construit ensemble.</p></div><div className="finale-actions reveal"><span>Merci.</span><button className="primary-button" onClick={onQuestions}><MessageCircle size={17} />Questions & échanges</button><button className="text-button" onClick={() => navigate(0)}>Revenir au début<RotateCcw size={16} /></button></div><div className="finale-footer"><span>MICROSOFT · ÉTUDE ACADÉMIQUE DE GESTION</span><span>UNE EXPLORATION INDÉPENDANTE · 2026</span><span><Check size={13} /> CONÇU POUR LA CURIOSITÉ</span></div></div>;
}
