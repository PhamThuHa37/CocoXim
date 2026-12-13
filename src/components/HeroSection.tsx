import { useEffect, useRef } from 'react';
import { initHeroBannerCanvas } from '../webgl/heroBannerCanvas';

interface HeroSectionProps {
  onExplore?: () => void;
}

const ORIGINAL_HERO_BANNER =
  '/assets/aistudio/Thi_t_k__ch_a_c__t_n__1__855a149b.png';

export function HeroSection({ onExplore }: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // WebGL2 wind shader animating only the palm tree fronds on the original banner
  useEffect(() => {
    const cleanup = initHeroBannerCanvas(
      canvasRef.current,
      ORIGINAL_HERO_BANNER
    );
    return cleanup;
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-[#FFFDF6]"
    >
      <div className="relative w-full">
        {/* Original full banner image preserved seamlessly (acts as layout sizer + WebGL fallback) */}
        <img
          src={ORIGINAL_HERO_BANNER}
          alt="COCOXIM — Đậm vị xứ Dừa, chọn COCOXIM"
          className="block h-auto w-full select-none"
        />

        {/* WebGL2 canvas rendering the exact same banner with gentle breeze through the palm canopy */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Sunlight glow & slow-moving rays centered on the original sun */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-10"
          style={{
            left: '55.167%',
            top: '14.815%',
            width: '7.167%',
            height: '12.741%',
          }}
        >
          {/* Warm pulsing atmospheric glow */}
          <div
            className="animate-sun-glow-pulse absolute -inset-[105%] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255,238,158,0.62) 0%, rgba(255,216,96,0.24) 44%, rgba(255,216,96,0) 74%)',
            }}
          />

          {/* Slow-moving primary sunbeams */}
          <div
            className="animate-sun-rays-spin absolute -inset-[135%] rounded-full opacity-50 mix-blend-screen"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(255,244,184,0.62) 10deg, transparent 22deg, transparent 48deg, rgba(255,236,152,0.52) 58deg, transparent 70deg, transparent 98deg, rgba(255,244,184,0.58) 108deg, transparent 120deg, transparent 150deg, rgba(255,236,152,0.48) 162deg, transparent 174deg, transparent 206deg, rgba(255,244,184,0.58) 218deg, transparent 230deg, transparent 266deg, rgba(255,236,152,0.52) 278deg, transparent 290deg, transparent 322deg, rgba(255,244,184,0.55) 334deg, transparent 348deg)',
              WebkitMaskImage:
                'radial-gradient(circle, rgba(0,0,0,0.92) 18%, rgba(0,0,0,0.42) 52%, transparent 74%)',
              maskImage:
                'radial-gradient(circle, rgba(0,0,0,0.92) 18%, rgba(0,0,0,0.42) 52%, transparent 74%)',
            }}
          />

          {/* Counter-rotating subtle secondary rays */}
          <div
            className="animate-sun-rays-counter absolute -inset-[95%] rounded-full opacity-35 mix-blend-screen"
            style={{
              background:
                'conic-gradient(from 25deg, transparent 0deg, rgba(255,250,220,0.6) 12deg, transparent 26deg, transparent 120deg, rgba(255,250,220,0.6) 132deg, transparent 146deg, transparent 240deg, rgba(255,250,220,0.6) 252deg, transparent 266deg)',
              WebkitMaskImage:
                'radial-gradient(circle, black 22%, transparent 70%)',
              maskImage: 'radial-gradient(circle, black 22%, transparent 70%)',
            }}
          />

          {/* Gentle shimmering solar highlights */}
          <span
            className="animate-sun-twinkle absolute -left-[22%] top-[18%] h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_8px_#fff]"
            style={{ animationDelay: '0.4s' }}
          />
          <span
            className="animate-sun-twinkle absolute -right-[18%] bottom-[22%] h-2 w-2 rounded-full bg-[#FFF7CC] shadow-[0_0_8px_#FFE066]"
            style={{ animationDelay: '1.6s' }}
          />
        </div>

        {/* Clickable "Khám phá ngay" artwork positioned in the open sand below the sandcastle */}
        <button
          type="button"
          onClick={onExplore}
          aria-label="Khám phá ngay 6 hương vị nước dừa COCOXIM"
          className="group absolute left-[40%] top-[69%] z-10 w-[26%] min-w-[118px] max-w-[320px] -translate-x-1/2 cursor-pointer rounded-2xl transition-transform duration-200 ease-out hover:-translate-y-1 hover:scale-[1.04] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#167442] focus-visible:ring-offset-2 sm:left-[41%] sm:top-[71%] sm:w-[23%]"
        >
          <img
            src="/assets/aistudio/Thi_t_k__ch_a_c__t_n__2__e92931af.png"
            alt="Khám phá ngay"
            className="block h-auto w-full select-none drop-shadow-[0_6px_14px_rgba(7,91,55,0.16)]"
          />
        </button>
      </div>
    </section>
  );
}
