import { useState } from 'react';
import {
  COCOXIM_COMBOS,
  COCOXIM_PRODUCTS,
  CocoximCombo,
  STORE_LINKS,
} from '../data/products';
import { formatVND } from '../utils/pricing';
import { CocoximPack } from './CocoximPack';
import {
  AmbientSnowflakes,
  ChristmasStringLights,
  FrostCorner,
  SnowDriftCap,
} from './ChristmasEffects';
import {
  WaterRippleLayer,
  WaterSplashLayer,
  useWaterRipples,
  useWaterSplashes,
} from './CoconutEffects';

function getProductById(id: string) {
  return COCOXIM_PRODUCTS.find((p) => p.id === id) ?? COCOXIM_PRODUCTS[0];
}

function ComboCard({ combo }: { combo: CocoximCombo }) {
  const isExperience = combo.group === 'experience';
  const [imgError, setImgError] = useState(false);
  const { bursts: visualBursts, triggerSplash: triggerVisualSplash } =
    useWaterSplashes();
  const { bursts: ctaBursts, triggerSplash: triggerCtaSplash } =
    useWaterSplashes();

  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-[28px] border border-[#075B37]/10 bg-[#FFFDF6] shadow-[0_14px_40px_rgba(7,91,55,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(7,91,55,0.11)] ${
        isExperience ? 'lg:grid lg:grid-cols-12 lg:items-stretch' : ''
      }`}
    >
      {/* Visual Pack Display */}
      {combo.comboImageUrl && !imgError ? (
        <div
          onMouseEnter={() => triggerVisualSplash(50, 52, '%', 10, 52)}
          onClick={() => triggerVisualSplash(50, 52, '%', 12, 58)}
          className={`relative cursor-pointer overflow-hidden bg-white ${
            isExperience
              ? 'flex items-center justify-center lg:col-span-6'
              : 'aspect-[16/9] w-full'
          }`}
        >
          <img
            src={combo.comboImageUrl}
            alt={combo.title}
            onError={() => setImgError(true)}
            className={`w-full transition-transform duration-500 ease-out hover:scale-[1.02] ${
              isExperience
                ? 'h-auto object-contain'
                : 'h-full object-cover object-center'
            }`}
          />
          <FrostCorner position="tl" className="h-16 w-16 opacity-50" />
          <SnowDriftCap
            variant="corner"
            className="pointer-events-none absolute right-4 top-0 z-10 w-20 opacity-85"
          />
          <WaterSplashLayer bursts={visualBursts} className="z-20" />
        </div>
      ) : (
        <div
          onMouseEnter={() => triggerVisualSplash(50, 55, '%', 10, 52)}
          onClick={() => triggerVisualSplash(50, 55, '%', 12, 58)}
          className={`relative flex cursor-pointer items-end justify-center overflow-hidden px-6 pt-12 pb-8 ${
            isExperience
              ? 'bg-gradient-to-br from-[#EEF8F1] via-[#FFFDF6] to-[#FBF3E0] lg:col-span-6 lg:min-h-[340px]'
              : 'min-h-[260px] bg-gradient-to-b from-[#EAF6EE] to-[#FFFDF6]'
          }`}
        >
          <FrostCorner position="tl" className="h-16 w-16 opacity-50" />
          <SnowDriftCap
            variant="corner"
            className="pointer-events-none absolute right-4 top-0 z-10 w-20 opacity-85"
          />
          <WaterSplashLayer bursts={visualBursts} className="z-30" />
          <div
            className="pointer-events-none absolute bottom-5 left-1/2 h-5 w-[78%] -translate-x-1/2 rounded-full bg-[#075B37]/16 blur-md"
            aria-hidden="true"
          />

          <div
            className={`relative z-10 flex items-end justify-center ${
              isExperience
                ? '-space-x-3 sm:-space-x-2'
                : combo.packCount === 6
                ? '-space-x-7 sm:-space-x-6'
                : '-space-x-3'
            }`}
          >
            {combo.packIds.map((packId, idx) => {
              const product = getProductById(packId);
              const depthOffset =
                combo.packCount === 6 && !isExperience
                  ? idx === 2 || idx === 3
                    ? 'z-30 -translate-y-2'
                    : idx === 1 || idx === 4
                    ? 'z-20 -translate-y-0.5'
                    : 'z-10 translate-y-1'
                  : isExperience
                  ? idx % 2 === 0
                    ? 'z-20 -translate-y-1'
                    : 'z-10 translate-y-1.5'
                  : idx === 1
                  ? 'z-20 -translate-y-2 scale-105'
                  : 'z-10';

              return (
                <div
                  key={`${combo.id}-${packId}-${idx}`}
                  className={`relative transition-transform duration-300 ${depthOffset}`}
                >
                  <CocoximPack
                    product={product}
                    size={isExperience ? 'sm' : 'tall'}
                    className={isExperience ? 'sm:scale-115' : ''}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Pricing & CTA */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
          isExperience ? 'lg:col-span-6 lg:justify-center lg:p-10' : ''
        }`}
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#795438]">
            {combo.volumeLabel} · Tiết kiệm {formatVND(combo.savings)}
          </p>
          <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#075B37]">
            {combo.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#3F5D4B] sm:text-[15px]">
            {combo.itemsSummary}
          </p>
        </div>

        <div className="mt-6 border-t border-[#075B37]/10 pt-5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-3xl font-extrabold tabular-nums text-[#167442] sm:text-[34px]">
              {formatVND(combo.salePrice)}
            </span>
            <span className="text-base tabular-nums text-[#6B7F73] line-through">
              {formatVND(combo.originalPrice)}
            </span>
          </div>
          <p className="mt-1 text-sm font-semibold tabular-nums text-[#795438]">
            Tiết kiệm ngay {formatVND(combo.savings)}
          </p>

          <div className="relative mt-5 inline-block w-full sm:w-auto">
            <a
              href={STORE_LINKS.shopee}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => triggerCtaSplash(50, 50, '%', 10, 46)}
              aria-label={`Mua ngay ${combo.title} trên Shopee`}
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#167442] px-6 text-sm font-bold tracking-wide text-[#FFFDF6] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#075B37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#167442] focus-visible:ring-offset-2 sm:w-auto sm:min-w-[220px]"
            >
              MUA COMBO NGAY
            </a>
            <WaterSplashLayer bursts={ctaBursts} className="z-20" />
          </div>
        </div>
      </div>
    </article>
  );
}

