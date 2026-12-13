import { useEffect, useState } from 'react';
import { CocoximProduct, VolumeKey } from '../data/products';
import { CondensationOverlay } from './CoconutEffects';

interface CocoximPackProps {
  product: CocoximProduct;
  size?: 'sm' | 'md' | 'lg' | 'tall';
  volume?: VolumeKey;
  className?: string;
}

/**
 * Clean, color-coded Tetra Pak carton visual for COCOXIM flavors.
 * Automatically switches to an official product photograph when
 * `product.officialPackImageUrl` (or `officialPack1000mlImageUrl`) is provided.
 */
export function CocoximPack({
  product,
  size = 'md',
  volume,
  className = '',
}: CocoximPackProps) {
  const [imgError, setImgError] = useState(false);
  const isTallVariant = size === 'tall' || volume === '1000ml';
  const activeImageUrl =
    isTallVariant && product.officialPack1000mlImageUrl
      ? product.officialPack1000mlImageUrl
      : product.officialPackImageUrl;

  useEffect(() => {
    setImgError(false);
  }, [activeImageUrl]);

  if (activeImageUrl && !imgError) {
    const imgSizes: Record<
      NonNullable<CocoximPackProps['size']>,
      string
    > = {
      sm: 'w-[60px] h-[102px]',
      md: 'w-[116px] h-[196px]',
      tall: 'w-[96px] h-[204px]',
      lg: 'w-[168px] h-[282px]',
    };

    return (
      <div
        className={`relative flex items-center justify-center overflow-visible select-none ${imgSizes[size]} ${className}`}
        aria-label={`Hộp nước dừa COCOXIM ${product.name}`}
      >
        <img
          src={activeImageUrl}
          alt={`Hộp nước dừa COCOXIM ${product.name}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="pointer-events-none h-[126%] w-auto max-w-none object-contain drop-shadow-[0_14px_24px_rgba(7,45,26,0.28)]"
        />
        <CondensationOverlay
          density={size === 'sm' ? 'subtle' : 'normal'}
          className="inset-x-[10%] inset-y-[6%] rounded-xl"
        />
      </div>
    );
  }

  const dimensions: Record<
    NonNullable<CocoximPackProps['size']>,
    { box: string; title: string; brand: string; cap: string; vol: string }
  > = {
    sm: {
      box: 'w-[54px] h-[92px] rounded-[6px]',
      title: 'text-[7px] leading-tight',
      brand: 'text-[7.5px] tracking-[0.06em]',
      cap: 'w-4 h-2 -top-1.5',
      vol: '330ml',
    },
    md: {
      box: 'w-[104px] h-[176px] rounded-[10px]',
      title: 'text-[10px] leading-tight',
      brand: 'text-[12px] tracking-[0.08em]',
      cap: 'w-7 h-3 -top-2.5',
      vol: '330ml',
    },
    tall: {
      box: 'w-[86px] h-[180px] rounded-[8px]',
      title: 'text-[9px] leading-tight',
      brand: 'text-[10.5px] tracking-[0.08em]',
      cap: 'w-6 h-2.5 -top-2',
      vol: '1000ml',
    },
    lg: {
      box: 'w-[152px] h-[258px] rounded-[14px]',
      title: 'text-[14px] leading-tight',
      brand: 'text-[17px] tracking-[0.08em]',
      cap: 'w-10 h-4 -top-3',
      vol: '330ml',
    },
  };

  const d = dimensions[size];

  return (
    <div
      className={`relative select-none ${d.box} ${className}`}
      style={{
        backgroundColor: product.packColor,
        boxShadow:
          'inset -10px 0 18px rgba(0, 0, 0, 0.16), inset 3px 0 6px rgba(255, 255, 255, 0.22), 0 18px 34px rgba(7, 45, 26, 0.26)',
      }}
      aria-label={`Hộp nước dừa COCOXIM ${product.name}`}
    >
      {/* Screw cap */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 rounded-t-[4px] bg-[#FFFDF6] shadow-sm border border-black/10 ${d.cap}`}
        aria-hidden="true"
      />

      {/* Top foil seam */}
      <div
        className="absolute inset-x-0 top-0 h-[10%] rounded-t-[inherit]"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Right side fold shadow */}
      <div
        className="absolute inset-y-0 right-0 w-[14%] rounded-r-[inherit]"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.18) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Chilled condensation droplets */}
      <CondensationOverlay
        density={size === 'sm' ? 'subtle' : 'normal'}
        className="z-20 rounded-[inherit]"
      />

      {/* Inner label layout */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-between px-2 py-[14%] text-center">
        {/* Brand wordmark */}
        <span
          className={`font-extrabold uppercase ${d.brand}`}
          style={{ color: product.packText }}
        >
          COCOXIM
        </span>

        {/* Minimal botanical coconut emblem */}
        <div className="flex flex-col items-center gap-1.5">
          <div
            className="flex items-center justify-center rounded-full border border-white/35 bg-white/15"
            style={{
              width: size === 'sm' ? 24 : size === 'lg' ? 60 : size === 'tall' ? 38 : 44,
              height: size === 'sm' ? 24 : size === 'lg' ? 60 : size === 'tall' ? 38 : 44,
            }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 36 36"
              fill="none"
              className="h-[72%] w-[72%]"
            >
              <path
                d="M18 7C12.2 7 7.5 11.7 7.5 17.5C7.5 23.3 12.2 28 18 28C23.8 28 28.5 23.3 28.5 17.5C28.5 11.7 23.8 7 18 7Z"
                fill={product.packAccent}
                fillOpacity="0.92"
              />
              <path
                d="M18 11.2C14.5 11.2 11.7 14 11.7 17.5C11.7 21 14.5 23.8 18 23.8C21.5 23.8 24.3 21 24.3 17.5"
                stroke={product.packColor}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M21.5 6.5C24.5 5.2 27.5 6 29 8.2"
                stroke={product.packAccent}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span
            className={`font-bold uppercase tracking-wide ${d.title}`}
            style={{ color: product.packText }}
          >
            {product.modalTitle}
          </span>
        </div>

        {/* Bottom volume caption */}
        <span
          className="text-[8px] font-medium tracking-wide opacity-90"
          style={{
            color: product.packText,
            fontSize: size === 'sm' ? '6px' : size === 'lg' ? '10px' : '8px',
          }}
        >
          {d.vol}
        </span>
      </div>
    </div>
  );
}
