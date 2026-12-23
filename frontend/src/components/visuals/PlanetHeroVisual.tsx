import { Suspense, lazy, useEffect, useState } from 'react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { PlanetStaticVisual } from './PlanetStaticVisual';

const PlanetThreeScene = lazy(() => import('./PlanetThreeScene'));

export function PlanetHeroVisual() {
  const { canRender3D } = useDeviceCapabilities();
  const [mount3D, setMount3D] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (!canRender3D || webglFailed) {
      setMount3D(false);
      return;
    }

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(() => setMount3D(true), { timeout: 600 });
      return () => win.cancelIdleCallback?.(idleId);
    }

    const timer = window.setTimeout(() => setMount3D(true), 120);
    return () => window.clearTimeout(timer);
  }, [canRender3D, webglFailed]);

  if (!canRender3D || !mount3D || webglFailed) {
    return <PlanetStaticVisual />;
  }

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center">
      {/* Subtle controlled ambient halo behind WebGL canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,183,50,0.18) 0%, rgba(209,29,83,0.16) 45%, transparent 72%)',
        }}
      />
      <Suspense fallback={<PlanetStaticVisual />}>
        <PlanetThreeScene onInitFailed={() => setWebglFailed(true)} />
      </Suspense>
    </div>
  );
}
