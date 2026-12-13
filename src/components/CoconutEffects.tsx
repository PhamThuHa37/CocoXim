import { useCallback, useEffect, useId, useRef, useState } from 'react';

interface SplashParticle {
  id: number;
  tx: number;
  ty: number;
  size: number;
  rot: number;
  delay: number;
  color: string;
}

export interface SplashBurst {
  id: number;
  x: number; // percentage 0..100 or px
  y: number;
  unit: '%' | 'px';
  particles: SplashParticle[];
}

export interface RippleItem {
  id: number;
  x: number;
  y: number;
}

const SPLASH_COLORS = [
  'rgba(255, 255, 255, 0.94)',
  'rgba(247, 253, 249, 0.92)',
  'rgba(214, 245, 232, 0.88)',
  'rgba(232, 250, 244, 0.85)',
] as const;

function makeParticles(count: number, spread = 46): SplashParticle[] {
  return Array.from({ length: count }, (_, i) => {
    const baseAngle = (i / count) * Math.PI * 2;
    const angle = baseAngle + (Math.random() - 0.5) * 0.45;
    const dist = spread * (0.55 + Math.random() * 0.7);
    return {
      id: i,
      tx: Math.round(Math.cos(angle) * dist),
      ty: Math.round(Math.sin(angle) * dist - 10), // slight upward bias
      size: 4 + Math.random() * 5.5,
      rot: Math.round((angle * 180) / Math.PI + 90),
      delay: Math.round(Math.random() * 60),
      color: SPLASH_COLORS[i % SPLASH_COLORS.length],
    };
  });
}

/**
 * Reusable hook to spawn short-lived coconut water splashes on hover/click.
 */
export function useWaterSplashes() {
  const [bursts, setBursts] = useState<SplashBurst[]>([]);
  const idRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const triggerSplash = useCallback(
    (
      x = 50,
      y = 50,
      unit: '%' | 'px' = '%',
      count = 10,
      spread = 48
    ) => {
      const id = ++idRef.current;
      const burst: SplashBurst = {
        id,
        x,
        y,
        unit,
        particles: makeParticles(count, spread),
      };
      setBursts((prev) => [...prev.slice(-4), burst]);
      const timer = window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 760);
      timersRef.current.push(timer);
    },
    []
  );

  return { bursts, triggerSplash };
}

/**
 * Renders animated teardrop water splash droplets at burst coordinates.
 */
