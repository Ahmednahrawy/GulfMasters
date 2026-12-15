import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { ActivePage } from '../types';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  activePage: ActivePage;
  cartCount: number;
  tradeMode: boolean;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
  onOpenCart: () => void;
  onEnableTradeMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  activePage,
  cartCount,
  tradeMode,
  onNavigate,
  onOpenCart,
  onEnableTradeMode,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  const handleNav = (page: ActivePage, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <>
      {/* Top Utility Strip */}
      <div className="bg-light-primary text-light-on-primary py-2 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <p className="font-body text-body-sm">{t.utilityBanner}</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNav('print', 'artwork-dropzone')}
              className="font-label text-label-md underline underline-offset-4 hover:opacity-80 whitespace-nowrap shrink-0"
            >
              {t.uploadArtwork}
            </button>
            <span aria-hidden="true" className="opacity-40">
              |
            </span>
            <button
              type="button"
              onClick={() => {
                onEnableTradeMode();
                handleNav('tools');
              }}
              className="font-label text-label-md underline underline-offset-4 hover:opacity-80 whitespace-nowrap shrink-0"
            >
              {tradeMode ? t.bulkTradeActive : t.bulkTradeAccounts}
            </button>
            <span aria-hidden="true" className="opacity-40">
              |
            </span>
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch language to Arabic' : 'التبديل إلى اللغة الإنجليزية'}
              className="inline-flex items-center gap-1.5 font-label text-label-md hover:opacity-80 whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                translate
              </span>
              <span>{lang === 'en' ? 'العربية' : 'English'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Shared Storefront Header */}
      <header className="bg-light-surface-container-lowest border-b border-light-outline-variant sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => handleNav('print')}
            className="flex items-center gap-2.5 shrink-0 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-md"
          >
            <span className="w-9 h-9 rounded-md bg-light-primary text-light-on-primary inline-flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                print
              </span>
            </span>
            <span className="font-headline text-headline-md text-light-on-surface tracking-tight whitespace-nowrap shrink-0">
              {t.brandName}
            </span>
          </button>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleNav('print', 'advertising-spotlight')}
              className="rounded-full px-4 py-2 font-label text-label-md text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              {t.navAdvertising}
            </button>
            <button
              type="button"
              onClick={() => handleNav('print')}
              aria-current={activePage === 'print' ? 'page' : undefined}
              className={`rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                activePage === 'print'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface'
              }`}
            >
              {t.navPrintServices}
            </button>
            <button
              type="button"
              onClick={() => handleNav('tools')}
              aria-current={activePage === 'tools' ? 'page' : undefined}
              className={`rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                activePage === 'tools'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface'
              }`}
            >
              {t.navOfficeTools}
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('print', 'quote-builder')}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 font-label text-label-md text-light-on-surface hover:border-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
                request_quote
              </span>
              <span>{t.instantQuote}</span>
            </button>

            <button
              type="button"
              id="cart-button"
              onClick={onOpenCart}
              aria-label={t.shoppingCartLabel(cartCount)}
              className="inline-flex items-center gap-2 rounded-full bg-light-surface-container px-3.5 py-2 text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                shopping_bag
              </span>
              <span
                id="cart-count-badge"
                role="status"
                aria-hidden="true"
                className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md tabular-nums"
              >
                <span>{cartCount}</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 flex flex-col gap-2"
          >
            <button
              type="button"
              onClick={() => handleNav('print')}
              className={`text-start rounded-full px-4 py-2.5 font-label text-label-md ${
                activePage === 'print'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              {t.navPrintServices}
            </button>
            <button
              type="button"
              onClick={() => handleNav('print', 'advertising-spotlight')}
              className="text-start rounded-full px-4 py-2.5 font-label text-label-md text-light-on-surface hover:bg-light-surface-container"
            >
              {t.navAdvertising}
            </button>
            <button
              type="button"
              onClick={() => handleNav('tools')}
              className={`text-start rounded-full px-4 py-2.5 font-label text-label-md ${
                activePage === 'tools'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              {t.navOfficeTools}
            </button>
          </nav>
        )}
      </header>
    </>
  );
};
