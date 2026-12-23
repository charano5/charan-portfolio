import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface PlanetThreeSceneProps {
  onInitFailed?: () => void;
}

export default function PlanetThreeScene({ onInitFailed }: PlanetThreeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 440;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onInitFailed?.();
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const universeGroup = new THREE.Group();
    scene.add(universeGroup);

    // Core dark sphere with subtle custom Fresnel rim shader
    const planetGeometry = new THREE.SphereGeometry(1.42, 32, 32);
    const planetMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uColorCore: { value: new THREE.Color('#120912') },
        uColorMid: { value: new THREE.Color('#F2541B') },
        uColorRim: { value: new THREE.Color('#FFB732') },
        uColorPurple: { value: new THREE.Color('#D11D53') },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        varying vec3 vLocalPos;
        void main() {
          vLocalPos = position;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColorCore;
        uniform vec3 uColorMid;
        uniform vec3 uColorRim;
        uniform vec3 uColorPurple;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        varying vec3 vLocalPos;
        void main() {
          vec3 viewDir = normalize(vViewPosition);
          float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.5);
          float band = smoothstep(-1.2, 1.2, vLocalPos.y + sin(vLocalPos.x * 2.5) * 0.25);
          vec3 surface = mix(uColorCore, uColorPurple * 0.45, band * 0.55);
          vec3 rimTint = mix(uColorPurple, uColorRim, smoothstep(-0.8, 0.9, vLocalPos.x));
          vec3 color = mix(surface, uColorMid * 0.65, fresnel * 0.45) + rimTint * fresnel * 1.15;
          gl_FragColor = vec4(color, 1.0);
        }
      `,
    });
    const planetMesh = new THREE.Mesh(planetGeometry, planetMaterial);
    universeGroup.add(planetMesh);

    // Neural icosahedral lattice around planet
    const latticeGeometry = new THREE.IcosahedronGeometry(1.48, 2);
    const latticeMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#FFB732'),
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const latticeMesh = new THREE.Mesh(latticeGeometry, latticeMaterial);
    universeGroup.add(latticeMesh);

    // Primary gold orbital ring
    const ring1Geometry = new THREE.TorusGeometry(2.22, 0.016, 8, 64);
    const ring1Material = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#FFB732'),
      transparent: true,
      opacity: 0.58,
    });
    const ring1 = new THREE.Mesh(ring1Geometry, ring1Material);
    ring1.rotation.set(Math.PI * 0.38, Math.PI * 0.14, 0);
    universeGroup.add(ring1);

    // Secondary crimson-magenta orbital ring
    const ring2Geometry = new THREE.TorusGeometry(2.55, 0.012, 8, 64);
    const ring2Material = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#D11D53'),
      transparent: true,
      opacity: 0.45,
    });
    const ring2 = new THREE.Mesh(ring2Geometry, ring2Material);
    ring2.rotation.set(-Math.PI * 0.32, Math.PI * 0.22, 0.3);
    universeGroup.add(ring2);

    // Satellite nodes mounted on rings
    const satGeometry = new THREE.SphereGeometry(0.065, 16, 16);
    const satCyanMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#FFB732') });
    const satPurpleMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#D11D53') });

    const sat1 = new THREE.Mesh(satGeometry, satCyanMat);
    sat1.position.set(2.22, 0, 0);
    ring1.add(sat1);

    const sat2 = new THREE.Mesh(satGeometry, satPurpleMat);
    sat2.position.set(-2.55, 0, 0);
    ring2.add(sat2);

    // Subtle nearby particle stars
    const starCount = 120;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 3.1 + ((i * 37) % 100) * 0.025;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / starCount);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      starPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const starsGeometry = new THREE.BufferGeometry();
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starsMaterial = new THREE.PointsMaterial({
      color: new THREE.Color('#C4B2BA'),
      size: 0.032,
      transparent: true,
      opacity: 0.65,
    });
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    universeGroup.add(stars);

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isVisible = true;
    let rafId: number | null = null;
    let lastTick = performance.now();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = THREE.MathUtils.clamp(nx * 0.24, -0.24, 0.24);
      targetY = THREE.MathUtils.clamp(ny * 0.16, -0.16, 0.16);
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    const renderLoop = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }

      const delta = Math.min((now - lastTick) / 1000, 0.05);
      lastTick = now;

      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      universeGroup.rotation.y = currentX;
      universeGroup.rotation.x = currentY;

      planetMesh.rotation.y += delta * 0.14;
      latticeMesh.rotation.y -= delta * 0.09;
      latticeMesh.rotation.x += delta * 0.04;
      ring1.rotation.z += delta * 0.22;
      ring2.rotation.z -= delta * 0.16;
      stars.rotation.y += delta * 0.03;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderLoop);
    };

    const startLoop = () => {
      if (rafId === null && isVisible && !document.hidden) {
        lastTick = performance.now();
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    // Pause rendering immediately when hero scrolls out of viewport
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    // Initial demand render + start loop
    renderer.render(scene, camera);
    startLoop();

    return () => {
      stopLoop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);

      planetGeometry.dispose();
      planetMaterial.dispose();
      latticeGeometry.dispose();
      latticeMaterial.dispose();
      ring1Geometry.dispose();
      ring1Material.dispose();
      ring2Geometry.dispose();
      ring2Material.dispose();
      satGeometry.dispose();
      satCyanMat.dispose();
      satPurpleMat.dispose();
      starsGeometry.dispose();
      starsMaterial.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onInitFailed]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[460px] cursor-grab active:cursor-grabbing"
    />
  );
}
