import { ANNUAL_PRICE_CENTS, FREE_ARTICLES_PER_MONTH, MONTHLY_PRICE_CENTS } from "@/lib/paywall";
import PageView from "@/components/page-view";
import SubscribeForm from "@/components/subscribe-form";

export const metadata = { title: "Subscribe — Foghorn" };

export default function Subscribe() {
  return (
    <div className="mx-auto max-w-md text-center">
      <PageView event="subscribe_view" />
      <h1 className="font-serif text-3xl font-black">Read past the fog line.</h1>
      <p className="mt-3 text-neutral-600">
        Everyone gets {FREE_ARTICLES_PER_MONTH} stories a month. Subscribers get all of
        them — ${(MONTHLY_PRICE_CENTS / 100).toFixed(2)}/month, or $
        {(ANNUAL_PRICE_CENTS / 100).toFixed(0)}/year.
      </p>
      <SubscribeForm />
    </div>
  );
}
