import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/products';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="relative z-50 bg-[#FFFDF6] border-b border-[#075B37]/10 text-[#075B37]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Official Brand Logo */}
        <a
          href="#hero"
          aria-label="COCOXIM - Trang chủ"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#167442] rounded"
        >
          <img
            src="/assets/aistudio/Thi_t_k__ch_a_c__t_n_bdd48684.png"
            alt="COCOXIM"
            className="h-14 sm:h-[60px] w-auto object-contain transition-all duration-200"
          />
        </a>

        {/* Zone 2: 4 concise single-line nav links (Mua ngay CTA is in Zone 3) */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.filter((item) => item.id !== 'mua-ngay').map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#167442] rounded text-[#163022] hover:text-[#167442] after:bg-[#167442]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('mua-ngay')}
            className="hidden md:inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-[#167442] text-[#FFFDF6] hover:bg-[#075B37] focus-visible:ring-[#167442]"
          >
            Mua ngay
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full md:hidden transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D68A]"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="border-t border-[#075B37]/10 bg-[#FFFDF6] px-5 pb-6 pt-3 text-[#075B37] shadow-lg md:hidden">
          <nav aria-label="Điều hướng trên di động" className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="flex h-12 items-center border-b border-[#075B37]/8 text-base font-medium text-[#163022] hover:text-[#167442]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('mua-ngay')}
              className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-[#167442] text-sm font-semibold text-[#FFFDF6] hover:bg-[#075B37]"
            >
              Mua ngay
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
