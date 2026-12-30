import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[#F0DFD0] bg-white/95 backdrop-blur-xs transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_1px_12px_rgba(2,1,32,0.04)]' : ''
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="font-editorial whitespace-nowrap shrink-0 text-[21px] font-bold tracking-[0.06em] text-[#020120] transition-opacity hover:opacity-80"
        >
          {siteConfig.brand.name}
        </a>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary navigation"
        >
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-[14px] font-medium text-[#554336] transition-colors duration-150 hover:text-[#020120] hover:underline hover:decoration-[#FF8812] hover:decoration-2 hover:underline-offset-6"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#apply"
            className="hidden whitespace-nowrap shrink-0 rounded-sm bg-[#FF8812] px-5 py-2.5 text-[14px] font-semibold text-[#020120] transition-colors duration-150 hover:bg-[#D96700] hover:text-white sm:inline-flex"
          >
            Become a Creator
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#F0DFD0] text-[#020120] transition-colors hover:bg-[#FFF7EF] lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#F0DFD0] bg-white lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-4 sm:px-6">
            <a
              href="#home"
              onClick={closeMenu}
              className="flex min-h-[44px] items-center border-b border-[#F0DFD0]/70 text-[15px] font-medium text-[#020120]"
            >
              Home
            </a>
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="flex min-h-[44px] items-center border-b border-[#F0DFD0]/70 text-[15px] font-medium text-[#554336] transition-colors hover:text-[#020120]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#apply"
              onClick={closeMenu}
              className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#FF8812] px-5 py-2.5 text-[15px] font-semibold text-[#020120] transition-colors hover:bg-[#D96700] hover:text-white"
            >
              Become a Creator
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
