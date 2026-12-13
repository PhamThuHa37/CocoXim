import { useEffect, useId, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  tilt: number;
  tiltSpeed: number;
  opacity: number;
  isCrystal: boolean;
  depth: number;
}

/**
 * Full-viewport continuous snowfall canvas with varying sizes, speeds,
 * diagonal wind drift, and gentle tilt/rotation. Never blocks pointer events.
 */
export function SnowfallOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const flakeCount = width < 640 ? 48 : width < 1024 ? 72 : 96;

    const createFlake = (randomY: boolean): Snowflake => {
      const depth = Math.random(); // 0 = distant, 1 = near
      const isCrystal = depth > 0.62 && Math.random() > 0.35;
      const radius = isCrystal
        ? 3.2 + depth * 3.6
        : 1.4 + depth * 3.2;

      return {
        x: Math.random() * (width + 120) - 60,
        y: randomY ? Math.random() * height : -16 - Math.random() * 60,
        radius,
        speedY: 18 + depth * 36 + Math.random() * 14,
        speedX: -6 + Math.random() * 18, // subtle natural wind drift
        swayAmp: 10 + depth * 22,
        swayFreq: 0.45 + Math.random() * 0.75,
        phase: Math.random() * Math.PI * 2,
        tilt: Math.random() * Math.PI * 2,
        tiltSpeed: (Math.random() - 0.5) * 1.1,
        opacity: 0.32 + depth * 0.52,
        isCrystal,
        depth,
      };
    };

    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () =>
      createFlake(true)
    );

    const drawCrystal = (
      x: number,
      y: number,
      r: number,
      tilt: number,
      opacity: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(tilt);
      // Slight perspective tilt squeeze as flake tumbles
      ctx.scale(1, 0.78 + 0.22 * Math.cos(tilt * 1.3));
      ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.lineWidth = Math.max(0.85, r * 0.16);
      ctx.lineCap = 'round';

      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        // Tiny side branches
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(-r * 0.28, -r * 0.78);
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(r * 0.28, -r * 0.78);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    };

    const drawSoftFlake = (
      x: number,
      y: number,
      r: number,
      tilt: number,
      opacity: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(tilt * 0.4);
      ctx.scale(1.12, 0.88);
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      grad.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
      grad.addColorStop(0.55, `rgba(235, 248, 255, ${opacity * 0.72})`);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (!prefersReduced) {
          f.y += f.speedY * dt;
          f.x +=
            (f.speedX +
              Math.sin(t * f.swayFreq + f.phase) * f.swayAmp * 0.65) *
            dt;
          f.tilt += f.tiltSpeed * dt;

          if (f.y > height + 20) {
            flakes[i] = createFlake(false);
          } else if (f.x < -70) {
            f.x = width + 50;
          } else if (f.x > width + 70) {
            f.x = -50;
          }
        }

        if (f.isCrystal) {
          drawCrystal(f.x, f.y, f.radius, f.tilt, f.opacity);
        } else {
          drawSoftFlake(f.x, f.y, f.radius, f.tilt, f.opacity);
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}

const BULB_PALETTE = [
  { fill: '#FFD54F', glow: 'rgba(255, 213, 79, 0.85)' }, // Warm gold
  { fill: '#FF6B5B', glow: 'rgba(255, 107, 91, 0.82)' }, // Festive coral red
  { fill: '#3DD586', glow: 'rgba(61, 213, 134, 0.82)' }, // Tropical emerald
  { fill: '#8BE9FD', glow: 'rgba(139, 233, 253, 0.82)' }, // Frost ice blue
  { fill: '#FFF4C2', glow: 'rgba(255, 244, 194, 0.88)' }, // Warm fairy cream
] as const;

interface ChristmasStringLightsProps {
  className?: string;
  bulbCount?: number;
  wireColor?: string;
  droop?: number;
}

/**
 * Draped festive Christmas string lights with softly twinkling multicolored bulbs.
 */
export function ChristmasStringLights({
  className = '',
  bulbCount = 18,
  wireColor = 'rgba(7, 91, 55, 0.45)',
  droop = 16,
}: ChristmasStringLightsProps) {
  const uid = useId().replace(/:/g, '');
  const width = 1200;
  const height = 56;
  const swags = 3;
  const swagWidth = width / swags;

  const wirePaths = Array.from({ length: swags }, (_, i) => {
    const x0 = i * swagWidth;
    const x1 = (i + 1) * swagWidth;
    const xm = (x0 + x1) / 2;
    return `M ${x0} 4 Q ${xm} ${4 + droop * 2} ${x1} 4`;
  }).join(' ');

  const bulbs = Array.from({ length: bulbCount }, (_, idx) => {
    const t = (idx + 0.5) / bulbCount;
    const x = t * width;
    const localSwag = (t * swags) % 1;
    // Quadratic Bezier y at localSwag: (1-u)^2 * 4 + 2*(1-u)*u*(4+2*droop) + u^2 * 4
    const y = 4 + 4 * droop * localSwag * (1 - localSwag);
    const palette = BULB_PALETTE[idx % BULB_PALETTE.length];
    const delay = ((idx * 0.43) % 2.8).toFixed(2);
    const duration = (2.1 + (idx % 4) * 0.45).toFixed(2);

    return { idx, x, y, palette, delay, duration };
  });

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="block h-full w-full overflow-visible"
      >
        <defs>
          <filter id={`bulb-glow-${uid}`} x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Draped dark green wire */}
        <path
          d={wirePaths}
          fill="none"
          stroke={wireColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Twinkling bulbs */}
        {bulbs.map(({ idx, x, y, palette, delay, duration }) => (
          <g
            key={idx}
            transform={`translate(${x}, ${y})`}
            className="animate-bulb-twinkle"
            style={{
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          >
            {/* Socket */}
            <rect
              x="-2.2"
              y="-1"
              width="4.4"
              height="4.5"
              rx="1"
              fill="#194D32"
            />
            {/* Soft outer halo */}
            <circle cx="0" cy="8.5" r="9.5" fill={palette.glow} opacity="0.34" />
            {/* Bulb body */}
            <ellipse
              cx="0"
              cy="8"
              rx="4.1"
              ry="5.8"
              fill={palette.fill}
              filter={`url(#bulb-glow-${uid})`}
            />
            {/* Specular dot */}
            <circle cx="-1.2" cy="6.2" r="1.2" fill="#FFFFFF" opacity="0.85" />
          </g>
        ))}
      </svg>
    </div>
  );
}

interface FrostCornerProps {
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
  tone?: 'light' | 'mint';
}

/**
 * Subtle crystalline frost & ice corner overlay — translucent so content never dims.
 */
export function FrostCorner({
  position,
  className = '',
  tone = 'light',
}: FrostCornerProps) {
  const uid = useId().replace(/:/g, '');
  const transformMap: Record<FrostCornerProps['position'], string> = {
    tl: '',
    tr: 'scale(-1, 1)',
    bl: 'scale(1, -1)',
    br: 'scale(-1, -1)',
  };

  const posClass: Record<FrostCornerProps['position'], string> = {
    tl: 'top-0 left-0',
    tr: 'top-0 right-0',
    bl: 'bottom-0 left-0',
    br: 'bottom-0 right-0',
  };

  const strokeCol =
    tone === 'mint' ? 'rgba(218, 245, 255, 0.72)' : 'rgba(255, 255, 255, 0.78)';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 select-none ${posClass[position]} ${className}`}
    >
      <svg
        viewBox="0 0 180 180"
        className="h-full w-full"
        style={{ transform: transformMap[position] }}
      >
        <defs>
          <radialGradient id={`frost-grad-${uid}`} cx="0%" cy="0%" r="92%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
            <stop offset="42%" stopColor="#E1F5FE" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#E1F5FE" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft frosted mist wash */}
        <path d="M 0 0 L 180 0 C 120 26 44 96 0 175 Z" fill={`url(#frost-grad-${uid})`} />

        {/* Delicate crystalline frost veins */}
        <g
          stroke={strokeCol}
          strokeWidth="1.25"
          strokeLinecap="round"
          fill="none"
          opacity="0.72"
        >
          <path d="M 6 6 Q 48 16 92 10" />
          <path d="M 32 13 L 44 26 M 56 14 L 68 29 M 74 12 L 85 21" />
          <path d="M 6 6 Q 20 48 12 96" />
          <path d="M 14 34 L 28 45 M 16 58 L 31 68 M 14 78 L 24 88" />
          <path d="M 8 8 Q 42 36 62 66" />
          <path d="M 30 28 L 46 25 M 30 28 L 28 44 M 48 47 L 64 46 M 48 47 L 47 62" />
        </g>

        {/* Tiny ice sparkle stars */}
        <g fill="#FFFFFF" opacity="0.85">
          <circle cx="24" cy="18" r="1.5" />
          <circle cx="52" cy="34" r="1.2" />
          <circle cx="19" cy="48" r="1.3" />
          <circle cx="78" cy="18" r="1.1" />
        </g>
      </svg>
    </div>
  );
}

interface SnowDriftCapProps {
  className?: string;
  variant?: 'wide' | 'corner';
}

/**
 * Thin, soft white snow layer resting on card rims, banner edges, or decorative corners.
 */
export function SnowDriftCap({
  className = '',
  variant = 'wide',
}: SnowDriftCapProps) {
  if (variant === 'corner') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 120 44"
        fill="none"
        preserveAspectRatio="none"
        className={`pointer-events-none select-none ${className}`}
      >
        <path
          d="M0 18 C16 4 38 2 56 10 C74 18 96 6 116 14 C120 16 118 22 108 22 C88 22 72 28 52 24 C32 20 14 30 0 26 Z"
          fill="#FFFFFF"
          fillOpacity="0.92"
        />
        <path
          d="M6 15 C22 6 42 5 58 11 C74 17 94 9 110 15"
          stroke="#E0F4FF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 28"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M0 8 Q32 0 64 9 T132 7 T204 10 T276 6 T344 9 T400 7 L400 18 Q360 24 316 17 T232 20 T152 16 T72 21 T0 17 Z"
        fill="#FFFFFF"
        fillOpacity="0.88"
      />
      <path
        d="M10 10 Q40 4 72 10 T140 9 T210 11 T284 8 T350 10"
        stroke="#DDF3FF"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

interface AmbientSnowflakesProps {
  className?: string;
  color?: string;
}

/**
 * Large decorative crystalline snowflakes appearing and fading gently in section backgrounds.
 */
export function AmbientSnowflakes({
  className = '',
  color = '#167442',
}: AmbientSnowflakesProps) {
  const flakes = [
    { left: '1.5%', top: '8%', size: 64, delay: '0s', dur: '11s', opacity: 0.065 },
    { left: '92%', top: '12%', size: 78, delay: '-4.2s', dur: '13s', opacity: 0.06 },
    { left: '2%', top: '80%', size: 54, delay: '-7.1s', dur: '10.5s', opacity: 0.06 },
    { left: '93%', top: '76%', size: 68, delay: '-2.6s', dur: '12s', opacity: 0.065 },
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 hidden overflow-hidden select-none xl:block ${className}`}
    >
      {flakes.map((f, i) => (
        <svg
          key={i}
          viewBox="0 0 64 64"
          className="animate-ambient-snowflake absolute"
          style={{
            left: f.left,
            top: f.top,
            width: f.size,
            height: f.size,
            animationDelay: f.delay,
            animationDuration: f.dur,
            opacity: f.opacity,
            color,
          }}
        >
          <g
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          >
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 32 32)`}>
                <line x1="32" y1="32" x2="32" y2="6" />
                <polyline points="26,14 32,20 38,14" />
                <polyline points="28,22 32,26 36,22" />
              </g>
            ))}
            <circle cx="32" cy="32" r="4" />
          </g>
        </svg>
      ))}
    </div>
  );
}
