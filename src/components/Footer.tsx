import React from 'react';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { ActivePage } from '../types';

interface FooterProps {
  lang: Language;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant mt-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col gap-2">
          <span className="font-headline text-headline-md text-light-on-surface">{t.brandName}</span>
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-xs">{t.footerTagline}</p>
        </div>
        <div className="flex flex-col gap-2 items-start">
          <span className="font-label text-label-md text-light-on-surface">{t.footerServicesCol}</span>
          <button
            type="button"
            onClick={() => onNavigate('print', 'quote-builder')}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary text-start transition-colors duration-state-change"
          >
            {t.navPrintServices}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('tools')}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary text-start transition-colors duration-state-change"
          >
            {t.navOfficeTools}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('print', 'advertising-spotlight')}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary text-start transition-colors duration-state-change"
          >
            {t.navAdvertising}
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md text-light-on-surface">{t.footerStorefrontCol}</span>
          <p className="font-body text-body-sm text-light-on-surface-variant">{t.footerAddress}</p>
          <p className="font-mono text-mono-sm text-light-on-surface-variant" dir="ltr">
            prepress@gulfmasters.store
          </p>
        </div>
      </div>
    </footer>
  );
};
