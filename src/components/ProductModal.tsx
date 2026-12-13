import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CocoximProduct, STORE_LINKS, VolumeKey } from '../data/products';
import {
  calculateSavings,
  formatVND,
  getProductPriceTier,
} from '../utils/pricing';
import { CocoximPack } from './CocoximPack';
import { ShopeeIcon, TikTokIcon } from './PlatformIcons';
import {
  FloatingCoconut,
  WaterRippleLayer,
  WaterSplashLayer,
  useWaterRipples,
  useWaterSplashes,
} from './CoconutEffects';

interface ProductModalProps {
  product: CocoximProduct | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [selectedVolume, setSelectedVolume] = useState<VolumeKey>('330ml');
  const [imgError, setImgError] = useState(false);
  const { bursts: stageBursts, triggerSplash: triggerStageSplash } =
    useWaterSplashes();
  const { bursts: ctaBursts, triggerSplash: triggerCtaSplash } =
    useWaterSplashes();
  const { ripples, spawnRippleAtEvent } = useWaterRipples();

  useEffect(() => {
    if (!product) return;
    setSelectedVolume('330ml');
    setImgError(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeTier = getProductPriceTier(product, selectedVolume);
  const savings = activeTier
    ? calculateSavings(activeTier.originalPrice, activeTier.salePrice)
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      {/* Dimmed Backdrop */}
      <div
        className="absolute inset-0 bg-[#042818]/65 backdrop-blur-[3px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="animate-modal-in relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] bg-[#FFFDF6] shadow-[0_32px_80px_rgba(4,40,24,0.38)] md:grid md:grid-cols-2">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng cửa sổ chi tiết sản phẩm"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF6]/90 text-[#075B37] shadow-sm border border-[#075B37]/10 transition-colors hover:bg-[#DFF3E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#167442]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Large Product Visual */}
        <div
          onClick={spawnRippleAtEvent}
          className="group/visual relative flex min-h-[260px] items-center justify-center overflow-hidden p-8 sm:min-h-[320px] md:min-h-[460px]"
          style={{ backgroundColor: product.cardTint }}
        >
          {!imgError && (
            <img
              src={product.ingredientImage}
              alt={product.ingredientAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 ease-out group-hover/visual:scale-105"
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(255,253,246,0.35) 0%, rgba(7,46,28,0.22) 100%)',
            }}
            aria-hidden="true"
          />

          <WaterRippleLayer ripples={ripples} tone="aqua" />

          <FloatingCoconut
            className="absolute bottom-5 left-5 z-20 h-11 w-11 transition-transform duration-300 ease-out group-hover/visual:-translate-y-1.5 group-hover/visual:rotate-[16deg] group-hover/visual:scale-110"
            onInteract={() => triggerStageSplash(18, 82, '%', 8, 36)}
          />

          <div
            onMouseEnter={() => triggerStageSplash(50, 50, '%', 10, 54)}
            onClick={(e) => {
              e.stopPropagation();
              triggerStageSplash(50, 50, '%', 14, 64);
            }}
            className="relative z-10 cursor-pointer transition-transform duration-300 hover:-translate-y-1.5 hover:scale-[1.03]"
          >
            <CocoximPack
              product={product}
              volume={selectedVolume}
              size={selectedVolume === '1000ml' && activeTier ? 'tall' : 'lg'}
              className={
                selectedVolume === '1000ml' && activeTier
                  ? 'scale-125'
                  : 'scale-100'
              }
            />
          </div>

          <WaterSplashLayer bursts={stageBursts} className="z-20" />
        </div>

        {/* Right: Product Info, Pricing (only if supplied), CTAs */}
        <div className="flex min-h-0 flex-col justify-between overflow-y-auto p-6 sm:p-8 md:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#795438]">
              Nước dừa COCOXIM
            </p>
            <h2
              id="product-modal-title"
              className="mt-2 text-3xl font-extrabold tracking-tight text-[#075B37]"
            >
              {product.modalTitle}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#456352]">
              {product.name}
            </p>

            <p className="mt-5 text-[15px] leading-relaxed text-[#2C4738]">
              {product.description}
            </p>

            {/* Volume Selector & Pricing — strictly only rendered when pricing data exists */}
            {product.pricing.length > 0 && activeTier && (
              <div className="mt-7 border-t border-[#075B37]/10 pt-6">
                <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#456352]">
                  Chọn dung tích
                </span>
                <div
                  className="mt-2.5 inline-flex rounded-xl bg-[#DFF3E5]/65 p-1"
                  role="tablist"
                  aria-label="Chọn dung tích sản phẩm"
                >
                  {product.pricing.map((tier) => {
                    const isSelected = tier.volume === selectedVolume;
                    return (
                      <button
                        key={tier.volume}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedVolume(tier.volume)}
                        className={`rounded-lg px-5 py-2 text-sm font-bold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#167442] ${
                          isSelected
                            ? 'bg-[#167442] text-[#FFFDF6] shadow-sm'
                            : 'text-[#075B37] hover:bg-white/60'
                        }`}
                      >
                        {tier.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-3xl font-extrabold tabular-nums text-[#075B37]">
                    {formatVND(activeTier.salePrice)}
                  </span>
                  <span className="text-base tabular-nums text-[#6B7F73] line-through">
                    {formatVND(activeTier.originalPrice)}
                  </span>
                  {savings > 0 && (
                    <span className="text-sm font-semibold tabular-nums text-[#795438]">
                      Tiết kiệm {formatVND(savings)}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Purchase Links */}
          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={STORE_LINKS.shopee}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => triggerCtaSplash(28, 50, '%', 10, 44)}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#EE4D2D] px-5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d84326] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE4D2D] focus-visible:ring-offset-2"
            >
              <ShopeeIcon className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">Mua trên Shopee</span>
            </a>
            <a
              href={STORE_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => triggerCtaSplash(72, 50, '%', 10, 44)}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#111315] px-5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#23272c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111315] focus-visible:ring-offset-2"
            >
              <TikTokIcon className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">TikTok Shop</span>
            </a>
            <WaterSplashLayer bursts={ctaBursts} className="z-20" />
          </div>
        </div>
      </div>
    </div>
  );
}
