import { useEffect, useRef } from "react";
import { motion, useReducedMotion, type MotionValue } from "motion/react";

/** Radians per second around the vertical axis. */
const ROTATION_SPEED = 0.07;
/** Fraction of the pole-to-pole path travelled per second by every node. */
const FLOW_SPEED = 0.016;
/** Forward tilt so the top of the globe is visible and the rotation reads as 3D. */
const TILT = 0.36;
/** Camera distance in sphere radii; lower values exaggerate perspective. */
const CAMERA = 3.4;
const INTRO_SECONDS = 1.8;
const CONNECTED_AT_MS = 2400;
/** Nodes fade out within this distance of a pole, hiding the wrap from bottom to top. */
const POLE_FADE = 0.07;
const LINK_MAX_ALPHA = 0.34;
const ALPHA_LEVELS = 10;
const BEAM_COUNT = 14;
/** Moment of the loop shown when motion is reduced. */
const STATIC_TIME = 14;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

interface Scene {
  width: number;
  height: number;
  cx: number;
  cy: number;
  radius: number;
  count: number;
  linkDistance: number;
  baseT: Float32Array;
  lon: Float32Array;
  x: Float32Array;
  y: Float32Array;
  z: Float32Array;
  sx: Float32Array;
  sy: Float32Array;
  depth: Float32Array;
  fade: Float32Array;
  beams: { index: number; phase: number }[];
  linkBuckets: number[][];
  pointBuckets: number[][];
}

function nodeCount(width: number) {
  if (width < 640) return 230;
  if (width < 1024) return 320;
  return 420;
}

function createScene(width: number, height: number): Scene {
  const mobile = width < 640;
  const count = nodeCount(width);
  const radius = mobile ? Math.min(width * 0.62, height * 0.36) : Math.min(width * 0.36, height * 0.5);
  const baseT = new Float32Array(count);
  const lon = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    baseT[i] = (i + 0.5) / count;
    lon[i] = i * GOLDEN_ANGLE;
  }
  const step = Math.floor(count / BEAM_COUNT);
  return {
    width,
    height,
    cx: width / 2,
    cy: height * (mobile ? 0.44 : 0.47),
    radius,
    count,
    linkDistance: 1.32 * Math.sqrt((4 * Math.PI) / count),
    baseT,
    lon,
    x: new Float32Array(count),
    y: new Float32Array(count),
    z: new Float32Array(count),
    sx: new Float32Array(count),
    sy: new Float32Array(count),
    depth: new Float32Array(count),
    fade: new Float32Array(count),
    beams: Array.from({ length: BEAM_COUNT }, (_, i) => ({ index: i * step + 7, phase: i * 1.7 })),
    linkBuckets: Array.from({ length: ALPHA_LEVELS }, () => []),
    pointBuckets: Array.from({ length: ALPHA_LEVELS }, () => []),
  };
}

function smoothstep(edge: number, value: number) {
  const k = Math.min(1, Math.max(0, value / edge));
  return k * k * (3 - 2 * k);
}

function updateNodes(scene: Scene, time: number) {
  const angle = time * ROTATION_SPEED;
  const cosT = Math.cos(TILT);
  const sinT = Math.sin(TILT);
  const { cx, cy, radius } = scene;

  for (let i = 0; i < scene.count; i++) {
    const t = (scene.baseT[i] + time * FLOW_SPEED) % 1;
    const cosPolar = 1 - 2 * t;
    const sinPolar = Math.sqrt(1 - cosPolar * cosPolar);
    const theta = scene.lon[i] + angle;
    const px = sinPolar * Math.cos(theta);
    const pz = sinPolar * Math.sin(theta);
    const y = cosPolar * cosT - pz * sinT;
    const z = cosPolar * sinT + pz * cosT;
    const perspective = CAMERA / (CAMERA - z);

    scene.x[i] = px;
    scene.y[i] = y;
    scene.z[i] = z;
    scene.sx[i] = cx + px * radius * perspective;
    scene.sy[i] = cy - y * radius * perspective;
    scene.depth[i] = (z + 1) / 2;
    scene.fade[i] = smoothstep(POLE_FADE, Math.min(t, 1 - t));
  }
}

