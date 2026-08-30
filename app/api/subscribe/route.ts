import { NextRequest, NextResponse } from "next/server";
import { MONTHLY_PRICE_CENTS, SUB_COOKIE } from "@/lib/paywall";
import { trevoServer } from "@/lib/trevo-server";

// Starts a subscription (demo: no payment; the cookie is the entitlement).
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (!email.includes("@")) {
    return NextResponse.json({ error: "A real email, please." }, { status: 400 });
  }

  const subId = `FH-${Date.now().toString(36).toUpperCase()}`;

  const trevo = trevoServer();
  const anonymousId = req.cookies.get("trevo_id")?.value;
  if (trevo && anonymousId) {
    trevo.track(
      "subscription_started",
      { anonymousId },
      { subId, value: MONTHLY_PRICE_CENTS / 100 },
      { insertId: subId },
    );
    await trevo.flush().catch(() => {});
  }

  const res = NextResponse.json({ subId });
  res.cookies.set(SUB_COOKIE, "1", { path: "/", sameSite: "lax" });
  return res;
}
