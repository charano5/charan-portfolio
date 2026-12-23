import { useEffect, useRef } from 'react';

export type GargantuaPhase = 'entering' | 'bursting' | 'cruising' | 'exiting';

interface GargantuaCanvasSceneProps {
  phase: GargantuaPhase;
  onInitFailed?: () => void;
}

interface DiskParticle {
  r: number;
  a: number;
  speed: number;
  yJitter: number;
  cIdx: number;
  size: number;
  burstSpeed: number;
  burstLift: number;
  worldX: number;
  worldY: number;
  worldZ: number;
  vx: number;
  vy: number;
  vz: number;
  seededBurst: boolean;
}

interface JetParticle {
  pole: number;
  spreadX: number;
  spreadZ: number;
  speed: number;
  cIdx: number;
  size: number;
  x: number;
  y: number;
  z: number;
}

interface GasCloud {
  dx: number;
  dy: number;
  dz: number;
  speed: number;
  size: number;
  cIdx: number;
  isDust: boolean;
  rot: number;
  x: number;
  y: number;
  z: number;
}

interface StarTravel {
  x: number;
  y: number;
  z: number;
  prevZ: number;
  cIdx: number;
  size: number;
}

// Realistic thermal blackbody + ionized cosmic plasma colors (zero blue)
const THERMAL_HEX = [
  '#FFF5E1', // Incandescent white-ivory
  '#FFB732', // Solar amber gold
  '#F2541B', // Molten ember orange
  '#D11D53', // Ionized crimson-magenta
  '#7A206E', // Deep cosmic plum
  '#29D696', // Faint emerald gas trace
] as const;

