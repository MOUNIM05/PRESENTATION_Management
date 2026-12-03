import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight, Plus, ExternalLink, Keyboard, Lightbulb } from 'lucide-react';
import { scenes, sources } from './data/content';
import { useAmbientSound, useExperience } from './hooks/useExperience';
import { Dialog, MicrosoftMark, PhotoCredits } from './components/UI';
import { ExperienceHeader, ExperienceControls, SceneRail } from './components/ExperienceChrome';
import { Hero, Introduction, Contents, Culture, Leadership, Strategy, CloudAI, Organization, BusinessCase, SwotAnalysis, Future, Finale } from './components/Scenes';

const World = lazy(() => import('./components/World'));
type Modal = 'about' | 'sources' | 'notes' | 'questions' | null;

export default function App() {
  const { active, presentation, reduced, navigate, togglePresentation, progress, scrollPercent, lenis } = useExperience();
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState<Modal>(null);
  const [ready, setReady] = useState(false);
  const [product, setProduct] = useState(2);
  const [swot, setSwot] = useState(0);
  const { sound, toggle: toggleSound, unavailable: audioUnavailable } = useAmbientSound();
  const loaderTimer = useRef<ReturnType<typeof setTimeout> | undefined>();
  const markReady = useCallback(() => { clearTimeout(loaderTimer.current);loaderTimer.current = setTimeout(() => setReady(true), 600); }, []);
  const closeModal = useCallback(() => setModal(null), []);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 7000);
    return () => { clearTimeout(timer);clearTimeout(loaderTimer.current); };
  }, []);

  useEffect(() => {
    if (modal || menuOpen) lenis.current?.stop();
    else lenis.current?.start();
    document.body.classList.toggle('dialog-open', Boolean(modal || menuOpen));
    return () => document.body.classList.remove('dialog-open');
  }, [modal, menuOpen, lenis]);

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('input, textarea, select, [role="tablist"]') || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'Escape') {
        if (modal) setModal(null);
        else if (menuOpen) setMenuOpen(false);
        else if (presentation) void togglePresentation();
        return;
      }
      if (modal || menuOpen) return;
      if (event.key.toLowerCase() === 'p') { event.preventDefault();void togglePresentation(); }
      if (event.key.toLowerCase() === 'n') { event.preventDefault();setModal('notes'); }
      const nextKeys = presentation ? ['ArrowRight', 'ArrowDown', 'PageDown', ' '] : ['ArrowRight', 'PageDown'];
      const previousKeys = presentation ? ['ArrowLeft', 'ArrowUp', 'PageUp'] : ['ArrowLeft', 'PageUp'];
      if (nextKeys.includes(event.key)) { if (event.key === ' ' && target?.closest('button, a')) return;event.preventDefault();navigate(active + 1); }
      if (previousKeys.includes(event.key)) {event.preventDefault();navigate(active - 1);}
      if (presentation && event.key === 'Home') {event.preventDefault();navigate(0);}
      if (presentation && event.key === 'End') {event.preventDefault();navigate(11);}
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [active, navigate, presentation, togglePresentation, modal, menuOpen]);

  useEffect(() => {
    const initial = scenes.findIndex(scene => `#${scene.id}` === location.hash);
    if (initial > 0) setTimeout(() => document.getElementById(scenes[initial].id)?.scrollIntoView({ behavior: 'instant' }), 100);
  }, []);

  const go = useCallback((id: number | string) => {navigate(id);setMenuOpen(false);}, [navigate]);
  const contents = useMemo(() => [
    <Hero key="hero" navigate={navigate} />, <Introduction key="intro" />, <Contents key="contents" navigate={navigate} />, <Culture key="culture" />, <Leadership key="leadership" />,
    <Strategy key="strategy" selected={product} onSelect={setProduct} />, <CloudAI key="cloud" />, <Organization key="org" />, <BusinessCase key="case" />, <SwotAnalysis key="swot" selected={swot} onSelect={setSwot} />, <Future key="future" />, <Finale key="finale" navigate={navigate} onQuestions={() => setModal('questions')} />,
  ], [navigate, product, swot]);
  const overallProgress = presentation ? (active + 1) / scenes.length : scrollPercent;

  return <MotionConfig reducedMotion="user"><div className={`experience ${presentation ? 'presentation' : ''} ${ready ? 'is-ready' : ''}`}>
    <a href="#main-content" className="skip-link">Aller au contenu</a>
    <div className="atmosphere" aria-hidden="true" /><div className="grain" aria-hidden="true" />
    <Suspense fallback={<div className="world-suspense" />}><World active={active} reduced={reduced} progress={progress} product={product} onProduct={setProduct} swot={swot} onSwot={setSwot} onReady={markReady} /></Suspense>
    <div className="scroll-progress" role="progressbar" aria-label="Progression dans l’expérience" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(overallProgress * 100)}><div style={{ transform: `scaleX(${overallProgress})` }} /></div>
    <ExperienceHeader active={active} menuOpen={menuOpen} navigate={go} onToggleMenu={() => setMenuOpen(value => !value)} onCloseMenu={() => setMenuOpen(false)} onAbout={() => setModal('about')} onSources={() => setModal('sources')} onPresentation={() => void togglePresentation()} />

    <main id="main-content" tabIndex={-1} className={presentation ? 'presentation-viewport' : ''}>
      {scenes.map((scene, index) => <section key={scene.id} id={scene.id} className={`scene scene-${index} ${index === active ? 'current-scene' : ''}`} data-active={index === active} aria-label={scene.name} aria-hidden={presentation && index !== active ? true : undefined}>{contents[index]}</section>)}
    </main>

    <SceneRail active={active} navigate={go} />
    <ExperienceControls active={active} presentation={presentation} sound={sound} audioUnavailable={audioUnavailable} navigate={navigate} onPresentation={() => void togglePresentation()} onNotes={() => setModal('notes')} onSources={() => setModal('sources')} onSound={() => void toggleSound()} />

    <Dialog open={modal === 'about'} title="Une entreprise. Un regard de management." onClose={closeModal}><p>Cette expérience académique indépendante étudie Microsoft à travers cinq dimensions : culture, leadership, stratégie, organisation et conduite du changement.</p><p>Les faits sont documentés par des sources institutionnelles. Les commentaires, le SWOT et les perspectives constituent une analyse pédagogique, sans affiliation avec Microsoft.</p><div className="about-period"><span className="small-label">PÉRIMÈTRE DE L’ÉTUDE</span><p>Histoire : 1975–2026 · Données financières : FY2025, exercice clos le 30 juin 2025. Le jalon 2026 présente une perspective, sans résultats prévisionnels.</p></div><div className="keyboard-guide"><Keyboard size={20} /><div><span><kbd>P</kbd> Présentation</span><span><kbd>N</kbd> Notes</span><span><kbd>←</kbd><kbd>→</kbd> Changer de scène</span><span><kbd>Échap</kbd> Fermer / quitter</span></div></div><button className="primary-button" onClick={() => setModal('sources')}>Consulter les références <BookOpen size={16} /></button></Dialog>
    <Dialog open={modal === 'sources'} title="Sources & références." onClose={closeModal}><p>Sources primaires utilisées pour documenter l’expérience. Les données financières sont présentées en dollars américains, sur l’exercice fiscal 2025.</p><div className="source-list">{sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer"><span className="source-org">{source.org}</span><strong>{source.title}<ExternalLink size={15} /></strong><p>{source.detail}</p></a>)}</div><PhotoCredits /><p className="source-credits">Direction créative originale, inspirée des principes immersifs de <a href="https://www.shader.se/" target="_blank" rel="noreferrer">Shader</a>. Les marques appartiennent à leurs détenteurs respectifs. Projet académique indépendant.</p></Dialog>
    <Dialog open={modal === 'notes'} title="Notes de présentation." aside onClose={closeModal}><span className="notes-chapter">SCÈNE {String(active + 1).padStart(2, '0')} / 12 · {scenes[active].chapter}</span><h3 className="notes-title">{scenes[active].name}</h3><p className="speaker-notes">{scenes[active].notes}</p><div className="notes-tip"><Lightbulb size={20} strokeWidth={1.4} /><p>Ces notes accompagnent l’oral. Fermez le panneau avec Échap pour revenir à l’expérience.</p></div><div className="notes-navigation"><button className="text-button" disabled={active === 0} onClick={() => navigate(active - 1)}><ChevronLeft size={16} />Précédente</button><button className="text-button" disabled={active === 11} onClick={() => navigate(active + 1)}>Suivante<ChevronRight size={16} /></button></div></Dialog>
    <Dialog open={modal === 'questions'} title="Et si la transformation commençait par une question ?" onClose={closeModal}><span className="small-label">QUESTIONS & ÉCHANGES</span><div className="discussion-questions"><p>Une culture d’apprentissage peut-elle se construire à très grande échelle ?</p><p>Comment évaluer la réussite d’une transformation au-delà des résultats financiers ?</p><p>Quels enseignements du cas Microsoft sont transférables à une autre organisation ?</p></div><p className="discussion-closing">À vous de poursuivre la réflexion.</p><button className="primary-button" onClick={() => {setModal(null);navigate('swot');}}>Revoir le diagnostic <Plus size={17} /></button></Dialog>

    <AnimatePresence>{!ready && <motion.div className="loading-screen" role="status" aria-label="Chargement de l’expérience" exit={{ opacity: 0 }} transition={{ duration: .65 }}><MicrosoftMark /><span className="loader-word">Microsoft</span><span className="loader-description">OUVERTURE DES POSSIBLES</span><div className="loader-line"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, ease: 'easeOut' }} /></div></motion.div>}</AnimatePresence>
  </div></MotionConfig>;
}

