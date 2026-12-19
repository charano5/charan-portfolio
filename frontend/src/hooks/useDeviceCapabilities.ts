import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  isDesktop: boolean;
  isTabletOrLarger: boolean;
  prefersReducedMotion: boolean;
  canRender3D: boolean;
}

interface NetworkInformationLike {
  saveData?: boolean;
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>(() => ({
    isDesktop: false,
    isTabletOrLarger: false,
    prefersReducedMotion: false,
    canRender3D: false,
  }));

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const tabletQuery = window.matchMedia('(min-width: 768px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      const isDesktop = desktopQuery.matches;
      const isTabletOrLarger = tabletQuery.matches;
      const prefersReducedMotion = motionQuery.matches;
      const navConn = (
        navigator as Navigator & { connection?: NetworkInformationLike }
      ).connection;
      const saveData = Boolean(navConn?.saveData);
      const cores = navigator.hardwareConcurrency ?? 4;

      const canRender3D =
        isDesktop && !prefersReducedMotion && !saveData && cores >= 2;

      setCapabilities({
        isDesktop,
        isTabletOrLarger,
        prefersReducedMotion,
        canRender3D,
      });
    };

    update();

    desktopQuery.addEventListener('change', update);
    tabletQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);

    return () => {
      desktopQuery.removeEventListener('change', update);
      tabletQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  return capabilities;
}