export function WaterSplashLayer({
  bursts,
  className = '',
}: {
  bursts: SplashBurst[];
  className?: string;
}) {
  if (bursts.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-visible ${className}`}
    >
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="absolute"
          style={{
            left: `${burst.x}${burst.unit}`,
            top: `${burst.y}${burst.unit}`,
          }}
        >
          {/* Soft expanding splash halo */}
          <span className="animate-splash-ring absolute -left-5 -top-5 h-10 w-10 rounded-full border border-white/75 bg-white/20" />
          {burst.particles.map((p) => (
            <svg
              key={p.id}
              viewBox="0 0 14 18"
              className="animate-splash-droplet absolute -left-1.5 -top-2"
              style={
                {
                  width: p.size,
                  height: p.size * 1.25,
                  color: p.color,
                  animationDelay: `${p.delay}ms`,
                  '--tx': `${p.tx}px`,
                  '--ty': `${p.ty}px`,
                  '--rot': `${p.rot}deg`,
                } as React.CSSProperties
              }
            >
              <path
                d="M7 1 C9.5 5.5 13 9 13 12.2 C13 15.4 10.3 17.5 7 17.5 C3.7 17.5 1 15.4 1 12.2 C1 9 4.5 5.5 7 1 Z"
                fill="currentColor"
              />
            </svg>
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * Reusable hook and layer for expanding water ripple rings when clicking decorative surfaces.
 */
export function useWaterRipples() {
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const idRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const spawnRippleAtEvent = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const target = e.target as HTMLElement | null;
      // Do not spawn background ripple when clicking an actual interactive button/link/input
      if (target?.closest('button, a, input, [role="button"], [role="tab"]')) {
        return;
      }
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = ++idRef.current;
      setRipples((prev) => [...prev.slice(-5), { id, x, y }]);
      const timer = window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 950);
      timersRef.current.push(timer);
    },
    []
  );

  return { ripples, spawnRippleAtEvent };
}

export function WaterRippleLayer({
  ripples,
  tone = 'light',
}: {
  ripples: RippleItem[];
  tone?: 'light' | 'aqua';
}) {
  if (ripples.length === 0) return null;
  const ringBorder =
    tone === 'aqua'
      ? 'border-[#C8F5E6]/85 shadow-[0_0_12px_rgba(200,245,230,0.45)]'
      : 'border-white/80 shadow-[0_0_10px_rgba(255,255,255,0.45)]';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {ripples.map((r) => (
        <div
          key={r.id}
          className="absolute"
          style={{ left: r.x, top: r.y }}
        >
          <span
            className={`animate-water-ripple absolute -left-10 -top-10 h-20 w-20 rounded-full border-2 ${ringBorder}`}
          />
          <span
            className={`animate-water-ripple-delayed absolute -left-10 -top-10 h-20 w-20 rounded-full border ${ringBorder}`}
          />
        </div>
      ))}
    </div>
  );
}

/**
 * Silky ivory-white coconut water pouring stream with animated curved flow
 * and micro surface splashes at the landing pool.
 */
export function CoconutPouringStream({
  className = '',
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 180 210"
        fill="none"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient
            id={`pour-grad-${uid}`}
            x1="20"
            y1="10"
            x2="128"
            y2="178"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#F1FAF4" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#D8F3E8" stopOpacity="0.86" />
          </linearGradient>
          <radialGradient id={`pool-grad-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#E7F8EF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#E7F8EF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft creamy ribbon body */}
        <path
          d="M 36 16 C 72 34, 108 82, 118 164"
          stroke={`url(#pour-grad-${uid})`}
          strokeWidth="12"
          strokeLinecap="round"
          className="animate-pour-wobble"
          opacity="0.55"
        />

        {/* Animated silky flow highlights */}
        <path
          d="M 36 16 C 72 34, 108 82, 118 164"
          stroke="#FFFFFF"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeDasharray="24 14 10 14"
          className="animate-pour-flow"
          opacity="0.92"
        />
        <path
          d="M 38 19 C 70 38, 103 85, 115 162"
          stroke="#DFF5EB"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeDasharray="14 18"
          className="animate-pour-flow-fast"
          opacity="0.88"
        />

        {/* Impact frothy pool & concentric splash ripple */}
        <ellipse
          cx="118"
          cy="166"
          rx="26"
          ry="9"
          fill={`url(#pool-grad-${uid})`}
          className="animate-pour-pool"
        />
        <ellipse
          cx="118"
          cy="166"
          rx="22"
          ry="7.5"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          className="animate-pour-ripple"
        />

        {/* Tiny continuous splash droplets bouncing off the coconut pool */}
        <circle
          cx="96"
          cy="155"
          r="3.2"
          fill="#FFFFFF"
          className="animate-pour-drop-1"
        />
        <circle
          cx="138"
          cy="152"
          r="2.8"
          fill="#F2FBF6"
          className="animate-pour-drop-2"
        />
        <circle
          cx="108"
          cy="146"
          r="2.2"
          fill="#D9F5EA"
          className="animate-pour-drop-3"
        />
        <circle
          cx="131"
          cy="144"
          r="2.4"
          fill="#FFFFFF"
          className="animate-pour-drop-1"
          style={{ animationDelay: '-0.55s' }}
        />
      </svg>
    </div>
  );
}

/**
 * Chilled condensation droplets & glossy cold light sheen for coconut water cartons.
 */
