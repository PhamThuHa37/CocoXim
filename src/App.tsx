import { useCallback, useState } from 'react';
import { CocoximProduct, IMAGES } from './data/products';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FlavorsSection } from './components/FlavorsSection';
import { CombosSection } from './components/CombosSection';
import { CampaignSection } from './components/CampaignSection';
import { BuyNowSection } from './components/BuyNowSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import {
  ChristmasStringLights,
  FrostCorner,
  SnowfallOverlay,
} from './components/ChristmasEffects';
import { WaterRippleLayer, useWaterRipples } from './components/CoconutEffects';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<CocoximProduct | null>(
    null
  );
  const { ripples, spawnRippleAtEvent } = useWaterRipples();

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FFFDF6] text-[#163022]">
      {/* Continuous full-site Christmas snowfall */}
      <SnowfallOverlay />

      <Header onNavigate={handleNavigate} />

      <main>
        <HeroSection onExplore={() => handleNavigate('huong-vi')} />
        <FlavorsSection onSelectProduct={setSelectedProduct} />
        <CombosSection />
        <CampaignSection />
        <div
          onClick={spawnRippleAtEvent}
          className="relative overflow-hidden bg-[#063A1F]"
        >
          <WaterRippleLayer ripples={ripples} tone="aqua" />
          {/* Festive Christmas lights & frost accents across Bến Tre river backdrop */}
          <ChristmasStringLights
            className="absolute inset-x-0 top-0 z-20 h-11 sm:h-14"
            bulbCount={20}
            wireColor="rgba(223, 243, 229, 0.35)"
            droop={16}
          />
          <FrostCorner
            position="tl"
            tone="mint"
            className="h-28 w-28 opacity-45 sm:h-40 sm:w-40"
          />
          <FrostCorner
            position="tr"
            tone="mint"
            className="h-28 w-28 opacity-45 sm:h-40 sm:w-40"
          />
          {/* Single seamless Bến Tre coconut river backdrop across BuyNow + Footer */}
          <img
            src={IMAGES.benTreGrove}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_42%]"
          />
          {/* Subtle top sunlit mist + smooth transition into deep emerald green water */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#042b17]/38 via-[#075029]/62 to-[#063A1F]/92"
          />
          {/* Layered wave silhouette along bottom edge matching reference */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full sm:h-28"
          >
            <path
              d="M0,45 C240,95 480,10 720,45 C960,80 1200,20 1440,55 L1440,120 L0,120 Z"
              fill="#2a6845"
              fillOpacity="0.35"
            />
            <path
              d="M0,72 C280,28 560,96 840,66 C1100,38 1280,76 1440,58 L1440,120 L0,120 Z"
              fill="#194d32"
              fillOpacity="0.55"
            />
          </svg>

          <BuyNowSection />
          <Footer onNavigate={handleNavigate} />
        </div>
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
