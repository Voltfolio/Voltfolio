import { deepLinkToSubscriptions, ErrorCode, useIAP, type ProductSubscription } from 'expo-iap';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AppState } from 'react-native';
import { CONFIG } from './config';
import type { Plan, Purchases } from './purchases.types';
import { useStore } from './store';

const IDS: string[] = [CONFIG.products.yearly, CONFIG.products.monthly];
const Ctx = createContext<Purchases>(null as never);
export const usePurchases = () => useContext(Ctx);

const androidOffers = (p?: ProductSubscription) =>
  (p?.subscriptionOffers ?? []).flatMap((o) => ('offerTokenAndroid' in o && o.offerTokenAndroid ? [{ sku: p!.id, offerToken: o.offerTokenAndroid }] : []));

/** StoreKit 2 / Google Play Billing. The store is the source of truth; `pro` is cached so lessons work offline. */
export function PurchasesProvider({ children }: { children: React.ReactNode }) {
  const { set, ready } = useStore();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const setPro = useCallback((pro: boolean) => set((s) => (s.pro === pro ? s : { ...s, pro })), [set]);

  const iap = useIAP({
    onPurchaseSuccess: async (purchase) => {
      try {
        // A pending purchase (Ask to Buy, for example) unlocks later, once it's approved.
        if (purchase.purchaseState !== 'purchased') {
          setMessage('Your purchase is waiting for approval. Pro unlocks as soon as it goes through.');
          return;
        }
        setPro(true);
        await iap.finishTransaction({ purchase, isConsumable: false });
        setMessage('You’re on Pro. Everything is unlocked.');
      } finally { setBusy(false); }
    },
    onPurchaseError: (e) => {
      setBusy(false);
      setMessage(e.code === ErrorCode.UserCancelled ? '' : 'The purchase didn’t go through. You weren’t charged. Please try again.');
    },
  });
  const { connected, subscriptions, fetchProducts, hasActiveSubscriptions, restorePurchases, requestPurchase, reconnect } = iap;

  const refresh = useCallback(async () => {
    const active = await hasActiveSubscriptions(IDS);
    setPro(active);
    return active;
  }, [hasActiveSubscriptions, setPro]);

  useEffect(() => {
    if (!connected || !ready) return; // wait for saved progress, or loading it would undo this answer
    fetchProducts({ skus: IDS, type: 'subs' }).catch(() => {});
    refresh().catch(() => {}); // offline: keep the cached answer
    const sub = AppState.addEventListener('change', (st) => { if (st === 'active') refresh().catch(() => {}); });
    return () => sub.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connected, ready]);

  const plans = useMemo<Plan[]>(() => IDS.flatMap((id, i) => {
    const p = subscriptions.find((x) => x.id === id);
    return p ? [{ id, period: i === 0 ? 'year' as const : 'month' as const, price: p.displayPrice, amount: p.price ?? null, currency: p.currency }] : [];
  }), [subscriptions]);

  const api: Purchases = {
    plans, busy, message, connected, web: false, proKey: '', redeem: async () => {},
    buy: async (id) => {
      setBusy(true); setMessage('');
      try {
        await requestPurchase({
          type: 'subs',
          request: { apple: { sku: id }, google: { skus: [id], subscriptionOffers: androidOffers(subscriptions.find((x) => x.id === id)) } },
        });
      } catch { setBusy(false); }
    },
    restore: async () => {
      setBusy(true); setMessage('');
      try {
        await restorePurchases();
        setMessage((await refresh()) ? 'Welcome back. Pro is restored.' : 'We didn’t find an active subscription on this store account.');
      } catch { setMessage('We couldn’t reach the store. Check your connection and try again.'); }
      setBusy(false);
    },
    manage: async () => { await deepLinkToSubscriptions({ skuAndroid: CONFIG.products.yearly }).catch(() => {}); },
    retry: () => {
      if (connected) fetchProducts({ skus: IDS, type: 'subs' }).catch(() => {});
      else reconnect().catch(() => {});
    },
  };
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}
