import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen, ChevronLeft, ChevronRight, Expand, ExternalLink, FileText,
  Maximize2, Menu, Minimize2, Plus, Volume2, VolumeX, X,
} from 'lucide-react';
import { scenes } from '../data/content';
import { MicrosoftMark } from './UI';

type Navigate = (destination: number | string) => void;

type HeaderProps = {
  active: number;
  menuOpen: boolean;
  navigate: Navigate;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onAbout: () => void;
  onSources: () => void;
  onPresentation: () => void;
};

export function ExperienceHeader({
  active, menuOpen, navigate, onToggleMenu, onCloseMenu,
  onAbout, onSources, onPresentation,
}: HeaderProps) {
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const menu = document.getElementById('mobile-navigation');
    const focusTimer = setTimeout(() => menu?.querySelector('button')?.focus(), 50);
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const buttons = menu?.querySelectorAll<HTMLButtonElement>('button');
      if (!buttons?.length) return;
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        trigger.current?.focus();
      } else if (event.shiftKey && document.activeElement === trigger.current) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        trigger.current?.focus();
      } else if (!event.shiftKey && document.activeElement === trigger.current) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', trapFocus);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', trapFocus);
      trigger.current?.focus();
    };
  }, [menuOpen]);

  const open = (action: () => void) => { onCloseMenu(); action(); };

  return <>
    <header className="site-header select-none">
      <button className="brand" onClick={() => navigate(0)} aria-label="Microsoft — retour à l’accueil">
        <MicrosoftMark /><span>Microsoft</span><i />
        <small>ÉTUDE DE<br />MANAGEMENT</small>
      </button>
      <nav className="desktop-nav" aria-label="Navigation principale">
        <button onClick={() => navigate(0)} className={active < 2 ? 'active' : ''}>Accueil</button>
        <button onClick={() => navigate('chapitres')} className={active >= 2 ? 'active' : ''}>Chapitres</button>
        <button onClick={onAbout}>À propos</button>
      </nav>
      <button className="explore-button" onClick={() => navigate(active === 0 ? 'introduction' : 'chapitres')}>
        <span>Explorer l’expérience</span><span className="button-symbol"><Plus size={16} /></span>
      </button>
      <button ref={trigger} className="mobile-menu-button icon-button" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={onToggleMenu}>
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>
    </header>
    <AnimatePresence>
      {menuOpen && <motion.nav id="mobile-navigation" className="mobile-menu" aria-label="Navigation mobile" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} data-lenis-prevent>
        <span className="small-label">LE MANAGEMENT EN PERSPECTIVE</span>
        <span className="mobile-menu-word" aria-hidden="true">Explorer.</span>
        <button onClick={() => navigate(0)}>Accueil<Plus size={23} /></button>
        <button onClick={() => navigate('chapitres')}>Les chapitres<Plus size={23} /></button>
        <button onClick={() => open(onAbout)}>À propos<Plus size={23} /></button>
        <button onClick={() => open(onPresentation)}>Mode présentation<Expand size={23} /></button>
        <button className="menu-source-button" onClick={() => open(onSources)}>Sources & références<ExternalLink size={16} /></button>
      </motion.nav>}
    </AnimatePresence>
  </>;
}

export function SceneRail({ active, navigate }: { active: number; navigate: Navigate }) {
  return <nav className="scene-rail" aria-label="Navigation entre les scènes">
    {scenes.map((scene, index) => <button key={scene.id} aria-label={`Scène ${index + 1} : ${scene.name}`} aria-current={active === index ? 'step' : undefined} onClick={() => navigate(index)} className={active === index ? 'active' : ''}>
      <span className="rail-label">{scene.name}</span><i />
    </button>)}
  </nav>;
}

type ControlsProps = {
  active: number;
  presentation: boolean;
  sound: boolean;
  audioUnavailable: boolean;
  navigate: Navigate;
  onPresentation: () => void;
  onNotes: () => void;
  onSources: () => void;
  onSound: () => void;
};

export function ExperienceControls({
  active, presentation, sound, audioUnavailable, navigate,
  onPresentation, onNotes, onSources, onSound,
}: ControlsProps) {
  return <footer className="experience-controls">
    <div className="control-left">
      <button className={`presentation-toggle ${presentation ? 'active' : ''}`} onClick={onPresentation} aria-pressed={presentation} title="Mode présentation (P)">
        {presentation ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
        <span>{presentation ? 'Quitter la présentation' : 'Présenter'}</span><kbd>P</kbd>
      </button>
      <span className="control-divider" />
      <button className="control-icon" onClick={onNotes} aria-label="Notes de présentation (N)" title="Notes de présentation (N)"><FileText size={17} /><span>Notes</span></button>
      <button className="control-icon" onClick={onSources} aria-label="Sources et références" title="Sources et références"><BookOpen size={17} /><span>Sources</span></button>
    </div>
    <div className="scene-position" aria-live="polite">
      <span>{String(active + 1).padStart(2, '0')}</span><span className="position-separator">/</span><span>12</span>
      <span className="position-track" aria-hidden="true"><i style={{ transform: `scaleX(${(active + 1) / scenes.length})` }} /></span>
      <span className="current-chapter">{scenes[active].chapter}</span>
    </div>
    {presentation ? <div className="presentation-navigation">
      <button className="icon-button" disabled={active === 0} onClick={() => navigate(active - 1)} aria-label="Scène précédente"><ChevronLeft size={20} /></button>
      <span>{String(active + 1).padStart(2, '0')} <i>/ 12</i></span>
      <button className="icon-button" disabled={active === 11} onClick={() => navigate(active + 1)} aria-label="Scène suivante"><ChevronRight size={20} /></button>
    </div> : <button className={`sound-toggle ${sound ? 'active' : ''}`} onClick={onSound} aria-pressed={sound} aria-label={sound ? 'Désactiver l’ambiance sonore' : 'Activer l’ambiance sonore'}>
      {sound ? <Volume2 size={17} /> : <VolumeX size={17} />}
      <span>{audioUnavailable ? 'SON INDISPONIBLE' : sound ? 'AMBIANCE ACTIVÉE' : 'AMBIANCE SONORE'}</span>
      <span className="sound-bars" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <i key={i} style={{ animationDelay: `${i * .12}s` }} />)}</span>
    </button>}
  </footer>;
}