export function CombosSection() {
  const savingCombos = COCOXIM_COMBOS.filter((c) => c.group === 'saving');
  const experienceCombo = COCOXIM_COMBOS.find((c) => c.group === 'experience');
  const { ripples, spawnRippleAtEvent } = useWaterRipples();

  return (
    <section
      id="uu-dai"
      onClick={spawnRippleAtEvent}
      className="relative scroll-mt-16 overflow-hidden bg-[#DFF3E5]/55 py-20 sm:py-28"
    >
      <AmbientSnowflakes color="#075B37" />
      <WaterRippleLayer ripples={ripples} tone="aqua" />
      <ChristmasStringLights
        className="absolute inset-x-0 top-0 z-10 h-9 sm:h-11"
        bulbCount={18}
        wireColor="rgba(7, 91, 55, 0.35)"
        droop={12}
      />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* 3.1 Combo Tiết Kiệm */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-[clamp(1.75rem,3.4vw,2.65rem)] font-extrabold leading-tight tracking-tight text-[#075B37]">
            COMBO TIẾT KIỆM – THƯỞNG THỨC VỊ NGON, TIẾT KIỆM HƠN
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#355241] sm:text-lg">
            Tận hưởng hương vị nước dừa COCOXIM thơm ngon mỗi ngày với những lựa
            chọn combo tiết kiệm. Dễ dàng lựa chọn số lượng phù hợp với nhu cầu
            sử dụng của bạn và gia đình.
          </p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {savingCombos.map((combo) => (
            <ComboCard key={combo.id} combo={combo} />
          ))}
        </div>

        {/* 3.2 Combo Trải Nghiệm */}
        {experienceCombo && (
          <div className="mt-20 sm:mt-24">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-balance text-[clamp(1.65rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight text-[#075B37]">
                COMBO TRẢI NGHIỆM – KHÁM PHÁ ĐA DẠNG HƯƠNG VỊ
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#355241] sm:text-lg">
                Bạn yêu thích sự mới mẻ? Combo trải nghiệm COCOXIM mang đến sự
                kết hợp của nhiều hương vị nước dừa khác nhau, giúp bạn khám phá
                và lựa chọn hương vị yêu thích.
              </p>
            </div>

            <div className="mt-10">
              <ComboCard combo={experienceCombo} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