function strokeBuckets(ctx: CanvasRenderingContext2D, scene: Scene, maxAlpha: number) {
  for (let level = 0; level < ALPHA_LEVELS; level++) {
    const bucket = scene.linkBuckets[level];
    if (!bucket.length) continue;
    ctx.beginPath();
    for (let k = 0; k < bucket.length; k += 2) {
      const a = bucket[k];
      const b = bucket[k + 1];
      ctx.moveTo(scene.sx[a], scene.sy[a]);
      ctx.lineTo(scene.sx[b], scene.sy[b]);
    }
    ctx.strokeStyle = `rgb(255 255 255 / ${(((level + 1) / ALPHA_LEVELS) * maxAlpha).toFixed(3)})`;
    ctx.stroke();
  }
}

function drawScene(ctx: CanvasRenderingContext2D, scene: Scene, time: number, intro: number) {
  const { width, height, cx, cy, radius, count, linkDistance } = scene;
  ctx.clearRect(0, 0, width, height);
  updateNodes(scene, time);

  const halo = ctx.createRadialGradient(cx, cy, radius * 0.3, cx, cy, radius * 1.45);
  halo.addColorStop(0, `rgb(255 255 255 / ${0.045 * intro})`);
  halo.addColorStop(0.68, `rgb(255 255 255 / ${0.03 * intro})`);
  halo.addColorStop(1, "rgb(255 255 255 / 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);

  const silhouette = (radius * CAMERA) / Math.sqrt(CAMERA * CAMERA - 1);
  ctx.beginPath();
  ctx.arc(cx, cy, silhouette, 0, Math.PI * 2);
  ctx.strokeStyle = `rgb(255 255 255 / ${0.07 * intro})`;
  ctx.lineWidth = 1;
  ctx.stroke();

  for (const bucket of scene.linkBuckets) bucket.length = 0;
  const limitSq = linkDistance * linkDistance;
  for (let a = 0; a < count; a++) {
    if (scene.fade[a] === 0) continue;
    const ax = scene.x[a];
    const ay = scene.y[a];
    const az = scene.z[a];
    for (let b = a + 1; b < count; b++) {
      const dx = scene.x[b] - ax;
      if (dx > linkDistance || dx < -linkDistance) continue;
      const dy = scene.y[b] - ay;
      if (dy > linkDistance || dy < -linkDistance) continue;
      const dz = scene.z[b] - az;
      const distSq = dx * dx + dy * dy + dz * dz;
      if (distSq > limitSq) continue;
      const closeness = 1 - Math.sqrt(distSq) / linkDistance;
      const depth = (scene.depth[a] + scene.depth[b]) / 2;
      const strength = closeness * (0.12 + 0.88 * depth * depth) * Math.min(scene.fade[a], scene.fade[b]) * intro;
      const level = Math.min(ALPHA_LEVELS - 1, Math.floor(strength * ALPHA_LEVELS));
      if (strength < 0.04) continue;
      scene.linkBuckets[level].push(a, b);
    }
  }
  ctx.lineWidth = 0.7;
  strokeBuckets(ctx, scene, LINK_MAX_ALPHA);

  for (const beam of scene.beams) {
    const i = beam.index;
    const visibility = scene.fade[i] * (0.2 + 0.8 * scene.depth[i]) * intro;
    if (visibility < 0.03) continue;
    const reach = 0.22 + 0.32 * (0.5 + 0.5 * Math.sin(time * 0.35 + beam.phase));
    const tipScale = 1 + reach;
    const tipPerspective = CAMERA / (CAMERA - scene.z[i] * tipScale);
    const tipX = cx + scene.x[i] * tipScale * radius * tipPerspective;
    const tipY = cy - scene.y[i] * tipScale * radius * tipPerspective;
    const baseX = scene.sx[i];
    const baseY = scene.sy[i];

    const gradient = ctx.createLinearGradient(baseX, baseY, tipX, tipY);
    gradient.addColorStop(0, `rgb(255 255 255 / ${(0.42 * visibility).toFixed(3)})`);
    gradient.addColorStop(1, "rgb(255 255 255 / 0)");
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.lineTo(tipX, tipY);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 0.9;
    ctx.stroke();

    const travel = (time * 0.22 + beam.phase * 0.31) % 1;
    const pulseAlpha = Math.sin(travel * Math.PI) * 0.7 * visibility;
    ctx.beginPath();
    ctx.arc(baseX + (tipX - baseX) * travel, baseY + (tipY - baseY) * travel, 1.4, 0, Math.PI * 2);
    ctx.fillStyle = `rgb(255 255 255 / ${pulseAlpha.toFixed(3)})`;
    ctx.fill();
  }

  for (const bucket of scene.pointBuckets) bucket.length = 0;
  for (let i = 0; i < count; i++) {
    const depth = scene.depth[i];
    const alpha = (0.1 + 0.9 * depth * depth) * scene.fade[i] * intro;
    if (alpha < 0.03) continue;
    scene.pointBuckets[Math.min(ALPHA_LEVELS - 1, Math.floor(alpha * ALPHA_LEVELS))].push(i);
  }
  for (let level = 0; level < ALPHA_LEVELS; level++) {
    const bucket = scene.pointBuckets[level];
    if (!bucket.length) continue;
    ctx.beginPath();
    for (const i of bucket) {
      const hub = i % 11 === 0;
      const size = (0.55 + 1.25 * scene.depth[i]) * (hub ? 1.7 : 1);
      ctx.moveTo(scene.sx[i] + size, scene.sy[i]);
      ctx.arc(scene.sx[i], scene.sy[i], size, 0, Math.PI * 2);
    }
    ctx.fillStyle = `rgb(255 255 255 / ${((level + 1) / ALPHA_LEVELS * 0.9).toFixed(3)})`;
    ctx.fill();
  }
}

interface HeroEcosystemProps {
  onConnectedChange?: (connected: boolean) => void;
  parallaxX?: MotionValue<number>;
  parallaxY?: MotionValue<number>;
}

export function HeroEcosystem({ onConnectedChange, parallaxX, parallaxY }: HeroEcosystemProps) {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduceMotion) {
      onConnectedChange?.(true);
      return;
    }
    const id = window.setTimeout(() => onConnectedChange?.(true), CONNECTED_AT_MS);
    return () => window.clearTimeout(id);
  }, [reduceMotion, onConnectedChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let scene = createScene(canvas.clientWidth || 1, canvas.clientHeight || 1);
    let elapsed = reduceMotion ? STATIC_TIME : 0;
    let raf = 0;
    let running = false;
    let last = 0;
    let inView = true;
    let pageVisible = !document.hidden;

    const intro = () => {
      if (reduceMotion) return 1;
      const k = Math.min(1, elapsed / INTRO_SECONDS);
      return 1 - Math.pow(1 - k, 3);
    };
    const render = () => drawScene(ctx, scene, elapsed, intro());

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, width < 640 ? 1.5 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scene = createScene(width, height);
      render();
    };

    const tick = (now: number) => {
      // The first frame timestamp can predate performance.now() on startup or resume.
      elapsed += Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      render();
      raf = requestAnimationFrame(tick);
    };

    const updateLoop = () => {
      const shouldRun = !reduceMotion && inView && pageVisible;
      if (shouldRun && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(tick);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateLoop();
    });
    intersectionObserver.observe(canvas);
    const handleVisibility = () => {
      pageVisible = !document.hidden;
      updateLoop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    resize();
    updateLoop();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [reduceMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-ink-950">
      <motion.div className="absolute inset-0" style={parallaxX && parallaxY ? { x: parallaxX, y: parallaxY } : undefined}>
        <canvas ref={canvasRef} className="absolute inset-0 size-full" />
      </motion.div>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_42%_30%_at_50%_42%,rgb(10_10_10/0.62)_0%,rgb(10_10_10/0.28)_60%,transparent_100%)]" />
      <div className="absolute inset-x-0 top-0 h-[30%] bg-[radial-gradient(ellipse_50%_80%_at_50%_0%,rgb(255_255_255/0.06),transparent_70%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-ink-950 via-ink-950/75 to-transparent" />
    </div>
  );
}
