import { Component, lazy, Suspense, useState } from 'react';
import type { ReactNode } from 'react';
import type { WorldProps } from './World';
import { WorldFallback } from './WorldFallback';

const World = lazy(() => import('./World'));

// Une erreur du module charge a la demande ne doit pas masquer la presentation.
class WorldBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export function WorldStage(props: WorldProps) {
  const [disabled] = useState(() => new URLSearchParams(location.search).has('no3d'));
  const fallback = <div className="world" role="img" aria-label="Composition Microsoft sans rendu 3D">
    <WorldFallback active={props.active} onReady={props.onReady} />
  </div>;

  // Le mode leger ne telecharge jamais Three.js ni React Three Fiber.
  if (disabled) return fallback;
  return <WorldBoundary fallback={fallback}>
    <Suspense fallback={<div className="world-suspense" aria-hidden="true" />}>
      <World {...props} />
    </Suspense>
  </WorldBoundary>;
}
