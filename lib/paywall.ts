// Paywall rules — the meter, the preview depth, and recirculation are all
// decided server-side.

import { ARTICLES, type Article } from "./articles";

export const FREE_ARTICLES_PER_MONTH = 3;
export const PREVIEW_PARAGRAPHS = 2;
export const RECIRC_COUNT = 3;
export const MONTHLY_PRICE_CENTS = 700;
export const ANNUAL_PRICE_CENTS = 6000;

export const METER_COOKIE = "fh_meter";
export const SUB_COOKIE = "fh_subscriber";

/** Slugs read this month, parsed from the meter cookie. */
export function parseMeter(raw: string | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((s) => typeof s === "string").slice(0, 50) : [];
  } catch {
    return [];
  }
}

export interface MeterDecision {
  allowed: boolean;
  /** Reads used this month after this article, counting each slug once. */
  used: number;
  remaining: number;
}

/** Whether a metered reader may open one more article. Re-reads are free. */
export function decideMeter(readSlugs: string[], slug: string): MeterDecision {
  const unique = new Set(readSlugs);
  if (unique.has(slug)) {
    return { allowed: true, used: unique.size, remaining: FREE_ARTICLES_PER_MONTH - unique.size };
  }
  const allowed = unique.size < FREE_ARTICLES_PER_MONTH;
  const used = allowed ? unique.size + 1 : unique.size;
  return { allowed, used, remaining: Math.max(0, FREE_ARTICLES_PER_MONTH - used) };
}

/** Same-section first, then most-read length — the recirculation ordering. */
export function recirculationFor(article: Article): Article[] {
  const same = ARTICLES.filter((a) => a.slug !== article.slug && a.section === article.section);
  const rest = ARTICLES.filter((a) => a.slug !== article.slug && a.section !== article.section)
    .sort((a, b) => b.readMin - a.readMin);
  return [...same, ...rest].slice(0, RECIRC_COUNT);
}
