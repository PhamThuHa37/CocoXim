import { STORE_LINKS } from '../data/products';
import { ShopeeIcon, TikTokIcon } from './PlatformIcons';
import { WaterSplashLayer, useWaterSplashes } from './CoconutEffects';

export function BuyNowSection() {
  const { bursts, triggerSplash } = useWaterSplashes();

  return (
    <section
      id="mua-ngay"
      className="relative z-10 scroll-mt-16 bg-transparent py-20 text-[#FFFDF6] sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <h2
          className="text-balance text-[clamp(1.85rem,3.6vw,2.85rem)] font-extrabold leading-tight tracking-tight text-[#FFFDF6]"
          style={{ textShadow: '0 2px 16px rgba(4, 38, 20, 0.55)' }}
        >
          MỞ NẮP TIỆN LỢI, VỊ NGON TƯƠI MÁT
          <br />
          MUA NGAY COCOXIM
        </h2>
        <p
          className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#FFFDF6]/95 sm:text-lg"
          style={{ textShadow: '0 1px 10px rgba(4, 38, 20, 0.55)' }}
        >
          Chọn ngay hương vị yêu thích và tận hưởng sự tươi mát từ COCOXIM.
        </p>

        <div className="relative mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          {/* Shopee Button */}
          <a
            href={STORE_LINKS.shopee}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => triggerSplash(32, 50, '%', 10, 48)}
            className="inline-flex h-14 min-w-[260px] items-center justify-center gap-3 rounded-full bg-[#EE4D2D] px-8 text-base font-bold tracking-wide text-white shadow-[0_14px_32px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-[#d84326] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D68A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#075B37]"
          >
            <ShopeeIcon className="h-6 w-6 shrink-0" />
            <span className="whitespace-nowrap">MUA NGAY TRÊN SHOPEE</span>
          </a>

          {/* TikTok Shop Button */}
          <a
            href={STORE_LINKS.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => triggerSplash(68, 50, '%', 10, 48)}
            className="inline-flex h-14 min-w-[260px] items-center justify-center gap-3 rounded-full border border-white/15 bg-[#0F1113] px-8 text-base font-bold tracking-wide text-white shadow-[0_14px_32px_rgba(0,0,0,0.26)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-[#25F4EE]/60 hover:bg-[#1a1d21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25F4EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#075B37]"
          >
            <span className="relative flex items-center justify-center">
              <TikTokIcon className="h-6 w-6 text-[#25F4EE] translate-x-[-1.5px] translate-y-[-1px] opacity-80" />
              <TikTokIcon className="absolute h-6 w-6 text-[#FE2C55] translate-x-[1.5px] translate-y-[1px] opacity-80" />
              <TikTokIcon className="absolute h-6 w-6 text-white" />
            </span>
            <span className="whitespace-nowrap">MUA NGAY TRÊN TIKTOK SHOP</span>
          </a>

          <WaterSplashLayer bursts={bursts} className="z-20" />
        </div>
      </div>
    </section>
  );
}
