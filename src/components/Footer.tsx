import { type FormEvent, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { CAMPAIGN_SLOGAN, NAV_ITEMS, SOCIAL_LINKS } from '../data/products';
import {
  FacebookIcon,
  InstagramIcon,
  ShopeeIcon,
  TikTokIcon,
  YouTubeIcon,
} from './PlatformIcons';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const SOCIAL_ITEMS = [
  {
    label: 'Facebook COCOXIM',
    href: SOCIAL_LINKS.facebook,
    icon: FacebookIcon,
  },
  {
    label: 'Instagram COCOXIM',
    href: SOCIAL_LINKS.instagram,
    icon: InstagramIcon,
  },
  {
    label: 'TikTok COCOXIM',
    href: SOCIAL_LINKS.tiktok,
    icon: TikTokIcon,
  },
  {
    label: 'YouTube COCOXIM',
    href: SOCIAL_LINKS.youtube,
    icon: YouTubeIcon,
  },
  {
    label: 'Shopee COCOXIM',
    href: SOCIAL_LINKS.shopee,
    icon: ShopeeIcon,
  },
] as const;

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative z-10 bg-transparent text-white">
      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-10 sm:px-8 sm:pt-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start md:gap-8">
          {/* Column 1: Brand Logo & Slogan */}
          <div className="flex flex-col items-center text-center md:col-span-4 md:items-center">
            <a
              href="#hero"
              aria-label="COCOXIM - Trang chủ"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('hero');
              }}
              className="inline-flex items-center justify-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D68A]"
            >
              <img
                src="/assets/aistudio/Thi_t_k__ch_a_c__t_n__15__ee3a40a8.png"
                alt="COCOXIM"
                className="h-24 w-auto object-contain sm:h-28"
              />
            </a>
            <p className="mt-1 text-sm font-medium text-[#F4D68A]">
              {CAMPAIGN_SLOGAN}
            </p>
          </div>

          {/* Column 2: KHÁM PHÁ vertical navigation */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-extrabold uppercase tracking-[0.08em] text-[#FFCC00]">
              KHÁM PHÁ
            </h3>
            <nav
              aria-label="Điều hướng chân trang"
              className="mt-4 flex flex-col gap-3"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className="w-fit text-[15px] font-semibold text-white/95 transition-colors hover:text-[#F4D68A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D68A] rounded"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Newsletter + Social Icon Circles */}
          <div className="md:col-span-5">
            <h3 className="text-sm font-extrabold uppercase tracking-[0.08em] text-[#FFCC00]">
              NHẬN TIN TỪ COCOXIM
            </h3>

            <form
              onSubmit={handleSubmit}
              className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email của bạn
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Email của bạn"
                className="h-11 w-full shrink-0 rounded-full bg-white px-5 text-sm font-medium text-[#163022] placeholder:text-[#5F7466] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FFCC00] sm:flex-1"
              />
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[#FFCC00] px-7 text-xs font-extrabold uppercase tracking-[0.08em] text-[#075B37] transition-colors hover:bg-[#f2c200] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                ĐĂNG KÝ
              </button>
            </form>

            {subscribed && (
              <p className="mt-2 text-xs font-medium text-[#F4D68A]">
                Cảm ơn bạn đã đăng ký nhận tin từ COCOXIM!
              </p>
            )}

            {/* Circular outlined social & store icons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {SOCIAL_ITEMS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/75 text-white transition-all duration-200 hover:border-[#FFCC00] hover:bg-white/15 hover:text-[#FFCC00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/25 pt-6 text-xs font-medium text-white/90 sm:flex-row">
          <p>© {new Date().getFullYear()} COCOXIM. Hương vị nước dừa Bến Tre.</p>
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-[#FFCC00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00] rounded cursor-pointer"
          >
            <span>Về đầu trang</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
