// Prices are inferred from the Selar link slugs (47plan/57plan/97plan). Confirm before launch.
export type Plan = { id: "trial" | "starter" | "growth" | "scale"; name: string; price: number | null; credits: number; blurb: string; features: string[]; link?: string; popular?: boolean };
export const PLANS: Plan[] = [
  { id: "trial", name: "Free trial", price: 0, credits: 15, blurb: "Try scoring and optimizing on your own copy for 14 days.", features: ["15 credits over 14 days", "Score and rank content", "Optimize with AI rewrites", "1 brand-rule set"] },
  { id: "starter", name: "Starter", price: 47, credits: 150, blurb: "For individual marketers who write and ship every week.", features: ["150 credits / month", "Score, rank and optimize", "3 brand-rule sets", "Content library", "Email support"], link: process.env.NEXT_PUBLIC_SELAR_LINK_STARTER },
  { id: "growth", name: "Growth", price: 57, credits: 400, blurb: "For small teams running several channels at once.", features: ["400 credits / month", "Everything in Starter", "Market Scan (bulk scoring, up to 100 assets)", "10 brand-rule sets", "Priority support"], link: process.env.NEXT_PUBLIC_SELAR_LINK_GROWTH, popular: true },
  { id: "scale", name: "Scale", price: 97, credits: 1200, blurb: "For teams that need volume, scans and room to grow.", features: ["1,200 credits / month", "Everything in Growth", "Market Scan up to 500 assets", "Unlimited brand-rule sets", "Onboarding call"], link: process.env.NEXT_PUBLIC_SELAR_LINK_SCALE },
];
export const planById = (id?: string | null) => PLANS.find((p) => p.id === id) ?? PLANS[0];
export const CREDIT_COST = { score: 1, optimize: 3, scanPerAsset: 1 } as const;
