import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COCOXIM_PRODUCTS, CocoximProduct } from '../data/products';
import { CocoximPack } from './CocoximPack';
import {
  AmbientSnowflakes,
  FrostCorner,
  SnowDriftCap,
} from './ChristmasEffects';
import {
  FloatingCoconut,
  WaterRippleLayer,
  WaterSplashLayer,
  useWaterRipples,
  useWaterSplashes,
} from './CoconutEffects';

interface FlavorsSectionProps {
  onSelectProduct: (product: CocoximProduct) => void;
}

interface FlavorCardProps {
  product: CocoximProduct;
  index: number;
  hasImageError: boolean;
  onImageError: () => void;
  onSelect: () => void;
}

function FlavorCard({
  product,
  index,
  hasImageError,
  onImageError,
  onSelect,
}: FlavorCardProps) {
  const { bursts, triggerSplash } = useWaterSplashes();

  return (
    <div
      role="listitem"
      className="w-[82vw] max-w-[320px] shrink-0 snap-center sm:w-auto sm:max-w-none"
    >
      <button
        type="button"
        onMouseEnter={() => triggerSplash(50, 48, '%', 9, 44)}
        onClick={() => {
          triggerSplash(50, 48, '%', 12, 54);
          onSelect();
        }}
        aria-label={`Xem chi tiết sản phẩm ${product.name}`}
        className="group relative flex h-full w-full flex-col overflow-hidden rounded-[24px] border border-[#075B37]/10 text-left transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#167442]/30 hover:shadow-[0_22px_45px_rgba(7,91,55,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#167442] focus-visible:ring-offset-2"
        style={{ backgroundColor: product.cardTint }}
      >
        {/* Visual Stage */}
        <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden">
          {!hasImageError ? (
            <img
              src={product.ingredientImage}
              alt={product.ingredientAlt}
              referrerPolicy="no-referrer"
              onError={onImageError}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div
              className="absolute inset-0"
              style={{ backgroundColor: product.cardTint }}
            />
          )}

          {/* Subtle natural wash so carton pops crisply */}
          <div
            className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-75"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,253,246,0.18) 0%, rgba(7,46,28,0.22) 100%)',
            }}
            aria-hidden="true"
          />

          {/* Soft light sweep on hover */}
          <div
            className="pointer-events-none absolute -inset-y-8 -left-1/2 w-1/2 -skew-x-12 bg-white/25 opacity-0 blur-md transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
            aria-hidden="true"
          />

          {/* Subtle Christmas frost corner & snow cap */}
          <FrostCorner position="tl" className="h-14 w-14 opacity-55" />
          <SnowDriftCap
            variant="corner"
            className="pointer-events-none absolute right-3 top-0 z-10 w-16 opacity-80"
          />

          {/* Subtle mini coconut rotating gently when user hovers product card */}
          <FloatingCoconut
            className="pointer-events-none absolute bottom-3 left-3 z-10 h-8 w-8 opacity-90 transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:rotate-[18deg] group-hover:scale-110"
            floatDelay={`${index * -0.7}s`}
          />

          {/* Product Carton */}
          <div
            className="animate-gentle-float relative z-10 transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-108"
            style={{ animationDelay: `${index * -0.85}s` }}
          >
            <CocoximPack product={product} size="md" />
          </div>

          {/* Coconut water splash burst on hover / click */}
          <WaterSplashLayer bursts={bursts} className="z-20" />
        </div>

        {/* Card Footer Metadata */}
        <div className="flex flex-1 flex-col justify-between gap-3 bg-[#FFFDF6] p-6">
          <div>
            <h3 className="text-xl font-bold text-[#075B37] transition-colors group-hover:text-[#167442]">
              {product.name}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#456352]">
              {product.shortNote}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 text-sm font-semibold text-[#167442]">
            <span>Xem chi tiết</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </button>
    </div>
  );
}

export function FlavorsSection({ onSelectProduct }: FlavorsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const { ripples, spawnRippleAtEvent } = useWaterRipples();

  return (
    <section
      id="huong-vi"
      onClick={spawnRippleAtEvent}
      className="relative scroll-mt-16 overflow-hidden bg-[#FFFDF6] py-20 sm:py-28"
    >
      <AmbientSnowflakes color="#167442" />
      <WaterRippleLayer ripples={ripples} tone="aqua" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-[clamp(1.75rem,3.4vw,2.65rem)] font-extrabold leading-tight tracking-tight text-[#075B37]">
            KHÁM PHÁ 6 HƯƠNG VỊ NƯỚC DỪA COCOXIM
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#355241] sm:text-lg">
            Mỗi hương vị mang đến một trải nghiệm riêng, giúp bạn tận hưởng sự
            đa dạng và mới mẻ từ những sản phẩm nước dừa COCOXIM.
          </p>
        </div>

        {/* Desktop 3-col Grid / Mobile horizontal snap carousel */}
        <div
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-7 sm:overflow-visible sm:pb-0 lg:grid-cols-3"
          role="list"
          aria-label="Danh sách 6 hương vị nước dừa COCOXIM"
        >
          {COCOXIM_PRODUCTS.map((product, idx) => (
            <FlavorCard
              key={product.id}
              product={product}
              index={idx}
              hasImageError={Boolean(failedImages[product.id])}
              onImageError={() =>
                setFailedImages((prev) => ({
                  ...prev,
                  [product.id]: true,
                }))
              }
              onSelect={() => onSelectProduct(product)}
            />
          ))}
        </div>

        {/* Subtle mobile scroll cue text */}
        <p className="mt-2 text-center text-xs text-[#5B7566] sm:hidden">
          Vuốt ngang để khám phá đủ 6 hương vị
        </p>
      </div>
    </section>
  );
}