export function CondensationOverlay({
  className = '',
  density = 'normal',
}: {
  className?: string;
  density?: 'subtle' | 'normal';
}) {
  const staticDrops =
    density === 'subtle'
      ? [
          { left: '22%', top: '26%', size: 4 },
          { left: '68%', top: '34%', size: 4.5 },
          { left: '34%', top: '58%', size: 3.5 },
          { left: '72%', top: '66%', size: 4 },
        ]
      : [
          { left: '20%', top: '22%', size: 4.5 },
          { left: '42%', top: '31%', size: 3.5 },
          { left: '70%', top: '27%', size: 5 },
          { left: '28%', top: '48%', size: 4 },
          { left: '62%', top: '52%', size: 4.5 },
          { left: '36%', top: '69%', size: 3.8 },
          { left: '74%', top: '72%', size: 4.2 },
          { left: '50%', top: '80%', size: 3.2 },
        ];

  const slidingDrops = [
    { left: '27%', top: '20%', delay: '0s', dur: '7.4s' },
    { left: '64%', top: '25%', delay: '-3.1s', dur: '8.6s' },
    { left: '46%', top: '34%', delay: '-5.2s', dur: '9.4s' },
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* Chilled specular reflection sweep */}
      <div
        className="animate-chilled-sheen absolute -inset-y-4 -left-1/2 w-1/3 -skew-x-12 opacity-40"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0) 100%)',
        }}
      />

      {/* Dewy static beads with tiny specular highlight + rim shadow */}
      {staticDrops.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size * 1.15,
            background:
              'radial-gradient(circle at 32% 30%, rgba(255,255,255,0.95) 0%, rgba(226,248,240,0.68) 45%, rgba(255,255,255,0.22) 100%)',
            boxShadow:
              '0 1px 1.5px rgba(7, 55, 32, 0.25), inset 0 -0.5px 1px rgba(255, 255, 255, 0.8)',
          }}
        />
      ))}

      {/* Slowly sliding condensation droplets */}
      {slidingDrops.map((s, i) => (
        <span
          key={i}
          className="animate-condensation-drip absolute w-[4.5px] h-[7px] rounded-full"
          style={{
            left: s.left,
            top: s.top,
            animationDelay: s.delay,
            animationDuration: s.dur,
            background:
              'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.98) 0%, rgba(215,246,235,0.72) 55%, rgba(255,255,255,0.18) 100%)',
            boxShadow: '0 1.5px 2px rgba(7, 55, 32, 0.28)',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Interactive floating green coconut illustration (floats softly, spins & bounces on hover).
 */
export function FloatingCoconut({
  className = '',
  floatDelay = '0s',
  onInteract,
}: {
  className?: string;
  floatDelay?: string;
  onInteract?: () => void;
}) {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      onMouseEnter={onInteract}
      onClick={(e) => {
        e.stopPropagation();
        onInteract?.();
      }}
      aria-hidden="true"
      className={`cursor-pointer select-none ${className}`}
    >
      <div
        className="animate-gentle-float h-full w-full"
        style={{ animationDelay: floatDelay }}
      >
        <svg
          viewBox="0 0 80 86"
          fill="none"
          className="h-full w-full drop-shadow-[0_10px_16px_rgba(7,68,36,0.22)] transition-transform duration-300 ease-out hover:-translate-y-2 hover:rotate-[16deg] hover:scale-110 active:scale-95"
        >
          <defs>
            <radialGradient id={`coco-body-${uid}`} cx="36%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#9CE05D" />
              <stop offset="52%" stopColor="#5CB83C" />
              <stop offset="100%" stopColor="#28762C" />
            </radialGradient>
          </defs>
          {/* Fresh stem & calyx */}
          <path
            d="M41 18 C42 10 47 6 52 5"
            stroke="#438E2F"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M28 21 C34 15 47 15 53 22 C46 25 35 25 28 21 Z"
            fill="#4B9C34"
          />
          {/* Coconut body */}
          <ellipse cx="40" cy="49" rx="28" ry="30" fill={`url(#coco-body-${uid})`} />
          {/* Glossy tropical highlight */}
          <ellipse
            cx="30"
            cy="37"
            rx="8"
            ry="13"
            transform="rotate(-18 30 37)"
            fill="#FFFFFF"
            opacity="0.28"
          />
          {/* Tiny dew droplet */}
          <circle cx="52" cy="43" r="2.2" fill="#FFFFFF" opacity="0.72" />
        </svg>
      </div>
    </div>
  );
}

/**
 * Delicate swaying tropical palm frond with light frosty shimmer for edge framing.
 */
export function SwayingPalmFrond({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <svg
        viewBox="0 0 180 120"
        fill="none"
        className="animate-palm-frond-sway h-full w-full origin-top-left"
      >
        <path
          d="M4 10 Q78 26 164 68"
          stroke="#2E8540"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {[
          'M18 14 Q44 4 72 10 Q48 16 18 14 Z',
          'M38 19 Q70 8 102 18 Q72 24 38 19 Z',
          'M60 26 Q98 16 132 30 Q98 34 60 26 Z',
          'M84 35 Q124 28 158 46 Q124 46 84 35 Z',
          'M108 46 Q144 42 174 62 Q142 58 108 46 Z',
          'M22 16 Q16 42 28 66 Q32 42 22 16 Z',
          'M46 22 Q44 52 60 76 Q58 48 46 22 Z',
          'M72 30 Q74 62 94 86 Q88 56 72 30 Z',
          'M98 40 Q106 70 128 92 Q118 64 98 40 Z',
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            fill={i % 2 === 0 ? '#3FA04C' : '#2C823E'}
            opacity="0.88"
          />
        ))}
        {/* Subtle winter frost highlight along top leaflets */}
        <path
          d="M28 11 Q62 11 98 19 M110 34 Q138 38 162 52"
          stroke="#E8F9FF"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.65"
        />
      </svg>
    </div>
  );
}
