import React, { useMemo, useState } from 'react';
import { OFFICE_TOOLS } from '../data/catalog';
import { AR_TOOLS_COPY, AR_TOOL_CATEGORIES, Language, TRANSLATIONS } from '../i18n/translations';
import { ActivePage, CartItem, OfficeTool, ToolCategory } from '../types';
import { ResilientImage } from './ResilientImage';

interface OfficeToolsViewProps {
  lang: Language;
  tradeMode: boolean;
  onToggleTradeMode: () => void;
  onAddToCart: (item: CartItem) => void;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

const TOOL_CATEGORIES: ToolCategory[] = [
  'All Tools',
  'Cutting & Trimming',
  'Binding & Finishing',
  'Color & Prepress',
  'Bulk Paper & Packs',
];

export const OfficeToolsView: React.FC<OfficeToolsViewProps> = ({
  lang,
  tradeMode,
  onToggleTradeMode,
  onAddToCart,
  onNavigate,
}) => {
  const t = TRANSLATIONS[lang];
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory>('All Tools');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [activeToolDetail, setActiveToolDetail] = useState<OfficeTool | null>(null);
  const [addedToolId, setAddedToolId] = useState<string | null>(null);

  const getLocalizedTool = (tool: OfficeTool) => {
    if (lang === 'ar' && AR_TOOLS_COPY[tool.id]) {
      return AR_TOOLS_COPY[tool.id];
    }
    return {
      name: tool.name,
      specLine: tool.specLine,
      description: tool.description,
      leadTime: tool.leadTime,
      highlights: tool.highlights,
    };
  };

  const getCategoryLabel = (cat: string) =>
    lang === 'ar' ? AR_TOOL_CATEGORIES[cat] ?? cat : cat;

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = OFFICE_TOOLS.filter((tool) => {
      const arCopy = AR_TOOLS_COPY[tool.id];
      const matchesCat = selectedCategory === 'All Tools' || tool.category === selectedCategory;
      const matchesQuery =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.sku.toLowerCase().includes(q) ||
        tool.specLine.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        (arCopy &&
          (arCopy.name.toLowerCase().includes(q) || arCopy.specLine.toLowerCase().includes(q)));
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const getEffectivePrice = (basePrice: number) => (tradeMode ? basePrice * 0.85 : basePrice);

  const handleAddTool = (tool: OfficeTool) => {
    const copy = getLocalizedTool(tool);
    const unitPrice = Number(getEffectivePrice(tool.price).toFixed(2));
    onAddToCart({
      id: `tool-${tool.id}-${tradeMode ? 'trade' : 'std'}`,
      kind: 'tool',
      title: copy.name,
      subtitle: `SKU ${tool.sku} • ${copy.leadTime}${tradeMode ? ' • -15%' : ''}`,
      unitPrice,
      quantity: 1,
      image: tool.image,
    });
    setAddedToolId(tool.id);
    window.setTimeout(() => {
      setAddedToolId((prev) => (prev === tool.id ? null : prev));
    }, 1400);
  };

  const detailCopy = activeToolDetail ? getLocalizedTool(activeToolDetail) : null;

  return (
    <main className="flex-1">
      {/* Catalog Hero */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-10 pb-8">
        <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 md:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-light-on-surface-variant">
              <span className="font-label text-label-md text-light-primary">{t.toolsEyebrow}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-mono-sm">{t.toolsDeliveryTag}</span>
            </div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              {t.toolsHeadline}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">{t.toolsBody}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleTradeMode}
              aria-pressed={tradeMode}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                tradeMode
                  ? 'border-light-primary bg-light-primary text-light-on-primary'
                  : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                verified
              </span>
              <span>{tradeMode ? t.toolsTradeActiveBtn : t.toolsTradeApplyBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('print', 'quote-builder')}
              className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2.5 font-label text-label-md text-light-on-surface hover:border-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>{t.toolsConfigurePrintBtn}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-light-outline-variant">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={t.navOfficeTools}>
            {TOOL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-4 py-2 font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  {getCategoryLabel(category)}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute start-3.5 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.toolsSearchPlaceholder}
                aria-label={t.toolsSearchPlaceholder}
                className="w-full sm:w-64 rounded-full border border-light-outline-variant bg-light-surface-container-lowest ps-10 pe-4 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
              aria-label={t.toolsSortFeatured}
              className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 font-label text-label-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            >
              <option value="featured">{t.toolsSortFeatured}</option>
              <option value="price-asc">{t.toolsSortLowHigh}</option>
              <option value="price-desc">{t.toolsSortHighLow}</option>
            </select>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-12">
        {filteredTools.length === 0 ? (
          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-10 text-center flex flex-col items-center gap-3">
            <span className="material-symbols-outlined text-[32px] text-light-on-surface-variant" aria-hidden="true">
              inventory_2
            </span>
            <p className="font-title text-title-md text-light-on-surface">{t.toolsNoResults(searchQuery)}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Tools');
                setSearchQuery('');
              }}
              className="rounded-full bg-light-primary text-light-on-primary px-5 py-2 font-label text-label-md"
            >
              {t.toolsResetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredTools.map((tool) => {
              const copy = getLocalizedTool(tool);
              const effectivePrice = getEffectivePrice(tool.price);
              const isAdded = addedToolId === tool.id;
              return (
                <article
                  key={tool.id}
                  className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col justify-between transition-transform duration-state-change hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveToolDetail(tool)}
                      className="block w-full text-start bg-light-surface-container-low border-b border-light-outline-variant overflow-hidden"
                    >
                      {tool.image ? (
                        <ResilientImage
                          src={tool.image}
                          alt={copy.name}
                          className="w-full aspect-[4/3] object-cover"
                          fallbackIcon={tool.fallbackIcon}
                          fallbackLabel={tool.sku}
                        />
                      ) : (
                        <div className="w-full aspect-[4/3] bg-light-surface-container flex flex-col items-center justify-center gap-3 p-6 text-center">
                          <span className="w-14 h-14 rounded-xl bg-light-surface-variant text-light-primary inline-flex items-center justify-center">
                            <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                              {tool.fallbackIcon}
                            </span>
                          </span>
                          <span className="font-mono text-mono-sm text-light-on-surface-variant" dir="ltr">
                            {tool.sku}
                          </span>
                        </div>
                      )}
                    </button>

                    <div className="p-5 flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2 font-mono text-mono-sm text-light-on-surface-variant">
                        <span>{getCategoryLabel(tool.category)}</span>
                        <span dir="ltr">{tool.sku}</span>
                      </div>

                      <h2 className="font-title text-title-md text-light-on-surface">
                        <button
                          type="button"
                          onClick={() => setActiveToolDetail(tool)}
                          className="text-start hover:text-light-primary transition-colors"
                        >
                          {copy.name}
                        </button>
                      </h2>

                      <p className="font-mono text-mono-sm text-light-on-surface-variant">{copy.specLine}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2 mt-1">
                        {copy.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-4 border-t border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-baseline gap-2" dir="ltr">
                        <span className="font-headline text-title-lg text-light-primary tabular-nums">
                          ${effectivePrice.toFixed(2)}
                        </span>
                        {tradeMode && (
                          <span className="font-mono text-mono-sm text-light-on-surface-variant line-through tabular-nums">
                            ${tool.price.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <span className="font-body text-body-sm text-light-on-surface-variant block">
                        {copy.leadTime}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddTool(tool)}
                      className={`rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                        isAdded
                          ? 'bg-light-primary-container text-light-on-primary'
                          : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                      }`}
                    >
                      {isAdded ? t.toolsAdded : t.toolsAddToBag}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Product Detail Modal */}
      {activeToolDetail && detailCopy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tool-detail-title"
          className="fixed inset-0 z-50 bg-light-on-surface/40 flex items-center justify-center p-4"
          onClick={() => setActiveToolDetail(null)}
        >
          <div
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl max-w-2xl w-full overflow-hidden shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-light-outline-variant">
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                {getCategoryLabel(activeToolDetail.category)} • {activeToolDetail.sku}
              </span>
              <button
                type="button"
                aria-label={t.removeLabel}
                onClick={() => setActiveToolDetail(null)}
                className="w-9 h-9 rounded-full hover:bg-light-surface-container inline-flex items-center justify-center text-light-on-surface"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-5 rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                {activeToolDetail.image ? (
                  <ResilientImage
                    src={activeToolDetail.image}
                    alt={detailCopy.name}
                    className="w-full aspect-[4/3] object-cover"
                    fallbackIcon={activeToolDetail.fallbackIcon}
                    fallbackLabel={activeToolDetail.sku}
                  />
                ) : (
                  <div className="w-full aspect-[4/3] flex flex-col items-center justify-center gap-2 p-4">
                    <span className="material-symbols-outlined text-[32px] text-light-primary" aria-hidden="true">
                      {activeToolDetail.fallbackIcon}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant" dir="ltr">
                      {activeToolDetail.sku}
                    </span>
                  </div>
                )}
              </div>

              <div className="sm:col-span-7 flex flex-col gap-3">
                <h2 id="tool-detail-title" className="font-headline text-headline-md text-light-on-surface">
                  {detailCopy.name}
                </h2>
                <p className="font-mono text-mono-sm text-light-primary">{detailCopy.specLine}</p>
                <p className="font-body text-body-md text-light-on-surface-variant">{detailCopy.description}</p>

                <ul className="flex flex-col gap-1.5 pt-2 border-t border-light-outline-variant">
                  {detailCopy.highlights.map((item) => (
                    <li key={item} className="font-body text-body-sm text-light-on-surface flex items-start gap-2">
                      <span
                        className="material-symbols-outlined text-[16px] text-light-primary mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        check
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 mt-2 border-t border-light-outline-variant flex items-center justify-between gap-4">
                  <div>
                    <span dir="ltr" className="font-headline text-headline-md text-light-primary tabular-nums">
                      ${getEffectivePrice(activeToolDetail.price).toFixed(2)}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant block">
                      {detailCopy.leadTime}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      handleAddTool(activeToolDetail);
                      setActiveToolDetail(null);
                    }}
                    className="rounded-full bg-light-primary text-light-on-primary px-6 py-2.5 font-label text-label-lg hover:bg-light-primary-container transition-colors"
                  >
                    {t.toolsAddToBag}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
