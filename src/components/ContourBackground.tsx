import { useEffect, useRef } from 'react';

const TAU = Math.PI * 2;
const GOLD = '212, 175, 55'; // #D4AF37
const BRONZE = '197, 160, 89'; // #C5A059

type ContourLine = {
  base: number;
  tilt: number;
  amp1: number;
  amp2: number;
  k1: number;
  k2: number;
  phase1: number;
  phase2: number;
  speed1: number;
  speed2: number;
  width: number;
  gradient: CanvasGradient;
};

type ContourLayout = {
  w: number;
  h: number;
  step: number;
  lines: ContourLine[];
  maskVertical: CanvasGradient;
  maskRadial: CanvasGradient;
};

/** Ruído determinístico: o desenho é orgânico, mas igual a cada carregamento. */
function pseudo(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function lineCountFor(width: number): number {
  if (width < 640) return 8;
  if (width < 1024) return 10;
  return 12;
}

function buildLayout(ctx: CanvasRenderingContext2D, w: number, h: number): ContourLayout {
  const count = lineCountFor(w);
  const lines: ContourLine[] = [];
  const margin = 0.075;
  const usable = 1 - margin * 2;

  for (let i = 0; i < count; i += 1) {
    // Espaçamento base regular + jitter assimétrico por linha.
    const base =
      margin + (i / (count - 1)) * usable + (pseudo(i * 3 + 1.7) - 0.5) * 0.03;
    const tilt = (pseudo(i * 7 + 4.2) - 0.5) * 0.17;
    const amp1 = h * (0.036 + pseudo(i * 5 + 9.3) * 0.036);
    const amp2 = h * (0.011 + pseudo(i * 11 + 2.1) * 0.017);
    const k1 = (0.52 + pseudo(i * 13 + 6.4) * 0.62) * (TAU / w);
    const k2 = (1.28 + pseudo(i * 17 + 8.8) * 1.15) * (TAU / w);
    const phase1 = pseudo(i * 19 + 1.3) * TAU;
    const phase2 = pseudo(i * 23 + 5.6) * TAU;
    const direction = i % 2 === 0 ? 1 : -1;
    const speed1 = (0.000065 + pseudo(i * 29 + 3.9) * 0.00006) * direction;
    const speed2 = (0.0001 + pseudo(i * 31 + 7.2) * 0.000085) * -direction;
    const alpha = 0.08 + pseudo(i * 37 + 2.4) * 0.1; // 0.08–0.18
    const strokeWidth = 1 + pseudo(i * 41 + 9.1) * 0.5; // 1px–1.5px
    const rgb = i % 3 === 2 ? BRONZE : GOLD;

    const gradient = ctx.createLinearGradient(0, 0, w, 0);
    gradient.addColorStop(0, `rgba(${rgb}, 0)`);
    gradient.addColorStop(0.13, `rgba(${rgb}, ${alpha * 0.45})`);
    gradient.addColorStop(0.3, `rgba(${rgb}, ${alpha})`);
    gradient.addColorStop(0.7, `rgba(${rgb}, ${alpha})`);
    gradient.addColorStop(0.87, `rgba(${rgb}, ${alpha * 0.45})`);
    gradient.addColorStop(1, `rgba(${rgb}, 0)`);

    lines.push({
      base,
      tilt,
      amp1,
      amp2,
      k1,
      k2,
      phase1,
      phase2,
      speed1,
      speed2,
      width: strokeWidth,
      gradient,
    });
  }

  // Fade vertical + radial (bordas somem, centro respira).
  const maskVertical = ctx.createLinearGradient(0, 0, 0, h);
  maskVertical.addColorStop(0, 'rgba(0, 0, 0, 0)');
  maskVertical.addColorStop(0.1, 'rgba(0, 0, 0, 0.62)');
  maskVertical.addColorStop(0.2, 'rgba(0, 0, 0, 1)');
  maskVertical.addColorStop(0.8, 'rgba(0, 0, 0, 1)');
  maskVertical.addColorStop(0.92, 'rgba(0, 0, 0, 0.62)');
  maskVertical.addColorStop(1, 'rgba(0, 0, 0, 0)');

  const maskRadial = ctx.createRadialGradient(
    w * 0.5,
    h * 0.5,
    Math.min(w, h) * 0.24,
    w * 0.5,
    h * 0.5,
    Math.hypot(w, h) * 0.56,
  );
  maskRadial.addColorStop(0, 'rgba(0, 0, 0, 1)');
  maskRadial.addColorStop(0.62, 'rgba(0, 0, 0, 0.92)');
  maskRadial.addColorStop(1, 'rgba(0, 0, 0, 0.12)');

  return { w, h, step: Math.max(14, w / 84), lines, maskVertical, maskRadial };
}

function renderFrame(
  ctx: CanvasRenderingContext2D,
  layout: ContourLayout,
  time: number,
): void {
  const { w, h, step, lines } = layout;

  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, w, h);

  for (const line of lines) {
    const baseY = line.base * h;
    const tilt = line.tilt * h;
    const phaseA = line.phase1 + time * line.speed1;
    const phaseB = line.phase2 + time * line.speed2;

    ctx.beginPath();
    for (let x = -32; x <= w + 32; x += step) {
      const nx = x / w - 0.5;
      const y =
        baseY +
        tilt * nx +
        line.amp1 * Math.sin(line.k1 * x + phaseA) +
        line.amp2 * Math.sin(line.k2 * x + phaseB);
      if (x === -32) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = line.gradient;
    ctx.lineWidth = line.width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }

  // Aplica os fades mantendo apenas o alpha das linhas.
  ctx.globalCompositeOperation = 'destination-in';
  ctx.fillStyle = layout.maskVertical;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = layout.maskRadial;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';
}

/**
 * Contorno Dourado — assinatura visual do site.
 * Canvas fixo atrás de todo o conteúdo (z-index:-1), sem bibliotecas:
 * 12 linhas no desktop, 10 no tablet, 8 no mobile; 1–1,5px; #D4AF37/#C5A059
 * com alfa 0,08–0,18; ondas senoidais compostas em movimento contínuo e lento.
 * Pausa com a aba oculta e desenha um quadro estático em prefers-reduced-motion.
 */
export default function ContourBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduceMotion = motionQuery.matches;
    let layout: ContourLayout | null = null;
    let rafId = 0;
    let running = false;
    let elapsed = 10000; // começa num ponto já "vivo" da onda
    let lastTime = 0;
    let resizeRaf = 0;

    const setupCanvas = () => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      const isMobile = w < 640;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      layout = buildLayout(ctx, w, h);
      canvas.dataset.contours = String(layout.lines.length);
    };

    const draw = () => {
      if (!layout) return;
      renderFrame(ctx, layout, elapsed);
    };

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min(48, now - lastTime);
      lastTime = now;
      elapsed += dt;
      draw();
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduceMotion || running || document.hidden) return;
      running = true;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const applyMotionPreference = () => {
      if (reduceMotion) {
        stop();
        draw();
      } else {
        start();
      }
    };

    setupCanvas();
    draw();
    applyMotionPreference();

    const onResize = () => {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        setupCanvas();
        if (reduceMotion) draw();
      });
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      reduceMotion = event.matches;
      applyMotionPreference();
    };

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      stop();
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="contour-bg" aria-hidden="true" />;
}
