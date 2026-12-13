import { useEffect, useRef } from 'react';
import { initHeroBannerCanvas } from '../webgl/heroBannerCanvas';
import {
  ChristmasStringLights,
  FrostCorner,
  SnowDriftCap,
} from './ChristmasEffects';
import {
  CoconutPouringStream,
  CondensationOverlay,
  FloatingCoconut,
  SwayingPalmFrond,
  WaterRippleLayer,
  WaterSplashLayer,
  useWaterRipples,
  useWaterSplashes,
} from './CoconutEffects';

interface HeroSectionProps {
  onExplore?: () => void;
}

function SoftCloud({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="cloud-puff" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="65%" stopColor="#F5FBFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="95" cy="72" rx="68" ry="30" fill="url(#cloud-puff)" />
      <ellipse cx="162" cy="54" rx="76" ry="38" fill="url(#cloud-puff)" />
      <ellipse cx="228" cy="70" rx="64" ry="28" fill="url(#cloud-puff)" />
      <ellipse cx="155" cy="78" rx="115" ry="24" fill="url(#cloud-puff)" />
    </svg>
  );
}

/**
 * Subtle snow dusting resting along the upper arcs of the hero palm fronds,
 * swaying gently with the tropical breeze.
 */
function PalmSnowDusting() {
  return (
    <svg
      viewBox="0 0 420 240"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none h-full w-full select-none"
    >
      <g fill="#FFFFFF" opacity="0.72">
        {/* Left palm upper frond arcs */}
        <path d="M58 58 Q96 42 138 50 Q100 54 62 63 Z" />
        <path d="M102 28 Q138 14 176 22 Q138 26 105 33 Z" />
        <path d="M22 104 Q56 82 96 86 Q60 93 26 109 Z" />
        {/* Right palm upper frond arcs */}
        <path d="M258 34 Q298 18 342 26 Q302 29 262 39 Z" />
        <path d="M320 18 Q364 10 402 24 Q362 24 324 23 Z" />
        <path d="M294 64 Q336 48 378 58 Q336 59 298 69 Z" />
      </g>
    </svg>
  );
}

export function HeroSection({ onExplore }: HeroSectionProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { bursts, triggerSplash } = useWaterSplashes();
  const { ripples, spawnRippleAtEvent } = useWaterRipples();

  // WebGL2 wind shader for palm trees, beach umbrella, and ocean shimmer
  useEffect(() => {
    const cleanup = initHeroBannerCanvas(
      canvasRef.current,
      '/assets/hero-layers/hero-bg.webp'
    );
    return cleanup;
  }, []);

  // Smooth mouse-driven parallax across depth layers (CSS vars = zero React re-renders)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;
      stage.style.setProperty('--px', currentX.toFixed(4));
      stage.style.setProperty('--py', currentY.toFixed(4));
      rafId = requestAnimationFrame(tick);
    };

    stage.addEventListener('pointermove', onPointerMove, { passive: true });
    stage.addEventListener('pointerleave', onPointerLeave, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-[#FFFDF6]"
    >
      <div
        ref={stageRef}
        onClick={spawnRippleAtEvent}
        className="relative w-full overflow-hidden"
        style={{ '--px': 0, '--py': 0 } as React.CSSProperties}
      >
        {/* Invisible responsive layout sizer preserving exact 16:9 banner geometry */}
        <img
          src="/assets/hero-layers/hero-bg.webp"
          alt="COCOXIM — Đậm vị xứ Dừa, chọn COCOXIM"
          className="pointer-events-none block h-auto w-full select-none opacity-0"
        />

        {/* Layer 1: WebGL2 Animated Backdrop (Sky, Ocean Shimmer, Swaying Palms, Beach Chair) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 origin-center will-change-transform"
          style={{
            transform:
              'translate3d(calc(var(--px) * -6px), calc(var(--py) * -4px), 0) scale(1.032)',
          }}
        >
          {/* Fallback static backdrop underneath WebGL canvas */}
          <img
            src="/assets/hero-layers/hero-bg.webp"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full"
          />
        </div>

        {/* Layer 2: Drifting Clouds masked behind Headline & Palm Canopy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 overflow-hidden"
          style={{
            maskImage: 'url(/assets/hero-layers/cloud-mask.png)',
            WebkitMaskImage: 'url(/assets/hero-layers/cloud-mask.png)',
            maskSize: '100% 100%',
            WebkitMaskSize: '100% 100%',
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
            transform:
              'translate3d(calc(var(--px) * -11px), calc(var(--py) * -6px), 0)',
          }}
        >
          <div className="animate-cloud-drift-slow absolute top-[4%] w-[26%] opacity-65">
            <SoftCloud className="h-auto w-full" />
          </div>
          <div
            className="animate-cloud-drift-med absolute top-[18%] w-[22%] opacity-55"
            style={{ animationDelay: '-22s' }}
          >
            <SoftCloud className="h-auto w-full" />
          </div>
          <div
            className="animate-cloud-drift-fast absolute top-[9%] w-[18%] opacity-50"
            style={{ animationDelay: '-39s' }}
          >
            <SoftCloud className="h-auto w-full" />
          </div>
          <div
            className="animate-cloud-drift-slow absolute top-[28%] w-[24%] opacity-45"
            style={{ animationDelay: '-51s' }}
          >
            <SoftCloud className="h-auto w-full" />
          </div>
        </div>

        {/* Layer 3: Glowing & Twinkling Sun with Rotating Sunbeams */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-10 will-change-transform"
          style={{
            left: '55.167%',
            top: '14.815%',
            width: '7.167%',
            height: '12.741%',
            transform:
              'translate3d(calc(var(--px) * -14px), calc(var(--py) * -8px), 0)',
          }}
        >
          {/* Wide warm atmospheric glow */}
          <div
            className="animate-sun-glow-pulse absolute -inset-[95%] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255,235,145,0.68) 0%, rgba(255,214,88,0.28) 42%, rgba(255,214,88,0) 72%)',
            }}
          />

          {/* Slowly rotating soft light rays */}
          <div
            className="animate-sun-rays-spin absolute -inset-[125%] rounded-full opacity-55 mix-blend-screen"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(255,244,180,0.65) 10deg, transparent 22deg, transparent 45deg, rgba(255,236,150,0.55) 56deg, transparent 68deg, transparent 95deg, rgba(255,244,180,0.6) 106deg, transparent 118deg, transparent 148deg, rgba(255,236,150,0.5) 160deg, transparent 172deg, transparent 205deg, rgba(255,244,180,0.6) 216deg, transparent 228deg, transparent 265deg, rgba(255,236,150,0.55) 278deg, transparent 290deg, transparent 322deg, rgba(255,244,180,0.58) 334deg, transparent 348deg)',
              WebkitMaskImage:
                'radial-gradient(circle, rgba(0,0,0,0.95) 18%, rgba(0,0,0,0.45) 52%, transparent 74%)',
              maskImage:
                'radial-gradient(circle, rgba(0,0,0,0.95) 18%, rgba(0,0,0,0.45) 52%, transparent 74%)',
            }}
          />

          {/* Counter-rotating subtle shimmer rays */}
          <div
            className="animate-sun-rays-counter absolute -inset-[90%] rounded-full opacity-40 mix-blend-screen"
            style={{
              background:
                'conic-gradient(from 25deg, transparent 0deg, rgba(255,250,220,0.65) 12deg, transparent 26deg, transparent 120deg, rgba(255,250,220,0.65) 132deg, transparent 146deg, transparent 240deg, rgba(255,250,220,0.65) 252deg, transparent 266deg)',
              WebkitMaskImage:
                'radial-gradient(circle, black 22%, transparent 70%)',
              maskImage: 'radial-gradient(circle, black 22%, transparent 70%)',
            }}
          />

          {/* Actual Sun artwork gently breathing */}
          <img
            src="/assets/hero-layers/sun-disc.png"
            alt=""
            className="animate-sun-disc relative h-full w-full select-none object-contain drop-shadow-[0_0_14px_rgba(255,210,70,0.7)]"
          />

          {/* Twinkling solar star flares */}
          <span
            className="animate-sun-twinkle absolute -left-[22%] top-[18%] h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_8px_#fff]"
            style={{ animationDelay: '0.4s' }}
          />
          <span
            className="animate-sun-twinkle absolute -right-[18%] bottom-[22%] h-2 w-2 rounded-full bg-[#FFF7CC] shadow-[0_0_8px_#FFE066]"
            style={{ animationDelay: '1.6s' }}
          />
        </div>

        {/* Layer 4: Thin Snow Dusting on Palm Fronds + Delicate Left Swaying Palm Frond */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[1%] top-[1%] z-10 h-[36%] w-[36%] will-change-transform"
          style={{
            transform:
              'translate3d(calc(var(--px) * -4px), calc(var(--py) * -3px), 0)',
          }}
        >
          <div className="animate-palm-snow-sway h-full w-full origin-top-right">
            <PalmSnowDusting />
          </div>
        </div>

        <SwayingPalmFrond
          className="absolute -left-[1%] top-[24%] z-10 w-[10%] opacity-80"
        />

        {/* Layer 4b: Floating Interactive Small Green Coconuts */}
        <FloatingCoconut
          className="absolute left-[26%] top-[51%] z-15 w-[4.4%] min-w-[26px]"
          floatDelay="-0.8s"
          onInteract={() => triggerSplash(28, 54, '%', 8, 34)}
        />
        <FloatingCoconut
          className="absolute left-[91.5%] top-[43%] z-15 w-[4.1%] min-w-[24px]"
          floatDelay="-2.6s"
          onInteract={() => triggerSplash(93.5, 46, '%', 8, 34)}
        />

        {/* Layer 5: Floating & Swaying Coconut Water Cartons (with Condensation + Hover/Click Splash) */}
        {/* 5a. Lotus Seed 330ml */}
        <div
          aria-hidden="true"
          onMouseEnter={() => triggerSplash(59, 60, '%', 9, 44)}
          onClick={(e) => {
            e.stopPropagation();
            triggerSplash(59, 60, '%', 12, 54);
          }}
          className="group/carton absolute z-10 cursor-pointer will-change-transform"
          style={{
            left: '53.333%',
            top: '46.667%',
            width: '11.333%',
            height: '32.296%',
            transform:
              'translate3d(calc(var(--px) * 11px), calc(var(--py) * 7px), 0)',
          }}
        >
          <div className="animate-carton-sway-1 relative h-full w-full">
            <img
              src="/assets/hero-layers/carton-lotus.png"
              alt=""
              className="h-full w-full select-none object-contain drop-shadow-[0_12px_18px_rgba(61,44,24,0.16)] transition-transform duration-300 group-hover/carton:scale-[1.03]"
            />
            <CondensationOverlay
              density="subtle"
              className="inset-x-[14%] inset-y-[18%]"
            />
          </div>
        </div>

        {/* 5b. Organic 1000ml */}
        <div
          aria-hidden="true"
          onMouseEnter={() => triggerSplash(73.5, 62, '%', 10, 52)}
          onClick={(e) => {
            e.stopPropagation();
            triggerSplash(73.5, 62, '%', 14, 62);
          }}
          className="group/carton absolute z-10 cursor-pointer will-change-transform"
          style={{
            left: '66.250%',
            top: '40.815%',
            width: '14.958%',
            height: '48.889%',
            transform:
              'translate3d(calc(var(--px) * 16px), calc(var(--py) * 10px), 0)',
          }}
        >
          <div className="animate-carton-sway-2 relative h-full w-full">
            <img
              src="/assets/hero-layers/carton-organic.png"
              alt=""
              className="h-full w-full select-none object-contain drop-shadow-[0_16px_24px_rgba(32,52,32,0.18)] transition-transform duration-300 group-hover/carton:scale-[1.03]"
            />
            <CondensationOverlay className="inset-x-[16%] inset-y-[16%]" />
          </div>
        </div>

        {/* 5c. Citrus 330ml */}
        <div
          aria-hidden="true"
          onMouseEnter={() => triggerSplash(87, 65, '%', 9, 44)}
          onClick={(e) => {
            e.stopPropagation();
            triggerSplash(87, 65, '%', 12, 54);
          }}
          className="group/carton absolute z-10 cursor-pointer will-change-transform"
          style={{
            left: '81.500%',
            top: '51.556%',
            width: '11.542%',
            height: '29.704%',
            transform:
              'translate3d(calc(var(--px) * 13px), calc(var(--py) * 8px), 0)',
          }}
        >
          <div className="animate-carton-sway-3 relative h-full w-full">
            <img
              src="/assets/hero-layers/carton-citrus.png"
              alt=""
              className="h-full w-full select-none object-contain drop-shadow-[0_12px_18px_rgba(61,44,24,0.16)] transition-transform duration-300 group-hover/carton:scale-[1.03]"
            />
            <CondensationOverlay
              density="subtle"
              className="inset-x-[15%] inset-y-[18%]"
            />
          </div>
        </div>

        {/* Layer 5d: Silky Coconut Water Pouring Stream into the Open Half Coconut */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 will-change-transform"
          style={{
            left: '58.4%',
            top: '68.6%',
            width: '12.5%',
            height: '22%',
            transform:
              'translate3d(calc(var(--px) * 17px), calc(var(--py) * 10px), 0)',
          }}
        >
          <CoconutPouringStream className="h-full w-full" />
        </div>

        {/* Layer 6: Foreground Coconuts & Kumquats (high parallax depth + hover bounce/spin) */}
        <div
          aria-hidden="true"
          onMouseEnter={() => triggerSplash(68, 84, '%', 10, 48)}
          onClick={(e) => {
            e.stopPropagation();
            triggerSplash(68, 84, '%', 12, 56);
          }}
          className="group/coco absolute z-20 cursor-pointer will-change-transform"
          style={{
            left: '59.375%',
            top: '74.074%',
            width: '18.208%',
            height: '19.556%',
            transform:
              'translate3d(calc(var(--px) * 20px), calc(var(--py) * 12px), 0)',
          }}
        >
          <img
            src="/assets/hero-layers/coconuts-fg.png"
            alt=""
            className="h-full w-full select-none object-contain transition-transform duration-300 ease-out group-hover/coco:-translate-y-1.5 group-hover/coco:rotate-2 group-hover/coco:scale-[1.04]"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 will-change-transform"
          style={{
            left: '87.125%',
            top: '76.519%',
            width: '4.625%',
            height: '5.037%',
            transform:
              'translate3d(calc(var(--px) * 18px), calc(var(--py) * 11px), 0)',
          }}
        >
          <img
            src="/assets/hero-layers/kumquat-fg.png"
            alt=""
            className="h-full w-full select-none object-contain"
          />
        </div>

        {/* Layer 7: Interactive Water Ripples & Water Splash Bursts */}
        <WaterRippleLayer ripples={ripples} tone="light" />
        <WaterSplashLayer bursts={bursts} className="z-30" />

        {/* Layer 8: Christmas Theme Overlays on Banner */}
        <FrostCorner
          position="tl"
          className="h-24 w-24 opacity-65 sm:h-36 sm:w-36 md:h-44 md:w-44"
        />
        <FrostCorner
          position="tr"
          className="h-24 w-24 opacity-65 sm:h-36 sm:w-36 md:h-44 md:w-44"
        />

        {/* Festive draped Christmas string lights along top edge */}
        <ChristmasStringLights
          className="absolute inset-x-0 top-0 z-20 h-9 sm:h-12 md:h-14"
          bulbCount={22}
          wireColor="rgba(7, 91, 55, 0.55)"
          droop={14}
        />

        {/* Subtle snow dusting along bottom edge of banner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-3 opacity-80 sm:h-4"
        >
          <SnowDriftCap className="h-full w-full rotate-180" />
        </div>

        {/* Clickable "Khám phá ngay" artwork positioned in the open sand below the sandcastle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerSplash(41, 74, '%', 12, 58);
            onExplore?.();
          }}
          aria-label="Khám phá ngay 6 hương vị nước dừa COCOXIM"
          className="group absolute left-[40%] top-[69%] z-20 w-[26%] min-w-[118px] max-w-[320px] -translate-x-1/2 cursor-pointer rounded-2xl transition-transform duration-200 ease-out hover:-translate-y-1 hover:scale-[1.04] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#167442] focus-visible:ring-offset-2 sm:left-[41%] sm:top-[71%] sm:w-[23%]"
        >
          <img
            src="/assets/aistudio/Thi_t_k__ch_a_c__t_n__2__e92931af.png"
            alt="Khám phá ngay"
            className="block h-auto w-full select-none drop-shadow-[0_6px_14px_rgba(7,91,55,0.16)]"
          />
          {/* Subtle snow cap resting gently on the right shoulder of the CTA pill */}
          <SnowDriftCap
            variant="corner"
            className="absolute right-[8%] top-[23%] w-[30%] opacity-90 drop-shadow-[0_2px_4px_rgba(7,91,55,0.12)]"
          />
        </button>
      </div>
    </section>
  );
}
