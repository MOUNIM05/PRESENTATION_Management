import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scenes } from '../data/content';

gsap.registerPlugin(ScrollTrigger);
gsap.ticker.lagSmoothing(0);

export function useExperience() {
  const [active, setActive] = useState(0);
  const [presentation, setPresentation] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const lenis = useRef<Lenis | null>(null);
  const progress = useRef(0);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const listener = () => setReduced(query.matches);
    query.addEventListener('change', listener);
    return () => query.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    if (presentation) return;
    const smooth = new Lenis({ duration: reduced ? 0 : 1.15, smoothWheel: !reduced, anchors: false });
    lenis.current = smooth;
    const onTick = (time: number) => smooth.raf(time * 1000);
    const onScroll = ({ progress: value }: { progress: number }) => {
      progress.current = value;
      setScrollPercent(value);
      ScrollTrigger.update();
    };
    smooth.on('scroll', onScroll);
    gsap.ticker.add(onTick);
    const context = gsap.context(() => {
      scenes.forEach((scene, index) => {
        ScrollTrigger.create({ trigger: `#${scene.id}`, start: 'top center', end: 'bottom center', onEnter: () => setActive(index), onEnterBack: () => setActive(index) });
      });
      if (!reduced) {
        gsap.utils.toArray<HTMLElement>('.reveal').forEach(element => {
          gsap.from(element, { y: 36, opacity: 0, duration: .85, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 94%', once: true } });
        });
        gsap.utils.toArray<HTMLElement>('.parallax-word').forEach(element => {
          gsap.to(element, { xPercent: -12, ease: 'none', scrollTrigger: { trigger: element.parentElement, scrub: 1, start: 'top bottom', end: 'bottom top' } });
        });
      }
    });
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => { window.clearTimeout(refresh); context.revert(); gsap.ticker.remove(onTick); smooth.destroy(); lenis.current = null; };
  }, [presentation, reduced]);

  const navigate = useCallback((indexOrId: number | string) => {
    const next = typeof indexOrId === 'number' ? Math.max(0, Math.min(scenes.length - 1, indexOrId)) : scenes.findIndex(scene => scene.id === indexOrId);
    if (next < 0) return;
    if (presentation) {setActive(next); document.querySelector('.presentation-viewport')?.scrollTo(0, 0);}
    else {
      const target = document.getElementById(scenes[next].id);
      if (target) {
        if (lenis.current) lenis.current.scrollTo(target, { duration: reduced ? 0 : 1.4, force: true });
        else target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
      }
    }
    history.replaceState(null, '', `#${scenes[next].id}`);
  }, [presentation, reduced]);

  const togglePresentation = useCallback(async () => {
    if (presentation) {
      setPresentation(false);
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
      requestAnimationFrame(() => document.getElementById(scenes[active].id)?.scrollIntoView({ behavior: 'instant' }));
    } else {
      setPresentation(true);
      if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen().catch(() => {});
    }
  }, [presentation, active]);

  useEffect(() => {
    document.body.classList.toggle('is-presenting', presentation);
    return () => document.body.classList.remove('is-presenting');
  }, [presentation]);

  useEffect(() => {
    let wasFullscreen = Boolean(document.fullscreenElement);
    const onFullscreen = () => {
      const isFullscreen = Boolean(document.fullscreenElement);
      if (wasFullscreen && !isFullscreen) {
        setPresentation(false);
        requestAnimationFrame(() => document.getElementById(scenes[active].id)?.scrollIntoView({ behavior: 'instant' }));
      }
      wasFullscreen = isFullscreen;
    };
    document.addEventListener('fullscreenchange', onFullscreen);
    return () => document.removeEventListener('fullscreenchange', onFullscreen);
  }, [active]);

  return { active, presentation, reduced, navigate, togglePresentation, progress, scrollPercent, lenis };
}

export function useAmbientSound() {
  const [sound, setSound] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const gain = useRef<GainNode | null>(null);
  const toggle = useCallback(async () => {
    try {
      if (!audio.current) {
        audio.current = new AudioContext();
        gain.current = audio.current.createGain();
        gain.current.gain.value = 0;
        gain.current.connect(audio.current.destination);
        [110, 164.81, 220.3].forEach((frequency, i) => {
          const oscillator = audio.current!.createOscillator();
          oscillator.type = 'sine'; oscillator.frequency.value = frequency;
          const level = audio.current!.createGain(); level.gain.value = i === 0 ? .5 : .15;
          oscillator.connect(level); level.connect(gain.current!); oscillator.start();
        });
      }
      await audio.current.resume();
      gain.current!.gain.setTargetAtTime(sound ? 0 : .045, audio.current.currentTime, .5);
      setSound(!sound);
    } catch { setUnavailable(true); }
  }, [sound]);
  useEffect(() => () => { void audio.current?.close(); }, []);
  return { sound, toggle, unavailable };
}
