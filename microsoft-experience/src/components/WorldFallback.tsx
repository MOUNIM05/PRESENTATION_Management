import { useEffect } from 'react';

export const worldColors = ['#f35325', '#81bc06', '#05a6f0', '#ffba08'];

export function WorldFallback({ active, onReady }: { active: number; onReady: () => void }) {
  useEffect(() => { onReady(); }, [onReady]);
  return <div className={`world-fallback ${active === 11 ? 'ending' : ''}`} aria-hidden="true">
    <div className="fallback-sculpture">{worldColors.map(color => <i key={color} style={{ background: color }} />)}</div>
    <div className="fallback-orbit" />
  </div>;
}
