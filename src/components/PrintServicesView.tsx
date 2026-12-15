import React, { useMemo, useRef, useState } from 'react';
import {
  ADVERTISING_PACKAGES,
  HERO_BANNER_IMAGE,
  SERVICE_CATEGORIES,
  SIGNAGE_SHOWCASE_IMAGE,
  SPEED_OPTIONS,
} from '../data/catalog';
import {
  AR_AD_PACKAGES,
  AR_SERVICE_COPY,
  Language,
  TRANSLATIONS,
  localizeSpec,
} from '../i18n/translations';
import {
  ActivePage,
  AdvertisingPackage,
  ArtworkFile,
  CartItem,
  SavedQuote,
  ServiceId,
} from '../types';
import { ResilientImage } from './ResilientImage';

interface PrintServicesViewProps {
  lang: Language;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
  onAddToCart: (item: CartItem) => void;
  savedQuotes: SavedQuote[];
  onSaveQuote: (quote: SavedQuote) => void;
}

export const PrintServicesView: React.FC<PrintServicesViewProps> = ({
  lang,
  onNavigate,
  onAddToCart,
  savedQuotes,
  onSaveQuote,
}) => {
  const t = TRANSLATIONS[lang];
  const [serviceId, setServiceId] = useState<ServiceId>('cards');
  const [selectedSizeIdx, setSelectedSizeIdx] = useState<number>(0);
  const [selectedStockIdx, setSelectedStockIdx] = useState<number>(0);
  const [selectedQtyIdx, setSelectedQtyIdx] = useState<number>(1);
  const [selectedSpeedIdx, setSelectedSpeedIdx] = useState<number>(0);
  const [artwork, setArtwork] = useState<ArtworkFile | null>({
    name: 'GulfMasters_Campaign_v3.pdf',
    sizeLabel: '14.2 MB',
  });
  const [proofEmail, setProofEmail] = useState<string>('');
  const [finishingNotes, setFinishingNotes] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [quoteConfirmationId, setQuoteConfirmationId] = useState<string | null>(null);
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);
  const [isDraggingFile, setIsDraggingFile] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeCategory = useMemo(
    () => SERVICE_CATEGORIES.find((cat) => cat.id === serviceId) ?? SERVICE_CATEGORIES[0],
    [serviceId],
  );

  const getCategoryDisplay = (cat: (typeof SERVICE_CATEGORIES)[number]) => {
    if (lang === 'ar' && AR_SERVICE_COPY[cat.id]) {
      return AR_SERVICE_COPY[cat.id];
    }
    return {
      name: cat.name,
      subtitle: cat.subtitle,
      startingPrice: cat.startingPrice,
    };
  };

  const currentSize = activeCategory.sizes[selectedSizeIdx] ?? activeCategory.sizes[0];
  const currentStock = activeCategory.stocks[selectedStockIdx] ?? activeCategory.stocks[0];
  const currentQty = activeCategory.quantities[selectedQtyIdx] ?? activeCategory.quantities[0];
  const currentSpeed = SPEED_OPTIONS[selectedSpeedIdx] ?? SPEED_OPTIONS[0];

  const { total, unitPrice } = useMemo(() => {
    const computedTotal =
      (currentQty.basePrice * currentSize.mult + currentStock.add) * currentSpeed.rushMult;
    const computedUnit = computedTotal / currentQty.qty;
    return {
      total: computedTotal,
      unitPrice: computedUnit,
    };
  }, [currentQty, currentSize, currentStock, currentSpeed]);

  const handleSelectService = (newId: ServiceId) => {
    setServiceId(newId);
    setSelectedSizeIdx(0);
    setSelectedStockIdx(0);
    setSelectedQtyIdx(newId === 'cards' ? 1 : 0);
    setQuoteConfirmationId(null);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024 * 1024) {
      return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleFilePicked = (file?: File) => {
    if (!file) return;
    setArtwork({
      name: file.name,
      sizeLabel: formatFileSize(file.size),
    });
  };

  const handleSelectAdvertisingPackage = (pkg: AdvertisingPackage) => {
    const targetCategory = SERVICE_CATEGORIES.find((cat) => cat.id === pkg.serviceId);
    if (!targetCategory) return;

    const sizeIndex = targetCategory.sizes.findIndex((s) => s.label === pkg.sizeLabel);
    const stockIndex = targetCategory.stocks.findIndex((s) => s.label === pkg.stockLabel);
    const qtyIndex = targetCategory.quantities.findIndex((q) => q.qty === pkg.qty);

    setServiceId(pkg.serviceId);
    setSelectedSizeIdx(sizeIndex >= 0 ? sizeIndex : 0);
    setSelectedStockIdx(stockIndex >= 0 ? stockIndex : 0);
    setSelectedQtyIdx(qtyIndex >= 0 ? qtyIndex : 0);
    setSelectedSpeedIdx(0);
    setQuoteConfirmationId(null);

    const builderEl = document.getElementById('quote-builder');
    if (builderEl) {
      builderEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestQuote = () => {
    if (proofEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(proofEmail.trim())) {
      setEmailError(t.proofEmailError);
      return;
    }
    setEmailError('');

    const quoteNum = `GM-${Math.floor(4092 + Math.random() * 5800)}`;
    const newQuote: SavedQuote = {
      id: quoteNum,
      serviceName: activeCategory.name,
      size: currentSize.label,
      stock: currentStock.label,
      qty: currentQty.qty,
      speed: currentSpeed.label,
      total,
      unitPrice,
      email: proofEmail.trim() || 'marketing@company.com',
      notes: finishingNotes.trim(),
      artworkName: artwork ? artwork.name : null,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    onSaveQuote(newQuote);
    setQuoteConfirmationId(quoteNum);
  };

  const handleAddPrintRunToCart = () => {
    const localizedCat = getCategoryDisplay(activeCategory);
    const localizedSize = localizeSpec(currentSize.label, lang);
    const localizedStock = localizeSpec(currentStock.label, lang);
    const localizedSpeed = localizeSpec(currentSpeed.label, lang);

    onAddToCart({
      id: `print-${serviceId}-${Date.now()}`,
      kind: 'print',
      title: localizedCat.name,
      subtitle: `${localizedSize} • ${localizedStock}`,
      unitPrice: Number(total.toFixed(2)),
      quantity: 1,
      specs: [
        `${currentQty.qty.toLocaleString()} ${currentQty.qty === 1 ? t.unitSingular : t.unitPlural}`,
        localizedSpeed,
        ...(artwork ? [artwork.name] : []),
        ...(finishingNotes.trim() ? [finishingNotes.trim()] : []),
      ],
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const shortSizeReadout = localizeSpec(currentSize.label, lang).split(' (')[0];
  const activeCatDisplay = getCategoryDisplay(activeCategory);

  return (
    <main className="flex-1">
      {/* Hero Split */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-10 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                role="status"
                className="inline-flex items-center rounded-full bg-light-surface-variant text-light-on-surface-variant px-3 py-1 font-label text-label-md"
              >
                <span>{t.heroBadge}</span>
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">{t.heroTechTag}</span>
            </div>

            <h1 className="font-headline text-headline-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              {t.heroHeadline}
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {t.heroBody}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#quote-builder"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container"
              >
                <span>{t.heroPrimaryCta}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('tools')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-6 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container"
              >
                <span>{t.heroSecondaryCta}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shadow-sm">
              <ResilientImage
                src={HERO_BANNER_IMAGE}
                alt={t.heroImageCaption}
                className="w-full aspect-video object-cover"
                fallbackIcon="print"
                fallbackLabel={t.brandName}
              />
              <div className="px-5 py-3.5 bg-light-surface-container-low border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
                <span className="font-body text-body-sm text-light-on-surface-variant">{t.heroImageCaption}</span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">{t.heroImageTag}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Category Selector + Split Quote Configurator */}
      <section id="quote-builder" className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                {t.builderTitle}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">{t.builderSubtitle}</p>
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">{t.builderCurrencyNote}</span>
          </div>

          {/* 4 Service Category Cards */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
            role="tablist"
            aria-label={t.builderTitle}
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = category.id === serviceId;
              const display = getCategoryDisplay(category);
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectService(category.id)}
                  className={`text-start rounded-lg p-4 flex flex-col justify-between gap-2 transition-colors duration-state-change ${
                    isSelected
                      ? 'border-2 border-light-primary bg-light-surface-container-lowest'
                      : 'border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-container-lowest hover:border-light-primary'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="material-symbols-outlined text-[22px] text-light-primary" aria-hidden="true">
                      {category.icon}
                    </span>
                    <span
                      className={`font-mono text-mono-sm tabular-nums ${
                        isSelected ? 'text-light-primary' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {display.startingPrice}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title text-title-md text-light-on-surface">{display.name}</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      {display.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Split Configurator Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Columns: Spec Controls & Artwork Upload */}
            <div className="lg:col-span-7 flex flex-col gap-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6">
              {/* 1. Size / Format */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-md text-light-on-surface">{t.step1Title}</span>
                  <span id="selected-size-readout" className="font-mono text-mono-sm text-light-on-surface-variant">
                    {shortSizeReadout}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {activeCategory.sizes.map((sizeOpt, index) => {
                    const active = index === selectedSizeIdx;
                    return (
                      <button
                        key={sizeOpt.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setSelectedSizeIdx(index);
                          setQuoteConfirmationId(null);
                        }}
                        className={`rounded-full border px-4 py-2 font-label text-label-md transition-colors duration-state-change ${
                          active
                            ? 'border-light-primary bg-light-primary text-light-on-primary'
                            : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                        }`}
                      >
                        <span>{localizeSpec(sizeOpt.label, lang)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Paper / Material Stock */}
              <div className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant">
                <span className="font-title text-title-md text-light-on-surface">{t.step2Title}</span>
                <div className="flex flex-wrap gap-2.5">
                  {activeCategory.stocks.map((stockOpt, index) => {
                    const active = index === selectedStockIdx;
                    const localizedName = localizeSpec(stockOpt.label, lang);
                    const label =
                      stockOpt.add > 0 ? `${localizedName} (+$${stockOpt.add})` : localizedName;
                    return (
                      <button
                        key={stockOpt.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setSelectedStockIdx(index);
                          setQuoteConfirmationId(null);
                        }}
                        className={`rounded-full border px-4 py-2 font-label text-label-md transition-colors duration-state-change ${
                          active
                            ? 'border-light-primary bg-light-primary text-light-on-primary'
                            : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                        }`}
                      >
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Quantity & 4. Turnaround */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-light-outline-variant">
                <div className="flex flex-col gap-3">
                  <span className="font-title text-title-md text-light-on-surface">{t.step3Title}</span>
                  <div className="flex flex-wrap gap-2">
                    {activeCategory.quantities.map((qtyOpt, index) => {
                      const active = index === selectedQtyIdx;
                      return (
                        <button
                          key={qtyOpt.qty}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setSelectedQtyIdx(index);
                            setQuoteConfirmationId(null);
                          }}
                          className={`rounded-full border px-4 py-2 font-mono text-mono-sm tabular-nums transition-colors duration-state-change ${
                            active
                              ? 'border-light-primary bg-light-primary text-light-on-primary'
                              : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                          }`}
                        >
                          {qtyOpt.qty.toLocaleString()}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="font-title text-title-md text-light-on-surface">{t.step4Title}</span>
                  <div className="flex flex-wrap gap-2">
                    {SPEED_OPTIONS.map((speedOpt, index) => {
                      const active = index === selectedSpeedIdx;
                      return (
                        <button
                          key={speedOpt.label}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setSelectedSpeedIdx(index);
                            setQuoteConfirmationId(null);
                          }}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-label text-label-md transition-colors duration-state-change ${
                            active
                              ? 'border-light-primary bg-light-primary text-light-on-primary'
                              : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                          }`}
                        >
                          {speedOpt.isRush && (
                            <span
                              className={`material-symbols-outlined text-[16px] ${
                                active ? 'text-light-on-primary' : 'text-accent'
                              }`}
                              aria-hidden="true"
                            >
                              bolt
                            </span>
                          )}
                          <span>{localizeSpec(speedOpt.shortLabel, lang)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 5. Artwork Upload Dropzone */}
              <div id="artwork-dropzone" className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant">
                <span className="font-title text-title-md text-light-on-surface">{t.step5Title}</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.ai,.eps,.png,.jpg,.jpeg,.svg"
                  className="sr-only"
                  aria-label={t.step5Title}
                  onChange={(e) => {
                    handleFilePicked(e.target.files?.[0]);
                    e.target.value = '';
                  }}
                />
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingFile(true);
                  }}
                  onDragLeave={() => setIsDraggingFile(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingFile(false);
                    handleFilePicked(e.dataTransfer.files?.[0]);
                  }}
                  className={`rounded-lg border-2 border-dashed p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors duration-state-change ${
                    isDraggingFile
                      ? 'border-light-primary bg-light-surface-variant/50'
                      : 'border-light-outline-variant bg-light-surface-container-low'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-light-surface-variant text-light-primary inline-flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        upload_file
                      </span>
                    </span>
                    <div>
                      <p className="font-body text-body-md text-light-on-surface">{t.dropzoneTitle}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">{t.dropzoneSubtitle}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    id="attach-sample-btn"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 font-label text-label-md text-light-on-surface hover:border-light-primary transition-colors duration-state-change shrink-0"
                  >
                    {t.browseFiles}
                  </button>
                </div>

                {/* Attached Artwork Chip */}
                {artwork && (
                  <div id="attached-file-row" className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-light-surface-variant text-light-on-surface px-3.5 py-1.5 font-mono text-mono-sm">
                      <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
                        picture_as_pdf
                      </span>
                      <span dir="ltr">
                        {artwork.name} ({artwork.sizeLabel})
                      </span>
                      <button
                        type="button"
                        id="remove-artwork-btn"
                        aria-label={`${t.removeLabel} ${artwork.name}`}
                        onClick={() => setArtwork(null)}
                        className="inline-flex items-center justify-center rounded-full hover:bg-light-surface-container-high p-0.5 text-light-on-surface-variant"
                      >
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          close
                        </span>
                      </button>
                    </span>
                  </div>
                )}
              </div>

              {/* Proof Email & Notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-light-outline-variant">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">{t.proofEmailLabel}</span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute start-3.5 pointer-events-none"
                      aria-hidden="true"
                    >
                      mail
                    </span>
                    <input
                      type="email"
                      value={proofEmail}
                      onChange={(e) => {
                        setProofEmail(e.target.value);
                        if (emailError) setEmailError('');
                      }}
                      placeholder={t.proofEmailPlaceholder}
                      inputMode="email"
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest ps-10 pe-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                  {emailError && <span className="font-body text-body-sm text-light-error">{emailError}</span>}
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">{t.finishingNotesLabel}</span>
                  <input
                    type="text"
                    value={finishingNotes}
                    onChange={(e) => setFinishingNotes(e.target.value)}
                    placeholder={t.finishingNotesPlaceholder}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </label>
              </div>
            </div>

            {/* Right 5 Columns: Sticky Live Quote Summary */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-4">
              <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-sm flex flex-col gap-5">
                <header className="flex items-start justify-between gap-3 pb-4 border-b border-light-outline-variant">
                  <div>
                    <h3 className="font-headline text-headline-md text-light-on-surface">{t.summaryTitle}</h3>
                    <p id="summary-service-name" className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      {activeCatDisplay.name}
                    </p>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-light-surface-variant text-light-primary px-3 py-1 font-label text-label-md shrink-0">
                    {t.summaryStatus}
                  </span>
                </header>

                <dl className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="font-body text-body-sm text-light-on-surface-variant">{t.sumDimensions}</dt>
                    <dd id="sum-size" className="font-mono text-mono-sm text-light-on-surface text-end">
                      {localizeSpec(currentSize.label, lang)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="font-body text-body-sm text-light-on-surface-variant">{t.sumStock}</dt>
                    <dd id="sum-stock" className="font-mono text-mono-sm text-light-on-surface text-end">
                      {localizeSpec(currentStock.label, lang)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="font-body text-body-sm text-light-on-surface-variant">{t.sumQuantity}</dt>
                    <dd id="sum-qty" className="font-mono text-mono-sm text-light-on-surface tabular-nums text-end">
                      {currentQty.qty.toLocaleString()} {currentQty.qty === 1 ? t.unitSingular : t.unitPlural}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="font-body text-body-sm text-light-on-surface-variant">{t.sumTurnaround}</dt>
                    <dd id="sum-speed" className="font-mono text-mono-sm text-light-on-surface text-end">
                      {localizeSpec(currentSpeed.label, lang)}
                    </dd>
                  </div>
                  {artwork && (
                    <div className="flex items-center justify-between gap-4">
                      <dt className="font-body text-body-sm text-light-on-surface-variant">{t.sumArtwork}</dt>
                      <dd dir="ltr" className="font-mono text-mono-sm text-light-primary text-end truncate max-w-[210px]">
                        {artwork.name}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="rounded-md bg-light-surface-container-low p-4 flex items-center justify-between gap-4">
                  <div>
                    <span className="font-label text-label-md text-light-on-surface-variant block">
                      {t.estimatedTotal}
                    </span>
                    <span id="sum-unit" className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      ${unitPrice.toFixed(2)} / {t.perUnit}
                    </span>
                  </div>
                  <span id="sum-total" dir="ltr" className="font-headline text-headline-lg text-light-primary tabular-nums">
                    ${total.toFixed(2)}
                  </span>
                </div>

                {quoteConfirmationId && (
                  <div
                    id="quote-confirmation"
                    role="status"
                    className="rounded-md bg-light-surface-variant p-3.5 flex items-center gap-2.5 text-light-primary"
                  >
                    <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-body text-body-sm">{t.quoteSavedBanner(quoteConfirmationId)}</span>
                  </div>
                )}

                <div className="flex flex-col gap-3">
                  <button
                    id="submit-quote-btn"
                    type="button"
                    onClick={handleRequestQuote}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3.5 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container"
                  >
                    <span>{t.requestCustomQuote}</span>
                  </button>

                  <button
                    id="add-quote-to-cart-btn"
                    type="button"
                    onClick={handleAddPrintRunToCart}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-6 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container"
                  >
                    <span>{addedFeedback ? t.addedPrintRunToCart : t.addPrintRunToCart}</span>
                  </button>
                </div>
              </article>

              {savedQuotes.length > 0 && (
                <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface">{t.recentSavedQuotes}</span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {t.savedCount(savedQuotes.length)}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    {savedQuotes.slice(0, 3).map((q) => (
                      <div
                        key={q.id}
                        className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="font-mono text-mono-sm text-light-primary" dir="ltr">
                            #{q.id}
                          </p>
                          <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                            {q.serviceName} • {q.qty.toLocaleString()} {q.qty === 1 ? t.unitSingular : t.unitPlural}
                          </p>
                        </div>
                        <span dir="ltr" className="font-mono text-mono-sm text-light-on-surface tabular-nums shrink-0">
                          ${q.total.toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* Advertising & Signage Spotlight */}
      <section id="advertising-spotlight" className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <ResilientImage
              src={SIGNAGE_SHOWCASE_IMAGE}
              alt={t.spotlightTitle}
              className="w-full aspect-[4/3] object-cover rounded-lg border border-light-outline-variant"
              fallbackIcon="campaign"
              fallbackLabel={t.spotlightTitle}
            />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface">
                {t.spotlightTitle}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1.5 max-w-prose">
                {t.spotlightBody}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
              {ADVERTISING_PACKAGES.map((pkg) => {
                const arPkg = lang === 'ar' ? AR_AD_PACKAGES[pkg.id] : undefined;
                return (
                  <div
                    key={pkg.id}
                    className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <h3 className="font-title text-title-md text-light-on-surface">
                        {arPkg ? arPkg.title : pkg.title}
                      </h3>
                      <p className="font-mono text-mono-sm text-light-on-surface-variant mt-1">
                        {arPkg ? arPkg.specs : pkg.specs}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                      <span dir="ltr" className="font-mono text-mono-md text-light-primary tabular-nums">
                        ${pkg.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSelectAdvertisingPackage(pkg)}
                        className="font-label text-label-md text-light-primary underline underline-offset-4 hover:opacity-80"
                      >
                        {t.selectBtn}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
