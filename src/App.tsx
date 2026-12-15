import React, { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OfficeToolsView } from './components/OfficeToolsView';
import { PrintServicesView } from './components/PrintServicesView';
import { INITIAL_CART_ITEMS } from './data/catalog';
import { Language } from './i18n/translations';
import { ActivePage, CartItem, SavedQuote } from './types';

const CART_STORAGE_KEY = 'gulfmasters_cart_v1';
const QUOTES_STORAGE_KEY = 'gulfmasters_quotes_v1';
const LANG_STORAGE_KEY = 'gulfmasters_lang_v1';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('print');
  const [cartOpen, setCartOpen] = useState(false);
  const [tradeMode, setTradeMode] = useState(false);

  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'ar' || saved === 'en') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_CART_ITEMS;
  });

  const [savedQuotes, setSavedQuotes] = useState<SavedQuote[]>(() => {
    try {
      const saved = localStorage.getItem(QUOTES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'خدمات الطباعة وعروض الأسعار — غلف ماسترز'
        : 'Print Services & Quote — GulfMasters';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(savedQuotes));
    } catch {
      // ignore storage errors
    }
  }, [savedQuotes]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleNavigate = (page: ActivePage, sectionId?: string) => {
    setActivePage(page);
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.id === newItem.id ||
          (item.kind === 'tool' && item.title === newItem.title && item.unitPrice === newItem.unitPrice),
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + newItem.quantity } : item,
        );
      }
      return [...prev, newItem];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSaveQuote = (quote: SavedQuote) => {
    setSavedQuotes((prev) => [quote, ...prev].slice(0, 10));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        lang={lang}
        onToggleLang={handleToggleLang}
        activePage={activePage}
        cartCount={cartCount}
        tradeMode={tradeMode}
        onNavigate={handleNavigate}
        onOpenCart={() => setCartOpen(true)}
        onEnableTradeMode={() => setTradeMode(true)}
      />

      {activePage === 'print' ? (
        <PrintServicesView
          lang={lang}
          onNavigate={handleNavigate}
          onAddToCart={handleAddToCart}
          savedQuotes={savedQuotes}
          onSaveQuote={handleSaveQuote}
        />
      ) : (
        <OfficeToolsView
          lang={lang}
          tradeMode={tradeMode}
          onToggleTradeMode={() => setTradeMode((prev) => !prev)}
          onAddToCart={handleAddToCart}
          onNavigate={handleNavigate}
        />
      )}

      <Footer lang={lang} onNavigate={handleNavigate} />

      <CartDrawer
        lang={lang}
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
