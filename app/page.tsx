import Link from "next/link";
import { ARTICLES } from "@/lib/articles";
import { FREE_ARTICLES_PER_MONTH } from "@/lib/paywall";
import PageView from "@/components/page-view";

export default function FrontPage() {
  const [lead, ...rest] = ARTICLES;
  return (
    <div>
      <PageView event="front_page_view" />
      <p className="text-center text-xs uppercase tracking-[0.2em] text-neutral-500">
        {FREE_ARTICLES_PER_MONTH} free stories a month · subscribers read everything
      </p>

      <Link href={`/articles/${lead.slug}`} className="group mt-6 block border-b-2 border-neutral-900 pb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-red-700">{lead.section}</p>
        <h1 className="mt-2 font-serif text-4xl font-black leading-tight group-hover:underline">
          {lead.title}
        </h1>
        <p className="mt-3 text-lg text-neutral-600">{lead.dek}</p>
        <p className="mt-2 text-sm text-neutral-500">{lead.readMin} min read</p>
      </Link>

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        {rest.map((a) => (
          <Link key={a.slug} href={`/articles/${a.slug}`} className="group block">
            <p className="text-xs font-bold uppercase tracking-widest text-red-700">{a.section}</p>
            <h2 className="mt-1 font-serif text-xl font-bold leading-snug group-hover:underline">
              {a.title}
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600">{a.dek}</p>
            <p className="mt-1 text-xs text-neutral-500">{a.readMin} min read</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
