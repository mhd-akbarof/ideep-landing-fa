// Prices are written here on purpose: the landing never calls the API
// and must not break when the backend changes.
// Toman prices for the Iranian site. Yearly = ten months for twelve (same rule as the English site).
// Free: 4 single posts to try, once (no carousel, no video).
// Allowances follow the dashboard's migration 0121 (one network per brand, weekly batches).
export interface Plan {
  id: 'free' | 'starter' | 'pro';
  price: string; // monthly, Toman
  yearly?: string;
  yearlyPerMonth?: string;
  popular?: boolean;
  brands: number;
  perWeek: number | null; // max posts per week (null = about 1/week for Free)
  monthly?: { single: number; carousel: number; motion: number; video: number; story: number; total: number };
}

export const plans: Plan[] = [
  { id: 'free', price: '۰', brands: 1, perWeek: 1 },
  {
    id: 'starter',
    price: '۱٬۹۹۰٬۰۰۰',
    yearly: '۱۹٬۹۰۰٬۰۰۰',
    yearlyPerMonth: '۱٬۶۵۸٬۰۰۰',
    brands: 1,
    perWeek: 6,
    monthly: { single: 4, carousel: 6, motion: 13, video: 1, story: 31, total: 24 },
  },
  {
    id: 'pro',
    price: '۴٬۹۹۰٬۰۰۰',
    yearly: '۴۹٬۹۰۰٬۰۰۰',
    yearlyPerMonth: '۴٬۱۵۸٬۰۰۰',
    popular: true,
    brands: 2,
    perWeek: 7,
    monthly: { single: 8, carousel: 12, motion: 26, video: 4, story: 62, total: 50 },
  },
];
