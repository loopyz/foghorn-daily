import { NextRequest, NextResponse } from "next/server";
import { articleBySlug } from "@/lib/articles";
import {
  decideMeter,
  FREE_ARTICLES_PER_MONTH,
  METER_COOKIE,
  parseMeter,
  SUB_COOKIE,
} from "@/lib/paywall";
import { trevoServer } from "@/lib/trevo-server";

// Unlocks an article body. The meter is enforced here, not in the page.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const slug = typeof body?.slug === "string" ? body.slug : "";
  const article = articleBySlug(slug);
  if (!article) {
    return NextResponse.json({ error: "No such article." }, { status: 404 });
  }

  const trevo = trevoServer();
  const anonymousId = req.cookies.get("trevo_id")?.value;
  const subscriber = req.cookies.get(SUB_COOKIE)?.value === "1";

  if (subscriber) {
    if (trevo && anonymousId) {
      trevo.track(
        "article_read",
        { anonymousId },
        { slug, section: article.section, subscriber: true },
        { insertId: `read-${anonymousId}-${slug}` },
      );
      await trevo.flush().catch(() => {});
    }
    return NextResponse.json({ paragraphs: article.paragraphs, remaining: null });
  }

  const read = parseMeter(req.cookies.get(METER_COOKIE)?.value);
  const decision = decideMeter(read, slug);

  if (!decision.allowed) {
    return NextResponse.json(
      {
        error: `That's your ${FREE_ARTICLES_PER_MONTH} free stories this month.`,
        code: "METER_EXHAUSTED",
      },
      { status: 402 },
    );
  }

  if (trevo && anonymousId) {
    trevo.track(
      "article_read",
      { anonymousId },
      { slug, section: article.section, subscriber: false, nthThisMonth: decision.used },
      { insertId: `read-${anonymousId}-${slug}` },
    );
    await trevo.flush().catch(() => {});
  }

  const res = NextResponse.json({
    paragraphs: article.paragraphs,
    remaining: decision.remaining,
  });
  res.cookies.set(METER_COOKIE, JSON.stringify([...new Set([...read, slug])]), {
    path: "/",
    sameSite: "lax",
  });
  return res;
}
