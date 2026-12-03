import { useEffect, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, ExternalLink, BookOpen, Layers, Monitor, Cloud, Gamepad2, Linkedin, Sparkles, ChevronDown } from 'lucide-react';
import { sources } from '../data/content';

export function MicrosoftMark({ monochrome = false, className = '' }: { monochrome?: boolean; className?: string }) {
  return <span className={`microsoft-mark ${monochrome ? 'mono' : ''} ${className}`} aria-hidden="true"><i /><i /><i /><i /></span>;
}

export function Eyebrow({ children, color }: { children: ReactNode; color?: string }) {
  return <div className="eyebrow reveal" style={color ? { '--accent': color } as CSSProperties : undefined}><span />{children}</div>;
}

export function SourceLink({ index = 0, label }: { index?: number; label?: string }) {
  const source = sources[index];
  return <a className="source-link" href={source.url} target="_blank" rel="noreferrer"><BookOpen size={12} />{label ?? source.title}<ExternalLink size={11} /></a>;
}

export function SceneHeading({ eyebrow, title, description, color }: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  color?: string;
}) {
  return <div className="section-heading">
    <div className="heading-copy"><Eyebrow color={color}>{eyebrow}</Eyebrow><h2 className="reveal">{title}</h2></div>
    {description && <p className="reveal">{description}</p>}
  </div>;
}

export function InsightPanel({ children, className = '', accent }: {
  children: ReactNode;
  className?: string;
  accent?: string;
}) {
  return <div className={`insight-panel ${className}`} aria-live="polite" style={accent ? { '--panel-accent': accent } as CSSProperties : undefined}>{children}</div>;
}

export function ProductGlyph({ index }: { index: number }) {
  const Icon = [Layers, Monitor, Cloud, Gamepad2, Linkedin, Sparkles][index];
  return <span className="product-glyph" aria-hidden="true"><Icon size={19} strokeWidth={1.5} /></span>;
}

export function Metric({ value, unit, label, detail }: {
  value: string;
  unit?: string;
  label: string;
  detail?: string;
}) {
  return <div className="metric"><strong>{value}{unit && <span>{unit}</span>}</strong><span className="metric-label">{label}</span>{detail && <small>{detail}</small>}</div>;
}

type Perspective = { icon: ReactNode; label: string; title: string; text: string; question: string };

export function PerspectiveAccordion({ items, selected, onSelect }: {
  items: Perspective[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  const reduced = useReducedMotion();
  return <div className="horizon-selector reveal" role="group" aria-label="Explorer les perspectives">
    {items.map((item, index) => <div className={`horizon-item ${selected === index ? 'active' : ''}`} key={item.label}>
      <button id={`horizon-trigger-${index}`} onClick={() => onSelect(index)} aria-expanded={selected === index} aria-controls={`horizon-panel-${index}`}>
        <span className="horizon-icon">{item.icon}</span><span>{item.label}</span><ChevronDown size={18} />
      </button>
      <AnimatePresence initial={false}>
        {selected === index && <motion.div id={`horizon-panel-${index}`} className="horizon-panel" role="region" aria-labelledby={`horizon-trigger-${index}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : .28, ease: 'easeInOut' }}>
          <div className="horizon-detail" aria-live="polite"><h3>{item.title}</h3><p>{item.text}</p><blockquote>{item.question}</blockquote></div>
        </motion.div>}
      </AnimatePresence>
    </div>)}
  </div>;
}

export function Dialog({ open, title, children, onClose, aside = false }: { open: boolean; title: string; children: ReactNode; onClose: () => void; aside?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const timer = setTimeout(() => ref.current?.querySelector<HTMLButtonElement>('button')?.focus(), 50);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {event.stopPropagation();onClose();}
      if (event.key === 'Tab') {
        const items = ref.current?.querySelectorAll<HTMLElement>('button, a[href], input, [tabindex="0"]');
        if (!items?.length) return;
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {event.preventDefault();last.focus();}
        else if (!event.shiftKey && document.activeElement === last) {event.preventDefault();first.focus();}
      }
    };
    document.addEventListener('keydown', onKey, true);
    return () => {clearTimeout(timer);document.removeEventListener('keydown', onKey, true);previous?.focus();};
  }, [open, onClose]);
  return <AnimatePresence>{open && <motion.div className={`dialog-backdrop ${aside ? 'aside-backdrop' : ''}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
    <motion.div ref={ref} className={`dialog ${aside ? 'notes-dialog' : ''}`} role="dialog" aria-modal="true" aria-label={title} data-lenis-prevent onClick={event => event.stopPropagation()} initial={aside ? { x: 40 } : { y: 25, scale: .98 }} animate={{ x: 0, y: 0, scale: 1 }} exit={aside ? { x: 40 } : { y: 25, scale: .98 }}>
      <div className="dialog-heading"><span className="small-label">MICROSOFT · ÉTUDE DE MANAGEMENT</span><button className="icon-button" onClick={onClose} aria-label="Fermer"><X size={20} /></button></div>
      <h2>{title}</h2>{children}
    </motion.div>
  </motion.div>}</AnimatePresence>;
}

export function MiniVisual({ type }: { type: string }) {
  return <span className={`mini-visual visual-${type}`} aria-hidden="true">{Array.from({ length: type === 'network' ? 5 : 4 }, (_, i) => <i key={i} />)}</span>;
}

export function PhotoCredits() {
  return <div className="photo-credits"><span className="small-label">CRÉDITS PHOTOGRAPHIQUES</span><p>Satya Nadella : Brian Smale / Microsoft · <a href="https://news.microsoft.com/source/exec/satya-nadella/" target="_blank" rel="noreferrer">source</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>.</p><p>Bill Gates : Simon Davis / DFID · <a href="https://commons.wikimedia.org/wiki/File:Bill_Gates_June_2015.png" target="_blank" rel="noreferrer">source</a> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>.</p><p>Paul Allen : Miles Harris · <a href="https://commons.wikimedia.org/wiki/File:Paul_G._Allen.jpg" target="_blank" rel="noreferrer">source</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a>.</p><p>Traitement d’affichage : recadrage et niveaux de gris. Les licences des photographies sont conservées pour leurs adaptations.</p></div>;
}