function seededRand(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function sphereDir(seed: number): [number, number, number] {
  const theta = seededRand(seed) * Math.PI * 2;
  const phi = Math.acos(2 * seededRand(seed + 1000) - 1);
  return [
    Math.sin(phi) * Math.cos(theta),
    Math.sin(phi) * Math.sin(theta),
    Math.cos(phi),
  ];
}

function makeSparkSprite(hex: string, size: number): HTMLCanvasElement {
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const gctx = off.getContext('2d');
  if (!gctx) return off;

  const c = size * 0.5;
  const grad = gctx.createRadialGradient(c, c, 0, c, c, c);
  grad.addColorStop(0, 'rgba(255, 252, 245, 1)');
  grad.addColorStop(0.16, hex);
  grad.addColorStop(0.46, `${hex}44`);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  gctx.fillStyle = grad;
  gctx.fillRect(0, 0, size, size);
  return off;
}

function makeTurbulentCloud(
  hex: string,
  size: number,
  isDarkDust: boolean,
  seedOffset: number,
): HTMLCanvasElement {
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const gctx = off.getContext('2d');
  if (!gctx) return off;

  const half = size * 0.5;
  const blobs = isDarkDust ? 12 : 15;
  for (let i = 0; i < blobs; i++) {
    const a = seededRand(i * 11 + seedOffset) * Math.PI * 2;
    const dist = seededRand(i * 17 + seedOffset) * size * 0.22;
    const bx = half + Math.cos(a) * dist;
    const by = half + Math.sin(a) * dist;
    const br = size * (0.15 + seededRand(i * 23 + seedOffset) * 0.16);
    const grad = gctx.createRadialGradient(bx, by, 0, bx, by, br);
    if (isDarkDust) {
      grad.addColorStop(0, 'rgba(4, 2, 5, 0.58)');
      grad.addColorStop(0.55, 'rgba(8, 3, 10, 0.24)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else {
      grad.addColorStop(0, `${hex}36`);
      grad.addColorStop(0.5, `${hex}14`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    }
    gctx.fillStyle = grad;
    gctx.beginPath();
    gctx.arc(bx, by, br, 0, Math.PI * 2);
    gctx.fill();
  }
  return off;
}

function rotX(x: number, y: number, z: number, rx: number): [number, number, number] {
  return [
    x,
    y * Math.cos(rx) - z * Math.sin(rx),
    y * Math.sin(rx) + z * Math.cos(rx),
  ];
}

function rotY(x: number, y: number, z: number, ry: number): [number, number, number] {
  return [
    x * Math.cos(ry) + z * Math.sin(ry),
    y,
    -x * Math.sin(ry) + z * Math.cos(ry),
  ];
}

export default function GargantuaCanvasScene({
  phase,
  onInitFailed,
}: GargantuaCanvasSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef<GargantuaPhase>(phase);
  const onInitFailedRef = useRef(onInitFailed);
  phaseRef.current = phase;
  onInitFailedRef.current = onInitFailed;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      onInitFailedRef.current?.();
      return;
    }

    // Adaptive density for locked 60fps across mobile & desktop
    const isMobileWidth = window.innerWidth < 768;
    const cores = navigator.hardwareConcurrency ?? 4;
    const isLowPower = isMobileWidth || cores <= 4;

    const diskCount = isLowPower ? 105 : 185;
    const jetCount = isLowPower ? 44 : 88;
    const gasCount = isLowPower ? 15 : 26;
    const starCount = isLowPower ? 115 : 220;

    // Pre-bake glow & dust sprites once on startup
    const sparkSprites = THERMAL_HEX.map((h) => makeSparkSprite(h, 40));
    const gasSprites = THERMAL_HEX.map((h, idx) =>
      makeTurbulentCloud(h, 128, false, idx * 97 + 10),
    );
    const darkDustSprite = makeTurbulentCloud('#050206', 128, true, 900);

    const diskParticles: DiskParticle[] = Array.from(
      { length: diskCount },
      (_, i) => {
        const r = 0.68 + Math.pow(seededRand(i + 7700), 1.35) * 2.45;
        return {
          r,
          a: seededRand(i + 8100) * Math.PI * 2,
          // Calm, heavy relativistic orbital speed (not frantic)
          speed: 1.05 / Math.sqrt(r),
          yJitter: (seededRand(i + 8500) - 0.5) * 0.08,
          cIdx: r < 1.05 ? 0 : r < 1.55 ? 1 : r < 2.1 ? 2 : r < 2.65 ? 3 : 4,
          size: 0.036 + seededRand(i + 8900) * 0.058,
          burstSpeed: 2.2 + seededRand(i + 9300) * 4.5,
          burstLift: (seededRand(i + 9450) - 0.5) * 2.6,
          worldX: 0,
          worldY: 0,
          worldZ: 4.8,
          vx: 0,
          vy: 0,
          vz: 0,
          seededBurst: false,
        };
      },
    );

    const jetParticles: JetParticle[] = Array.from(
      { length: jetCount },
      (_, i) => ({
        pole: i % 2 === 0 ? 1 : -1,
        spreadX: (seededRand(i + 9600) - 0.5) * 0.34,
        spreadZ: (seededRand(i + 9800) - 0.5) * 0.34,
        speed: 2.4 + seededRand(i + 9900) * 5.0,
        cIdx: i % 5,
        size: 0.042 + seededRand(i + 10100) * 0.065,
        x: 0,
        y: 0,
        z: 4.8,
      }),
    );

    const gasClouds: GasCloud[] = Array.from({ length: gasCount }, (_, i) => {
      const [dx, dy, dz] = sphereDir(i + 3100);
      return {
        dx,
        dy,
        dz: dz * 0.75,
        speed: 0.9 + seededRand(i + 3400) * 2.6,
        size: 0.52 + seededRand(i + 3700) * 0.65,
        cIdx: 1 + (i % 5),
        isDust: i % 5 === 4,
        rot: seededRand(i + 3900) * Math.PI * 2,
        x: 0,
        y: 0,
        z: 5.2,
      };
    });

    // Deep volumetric 3D star corridor for flying forward into the universe
    const universeStars: StarTravel[] = Array.from(
      { length: starCount },
      (_, i) => {
        const angle = seededRand(i + 11000) * Math.PI * 2;
        const radius = 0.55 + Math.pow(seededRand(i + 11400), 0.7) * 7.8;
        const z = 1.2 + seededRand(i + 11800) * 21.0;
        return {
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius * 0.78,
          z,
          prevZ: z,
          cIdx: i % 5 === 0 ? 1 : i % 7 === 0 ? 3 : 0,
          size: 0.025 + seededRand(i + 12200) * 0.055,
        };
      },
    );

    let W = window.innerWidth || 1024;
    let H = window.innerHeight || 768;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      W = rect.width;
      H = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 1.1;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.85;
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    let rafId: number | null = null;
    const startTime = performance.now();
    let lastTick = startTime;
    let burstStartTime: number | null = null;
    let cruiseStartTime: number | null = null;
    let bhCenterZ = 4.9;
    let diskAngleTime = 0;

    const projectWorld = (
      wx: number,
      wy: number,
      wz: number,
      centerX: number,
      centerY: number,
      fov: number,
    ) => {
      if (wz <= 0.16) return null;
      const s = fov / wz;
      return {
        x: centerX + wx * s,
        y: centerY + wy * s,
        s,
      };
    };

    const drawAnamorphicFlare = (
      cx: number,
      cy: number,
      intensity: number,
    ) => {
      if (intensity <= 0.01) return;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = intensity;
      const w = W * 0.96;
      const grad = ctx.createLinearGradient(cx - w * 0.5, cy, cx + w * 0.5, cy);
      grad.addColorStop(0, 'rgba(255, 180, 80, 0)');
      grad.addColorStop(0.35, 'rgba(255, 180, 80, 0.45)');
      grad.addColorStop(0.5, 'rgba(255, 252, 242, 0.95)');
      grad.addColorStop(0.65, 'rgba(255, 180, 80, 0.45)');
      grad.addColorStop(1, 'rgba(255, 180, 80, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(cx - w * 0.5, cy - 1.6, w, 3.2);

      const coreSz = Math.min(W, H) * (0.28 + intensity * 0.55);
      ctx.drawImage(
        sparkSprites[0],
        cx - coreSz * 0.5,
        cy - coreSz * 0.5,
        coreSz,
        coreSz,
      );
      ctx.restore();
    };

    const renderFrame = (now: number) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      const dt = Math.min((now - lastTick) / 1000, 0.05);
      lastTick = now;
      const curPhase = phaseRef.current;

      currentX += (targetX - currentX) * 0.07;
      currentY += (targetY - currentY) * 0.07;

      const isEntering = curPhase === 'entering';
      const isCruising = curPhase === 'cruising' || curPhase === 'exiting';

      if (!isEntering && burstStartTime === null) {
        burstStartTime = now;
      }
      if (isCruising && cruiseStartTime === null) {
        cruiseStartTime = now;
      }

      const burstSec = burstStartTime !== null ? (now - burstStartTime) / 1000 : 0;
      const cruiseSec = cruiseStartTime !== null ? (now - cruiseStartTime) / 1000 : 0;

      // Implosion (0..0.24s) then Detonation (0.24s..1.05s)
      const IMPLODE_DUR = 0.24;
      const imploding = !isEntering && burstSec < IMPLODE_DUR;
      const implT = imploding ? burstSec / IMPLODE_DUR : 1;
      const implEase = implT * implT * (3 - 2 * implT);

      const detSec = Math.max(0, burstSec - IMPLODE_DUR);
      const detonated = !isEntering && burstSec >= IMPLODE_DUR;
      const detDrag = detonated ? 1 - Math.exp(-detSec * 2.4) : 0;

      // Forward camera fly-through speed: smoothly accelerates after detonation, peaks during cruise
      let flySpeed = 0;
      if (detonated && !isCruising) {
        const ramp = Math.min(1, detSec / 0.8);
        flySpeed = 2.8 * (ramp * ramp);
      } else if (isCruising) {
        const cruiseRamp = Math.min(1, cruiseSec / 0.65);
        flySpeed = 2.8 + 5.6 * (1 - Math.pow(1 - cruiseRamp, 2));
      }

      // Gently advance orbital time (speeds up briefly during implosion)
      diskAngleTime += dt * (imploding ? 1.0 + implEase * 2.8 : 1.0);

      // Smoothly move camera center downward from black-hole showcase into true center during travel
      const travelBlend = Math.min(1, detSec / 1.1);
      const centerX = W * 0.5 + currentX * 26;
      const centerY = H * (0.39 + travelBlend * 0.11) + currentY * 18;
      const fov = Math.min(W, H) * (0.82 + Math.min(0.24, flySpeed * 0.025));

      // 1. Pure black space backdrop (subtle deep space tint only at end of cruise)
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, W, H);

      // 2. 3D Volumetric Starfield — emerges after detonation and flies past camera!
      if (detonated) {
        const starReveal = Math.min(1, detSec / 0.65);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        for (const st of universeStars) {
          st.prevZ = st.z;
          st.z -= flySpeed * dt;
          if (st.z < 0.22) {
            st.z += 20.5;
            st.prevZ = st.z;
          }

          const pt = projectWorld(
            st.x - currentX * 0.4,
            st.y - currentY * 0.3,
            st.z,
            centerX,
            centerY,
            fov,
          );
          if (!pt || pt.x < -40 || pt.x > W + 40 || pt.y < -40 || pt.y > H + 40) {
            continue;
          }

          const depthAlpha = Math.min(1, (22 - st.z) / 14) * Math.min(1, st.z / 1.1);
          const alpha = starReveal * depthAlpha * 0.9;

          // Subtle relativistic motion streak when cruising forward
          if (flySpeed > 2.0) {
            const ppt = projectWorld(
              st.x - currentX * 0.4,
              st.y - currentY * 0.3,
              st.prevZ + flySpeed * 0.032,
              centerX,
              centerY,
              fov,
            );
            if (ppt) {
              ctx.strokeStyle = THERMAL_HEX[st.cIdx];
              ctx.globalAlpha = alpha * 0.55;
              ctx.lineWidth = Math.max(0.8, st.size * pt.s * 0.22);
              ctx.beginPath();
              ctx.moveTo(ppt.x, ppt.y);
              ctx.lineTo(pt.x, pt.y);
              ctx.stroke();
            }
          }

          const sprSz = Math.max(3, st.size * pt.s * 2.1);
          ctx.globalAlpha = alpha;
          ctx.drawImage(
            sparkSprites[st.cIdx],
            pt.x - sprSz * 0.5,
            pt.y - sprSz * 0.5,
            sprSz,
            sprSz,
          );
        }
        ctx.restore();
      }

      // 3. Turbulent multicolor plasma & dark cosmic dust clouds — explode outward, then fly past you!
      if (detonated) {
        const cloudReveal = Math.min(1, detSec / 0.35);
        for (const gc of gasClouds) {
          const targetDist = detDrag * gc.speed * 1.45;
          if (!isCruising) {
            let [rx, ry, rz] = [gc.dx * targetDist, gc.dy * targetDist, gc.dz * targetDist];
            [rx, ry, rz] = rotY(rx, ry, rz, currentX * 0.35);
            [rx, ry, rz] = rotX(rx, ry, rz, currentY * 0.35);
            gc.x = rx;
            gc.y = ry;
            gc.z = 4.9 + rz;
          } else {
            // Fly straight forward through the expanding nebula clouds!
            gc.z -= flySpeed * 0.62 * dt;
            gc.x += gc.dx * 0.35 * dt;
            gc.y += gc.dy * 0.35 * dt;
          }

          if (gc.z <= 0.35) continue;
          const pt = projectWorld(gc.x, gc.y, gc.z, centerX, centerY, fov);
          if (!pt) continue;

          const nearFade = Math.min(1, (gc.z - 0.35) / 1.4);
          const farFade = Math.max(0, 1 - Math.max(0, cruiseSec - 0.6) / 1.4);
          const sz = Math.max(26, gc.size * pt.s * (0.5 + detDrag * 1.15));

          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(gc.rot + detSec * 0.2);
          if (gc.isDust) {
            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = 0.56 * cloudReveal * nearFade * farFade;
            ctx.drawImage(darkDustSprite, -sz * 0.5, -sz * 0.5, sz, sz);
          } else {
            ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = 0.48 * cloudReveal * nearFade * farFade;
            ctx.drawImage(gasSprites[gc.cIdx], -sz * 0.5, -sz * 0.5, sz, sz);
          }
          ctx.restore();
        }
      }

      // 4. Relativistic Black Hole Sphere & Photon Ring (breathes -> implodes -> dissolves in flare)
      if (!detonated || detSec < 0.35) {
        if (detonated) {
          bhCenterZ -= flySpeed * dt;
        }
        const collapseScale = isEntering
          ? 1
          : imploding
            ? 1 - implEase * 0.86
            : 0.14 + (detSec / 0.35) * 0.45;
        const bhR = Math.min(W, H) * 0.088 * collapseScale;
        const ringAlpha = detonated ? Math.max(0, 1 - detSec / 0.32) : 1;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = ringAlpha;

        const coronaSz = bhR * (imploding ? 5.2 + implEase * 3.5 : 5.2);
        ctx.drawImage(
          sparkSprites[2],
          centerX - coronaSz * 0.5,
          centerY - coronaSz * 0.5,
          coronaSz,
          coronaSz,
        );

        ctx.strokeStyle = '#FFB732';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(centerX, centerY, bhR * 1.18, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFF5E1';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(centerX, centerY, bhR * 1.04, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        if (!detonated) {
          ctx.fillStyle = '#000000';
          ctx.beginPath();
          ctx.arc(centerX, centerY, bhR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 5. Accretion Disk Embers -> Detonate Outward & Sweep Past Camera During Cruise
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (const dp of diskParticles) {
        if (!detonated) {
          const shrink = imploding ? 1 - implEase * 0.72 : 1;
          const r = dp.r * shrink;
          const a = dp.a + diskAngleTime * dp.speed;
          let [x, y, z] = [Math.cos(a) * r, dp.yJitter * shrink, Math.sin(a) * r];
          [x, y, z] = rotX(x, y, z, 1.24 + currentY * 0.35);
          [x, y, z] = rotY(x, y, z, -0.2 + currentX * 0.35);
          dp.worldX = x;
          dp.worldY = y;
          dp.worldZ = bhCenterZ + z;
        } else {
          if (!dp.seededBurst) {
            // Launch velocity radially from current position
            const len = Math.hypot(dp.worldX, dp.worldY, dp.worldZ - bhCenterZ) || 1;
            const nx = dp.worldX / len;
            const ny = dp.worldY / len;
            const nz = (dp.worldZ - bhCenterZ) / len;
            dp.vx = nx * dp.burstSpeed;
            dp.vy = ny * dp.burstSpeed + dp.burstLift * 0.45;
            dp.vz = nz * dp.burstSpeed;
            dp.seededBurst = true;
          }
          // Decelerate radial blast while camera glides forward through the embers
          const damping = Math.exp(-dt * 1.4);
          dp.vx *= damping;
          dp.vy *= damping;
          dp.vz *= damping;
          dp.worldX += dp.vx * dt;
          dp.worldY += dp.vy * dt;
          dp.worldZ += dp.vz * dt - flySpeed * 0.75 * dt;
        }

        if (dp.worldZ <= 0.2) continue;
        const pt = projectWorld(dp.worldX, dp.worldY, dp.worldZ, centerX, centerY, fov);
        if (!pt) continue;

        const zFade = Math.min(1, (dp.worldZ - 0.2) / 0.8);
        const endFade = isCruising ? Math.max(0, 1 - Math.max(0, cruiseSec - 0.65) / 1.2) : 1;
        const sz = Math.max(4, dp.size * pt.s * 2.2);
        ctx.globalAlpha = 0.86 * zFade * endFade;
        ctx.drawImage(
          sparkSprites[dp.cIdx],
          pt.x - sz * 0.5,
          pt.y - sz * 0.5,
          sz,
          sz,
        );
      }

      // 6. Twin Relativistic Polar Plasma Jets + Expanding Shockwave
      if (detonated) {
        const jetFade = Math.max(0, 1 - Math.max(0, detSec - 0.6) / 1.1);
        for (const jp of jetParticles) {
          const d = detDrag * jp.speed * 1.35;
          let [x, y, z] = [jp.spreadX * d, jp.pole * d, jp.spreadZ * d];
          [x, y, z] = rotX(x, y, z, 0.2 + currentY * 0.35);
          [x, y, z] = rotY(x, y, z, -0.2 + currentX * 0.35);
          const wz = 4.9 + z - flySpeed * 0.35 * detSec;
          const pt = projectWorld(x, y, wz, centerX, centerY, fov);
          if (!pt) continue;

          const sz = Math.max(4, jp.size * pt.s * 2.2);
          ctx.globalAlpha = 0.88 * jetFade;
          ctx.drawImage(
            sparkSprites[jp.cIdx],
            pt.x - sz * 0.5,
            pt.y - sz * 0.5,
            sz,
            sz,
          );
        }

        // Smooth shockwave ring expanding out of viewport
        if (detSec < 0.9) {
          const sr = detDrag * Math.max(W, H) * 0.88;
          ctx.strokeStyle = detSec < 0.3 ? '#FFF5E1' : '#FFB732';
          ctx.globalAlpha = Math.max(0, (1 - detSec / 0.9) * 0.65);
          ctx.lineWidth = Math.max(0.8, 2.2 * (1 - detSec / 0.9));
          ctx.beginPath();
          ctx.arc(centerX, centerY, sr, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      ctx.restore();

      // Anamorphic cinema flash at exact moment of detonation
      if (detonated && detSec < 0.36) {
        drawAnamorphicFlare(
          centerX,
          centerY,
          Math.sin((detSec / 0.36) * Math.PI) * 0.92,
        );
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId === null && !document.hidden) {
        lastTick = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
