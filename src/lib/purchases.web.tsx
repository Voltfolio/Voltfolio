import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Plan, Purchases } from './purchases.types';
import { useStore } from './store';

const Ctx = createContext<Purchases>(null as never);
export const usePurchases = () => useContext(Ctx);
const KEY = 'voltfolio.prokey';

/** Calls the site's own payment service (netlify/functions/api.mjs). Throws if it can't answer. */
async function api<R>(name: string, body?: object): Promise<R> {
  const r = await fetch(`/api/${name}`, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : undefined);
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}

/** Website subscriptions through Stripe Checkout. A signed Pro key, kept in this browser, proves the purchase. */
export function PurchasesProvider({ children }: { children: React.ReactNode }) {
  const { set, ready } = useStore();
  const [plans, setPlans] = useState<Plan[]>([]), [loading, setLoading] = useState(true);
  const [proKey, setKey] = useState(''), [busy, setBusy] = useState(false), [message, setMessage] = useState('');
  const setPro = useCallback((pro: boolean) => set((s) => (s.pro === pro ? s : { ...s, pro })), [set]);

  const load = useCallback(() => {
    api<{ plans: Plan[] }>('prices').then((r) => setPlans(r.plans)).catch(() => {}).finally(() => setLoading(false));
  }, []);
  const accept = useCallback(async (key: string) => {
    setKey(key); setPro(true);
    await AsyncStorage.setItem(KEY, key).catch(() => {});
  }, [setPro]);

  useEffect(() => {
    if (!ready) return;
    load();
    const session = new URLSearchParams(window.location.search).get('session_id');
    (async () => {
      if (session) {
        // Back from Stripe: swap the finished checkout for a Pro key.
        try {
          await accept((await api<{ key: string }>('claim', { session })).key);
          setMessage('Payment received. Everything is unlocked.');
          window.history.replaceState(window.history.state, '', '/pro');
        } catch { setMessage('We couldn’t confirm your payment yet. Wait a minute, then refresh this page.'); }
        return;
      }
      const key = await AsyncStorage.getItem(KEY).catch(() => null);
      if (!key) return setPro(false);
      setKey(key);
      // If the service can't be reached, keep the last known answer.
      try { setPro((await api<{ active: boolean }>('status', { key })).active); } catch { /* offline */ }
    })();
  }, [ready, load, accept, setPro]);

  const value = useMemo<Purchases>(() => ({
    plans, busy, message, connected: loading, web: true, proKey,
    buy: async (plan) => {
      setBusy(true); setMessage('');
      try { window.location.assign((await api<{ url: string }>('checkout', { plan })).url); }
      catch { setMessage('We couldn’t open checkout. You weren’t charged. Please try again.'); setBusy(false); }
    },
    redeem: async (raw) => {
      const key = raw.trim();
      setBusy(true); setMessage('');
      try {
        const r = await api<{ active: boolean; valid: boolean }>('status', { key });
        if (r.active) { await accept(key); setMessage('Welcome back. Everything is unlocked.'); }
        else setMessage(r.valid ? 'That subscription has ended.' : 'That key isn’t right. Copy the whole thing and try again.');
      } catch { setMessage('We couldn’t check that key. Please try again in a minute.'); }
      setBusy(false);
    },
    restore: async () => {},
    manage: async () => {
      setMessage('');
      try { window.location.assign((await api<{ url: string }>('portal', { key: proKey })).url); }
      catch { setMessage('We couldn’t open subscription settings. Please try again in a minute.'); }
    },
    retry: () => { setLoading(true); load(); },
  }), [plans, busy, message, loading, proKey, accept, load]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
