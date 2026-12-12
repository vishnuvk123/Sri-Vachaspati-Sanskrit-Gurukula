import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useActiveSection, type NavSectionId } from '../../hooks/useActiveSection';
import { PROFILE_DATA } from '../../data/profile';
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher';

export const Navbar: React.FC = () => {
  const { t, pick } = useLanguage();
  const activeSection = useActiveSection();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems: { id: NavSectionId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'education', label: t.nav.education },
    { id: 'career', label: t.nav.career },
    { id: 'works', label: t.nav.works },
    { id: 'theatre', label: t.nav.theatre },
    { id: 'media', label: t.nav.media },
    { id: 'awards', label: t.nav.awards },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleLinkClick = (id: NavSectionId) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#281713]/95 backdrop-blur-md border-b border-[#C6A15B]/25 shadow-lg shadow-[#1D0F0C]/20'
          : 'bg-gradient-to-b from-[#1D0F0C]/90 via-[#281713]/70 to-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#C6A15B] focus:text-[#281713] focus:rounded"
      >
        {t.nav.skipToContent}
      </a>

      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-[4.5rem] items-center justify-between gap-2 sm:gap-4">
          {/* Typographic Monogram + Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="flex items-center gap-2 sm:gap-3 group min-w-0 flex-1 lg:flex-initial"
          >
            <span
              className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/75 bg-[#1D0F0C]/80 font-editorial text-xs sm:text-sm font-semibold tracking-wider text-[#DFC388] transition-colors group-hover:border-[#DFC388] group-hover:bg-[#C6A15B]/15"
              aria-hidden="true"
            >
              {pick(PROFILE_DATA.monogram)}
            </span>
            <span className="flex flex-col min-w-0">
              <span className="font-editorial text-sm sm:text-lg font-semibold leading-none text-[#FCFAF5] tracking-wide truncate">
                {pick(PROFILE_DATA.honorificName)}
              </span>
              <span className="hidden sm:block mt-1 text-[11px] tracking-[0.14em] uppercase text-[#C6A15B] truncate">
                {pick(PROFILE_DATA.roles[0])}
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-2 xl:px-2.5 py-2 text-xs xl:text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-[#DFC388]'
                      : 'text-[#F5EFDF]/80 hover:text-[#FCFAF5]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      className="absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-[#C6A15B]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#C6A15B]/40 text-[#F5EFDF] hover:bg-[#C6A15B]/15 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-[#281713] border-t border-[#C6A15B]/25 shadow-2xl"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[44px] items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#C6A15B]/15 text-[#DFC388] border border-[#C6A15B]/40'
                        : 'text-[#F5EFDF]/85 hover:bg-[#3A221C] hover:text-[#FCFAF5]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#C6A15B]" />}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
