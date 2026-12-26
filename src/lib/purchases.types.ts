export type Plan = { id: string; period: 'year' | 'month'; price: string; amount: number | null; currency: string };
export type Purchases = {
  plans: Plan[]; busy: boolean; message: string; connected: boolean; web: boolean;
  /** Website only: the buyer's key, and unlocking another browser with it. */
  proKey: string; redeem: (key: string) => Promise<void>;
  buy: (id: string) => Promise<void>; restore: () => Promise<void>; manage: () => Promise<void>; retry: () => void;
};
