import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { CartItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  lang: Language;
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  lang,
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const t = TRANSLATIONS[lang];
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [orderConfirmation, setOrderConfirmation] = useState<{
    orderId: string;
    total: number;
    method: 'pickup' | 'delivery';
    email: string;
  } | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const qualifiesFreeDelivery = subtotal >= 75;
  const deliveryFee = fulfillment === 'delivery' && !qualifiesFreeDelivery && items.length > 0 ? 12 : 0;
  const total = subtotal + deliveryFee;
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim()) {
      setFormError(t.checkoutErrorBasic);
      return;
    }
    if (fulfillment === 'delivery' && !deliveryAddress.trim()) {
      setFormError(t.checkoutErrorAddress);
      return;
    }
    setFormError('');
    const orderId = `GM-ORD-${Math.floor(1042 + Math.random() * 8800)}`;
    setOrderConfirmation({
      orderId,
      total,
      method: fulfillment,
      email: contactEmail.trim(),
    });
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.bagTitle}
      className="fixed inset-0 z-50 flex justify-end bg-light-on-surface/40"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-light-surface-container-lowest h-full border-s border-light-outline-variant flex flex-col shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-[22px] text-light-primary" aria-hidden="true">
              shopping_bag
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {t.bagTitle}{' '}
              <span className="font-mono text-mono-md text-light-on-surface-variant">({totalCount})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.continueBrowsing}
            className="w-9 h-9 rounded-full hover:bg-light-surface-container inline-flex items-center justify-center text-light-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Free Delivery Progress */}
        <div className="px-6 py-3 bg-light-surface-container-low border-b border-light-outline-variant">
          <div className="flex items-center justify-between font-body text-body-sm text-light-on-surface-variant mb-1.5">
            <span>
              {qualifiesFreeDelivery
                ? t.freeDeliveryUnlocked
                : t.freeDeliveryRemaining((75 - subtotal).toFixed(2))}
            </span>
            <span className="font-mono text-mono-sm text-light-primary tabular-nums">
              {Math.min(100, Math.round((subtotal / 75) * 100))}%
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
            <div
              className="h-full bg-light-primary transition-all duration-state-change"
              style={{ width: `${Math.min(100, (subtotal / 75) * 100)}%` }}
            />
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
          {orderConfirmation ? (
            <div className="rounded-lg bg-light-surface-variant p-5 flex flex-col gap-3 text-light-primary">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  check_circle
                </span>
                <h3 className="font-headline text-title-lg">
                  {t.orderConfirmedTitle(orderConfirmation.orderId)}
                </h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface">
                {orderConfirmation.method === 'pickup' ? t.orderPickupNote : t.orderDeliveryNote}{' '}
                {t.receiptSentTo}{' '}
                <span dir="ltr" className="font-mono">
                  {orderConfirmation.email}
                </span>
                .
              </p>
              <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between font-mono text-mono-md text-light-on-surface">
                <span>{t.totalCharged}</span>
                <span dir="ltr" className="tabular-nums">
                  ${orderConfirmation.total.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOrderConfirmation(null);
                  onClose();
                }}
                className="mt-2 rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-label text-label-md"
              >
                {t.continueBrowsing}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center flex flex-col items-center gap-3">
              <span className="w-12 h-12 rounded-full bg-light-surface-container text-light-on-surface-variant inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  shopping_bag
                </span>
              </span>
              <p className="font-title text-title-md text-light-on-surface">{t.bagEmptyTitle}</p>
              <p className="font-body text-body-sm text-light-on-surface-variant max-w-xs">{t.bagEmptyBody}</p>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4 flex gap-3.5"
                  >
                    {item.image ? (
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-16 rounded-md object-cover border border-light-outline-variant shrink-0"
                        fallbackIcon="build"
                      />
                    ) : (
                      <span className="w-16 h-16 rounded-md bg-light-surface-variant text-light-primary inline-flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                          print
                        </span>
                      </span>
                    )}

                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-title text-title-md text-light-on-surface leading-snug">
                          {item.title}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`${t.removeLabel} ${item.title}`}
                          className="text-light-on-surface-variant hover:text-light-error p-0.5 shrink-0"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>

                      <p className="font-body text-body-sm text-light-on-surface-variant">{item.subtitle}</p>

                      {item.specs && item.specs.length > 0 && (
                        <p className="font-mono text-mono-sm text-light-on-surface-variant truncate">
                          {item.specs.join(' · ')}
                        </p>
                      )}

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-low">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={t.decreaseQty}
                            className="w-8 h-8 inline-flex items-center justify-center text-light-on-surface hover:text-light-primary"
                          >
                            −
                          </button>
                          <span className="px-2.5 font-mono text-mono-sm tabular-nums text-light-on-surface">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={t.increaseQty}
                            className="w-8 h-8 inline-flex items-center justify-center text-light-on-surface hover:text-light-primary"
                          >
                            +
                          </button>
                        </div>

                        <span dir="ltr" className="font-mono text-mono-md text-light-primary tabular-nums">
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Fulfillment & Checkout Form */}
              <form
                id="bag-checkout-form"
                onSubmit={handleCheckout}
                className="pt-4 border-t border-light-outline-variant flex flex-col gap-3"
              >
                <span className="font-title text-title-md text-light-on-surface">{t.fulfillmentTitle}</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`rounded-full border px-3 py-2 font-label text-label-md transition-colors ${
                      fulfillment === 'pickup'
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface'
                    }`}
                  >
                    {t.storePickupFree}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`rounded-full border px-3 py-2 font-label text-label-md transition-colors ${
                      fulfillment === 'delivery'
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface'
                    }`}
                  >
                    {qualifiesFreeDelivery ? t.localDeliveryFree : t.localDeliveryPaid}
                  </button>
                </div>

                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder={t.fullNamePlaceholder}
                  aria-label={t.fullNamePlaceholder}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder={t.receiptEmailPlaceholder}
                  aria-label={t.receiptEmailPlaceholder}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
                {fulfillment === 'delivery' && (
                  <input
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder={t.streetAddressPlaceholder}
                    aria-label={t.streetAddressPlaceholder}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                )}
                {formError && <p className="font-body text-body-sm text-light-error">{formError}</p>}
              </form>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && !orderConfirmation && (
          <div className="px-6 py-4 border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between font-body text-body-sm text-light-on-surface-variant">
                <span>{t.subtotalLabel}</span>
                <span dir="ltr" className="font-mono tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              {fulfillment === 'delivery' && (
                <div className="flex items-center justify-between font-body text-body-sm text-light-on-surface-variant">
                  <span>{t.localCourierLabel}</span>
                  <span className="font-mono tabular-nums">
                    {deliveryFee === 0 ? t.freeLabel : `$${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between pt-1 border-t border-light-outline-variant">
                <span className="font-title text-title-md text-light-on-surface">{t.totalTaxPickupLabel}</span>
                <span dir="ltr" className="font-headline text-headline-md text-light-primary tabular-nums">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              form="bag-checkout-form"
              className="w-full rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-label-lg hover:bg-light-primary-container transition-colors"
            >
              {fulfillment === 'pickup' ? t.confirmPickupOrder : t.confirmDeliveryOrder}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
