"use client";

import { useEffect, useRef, useState } from "react";
import { useTrevo } from "@trevosdk/react";

interface Props {
  slug: string;
  preview: string[];
}

export default function ArticleBody({ slug, preview }: Props) {
  const trevo = useTrevo();
  const [paragraphs, setParagraphs] = useState<string[] | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [gated, setGated] = useState<string | null>(null);
  const requested = useRef(false);

  useEffect(() => {
    if (requested.current) return;
    requested.current = true;
    (async () => {
      const res = await fetch("/api/read", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.status === 402) {
        setGated(body.error ?? "You have reached this month's free stories.");
        trevo?.track("paywall_hit", { slug });
        return;
      }
      if (res.ok) {
        setParagraphs(body.paragraphs);
        setRemaining(body.remaining);
      }
    })();
  }, [slug, trevo]);

  const shown = paragraphs ?? preview;

  return (
    <div className="prose-lg mt-6">
      {shown.map((p, i) => (
        <p key={i} className="mt-5 font-serif text-lg leading-relaxed">
          {p}
        </p>
      ))}

      {gated ? (
        <div className="relative mt-8 rounded-xl border-2 border-neutral-900 bg-white p-6 text-center">
          <h2 className="font-serif text-xl font-black">{gated}</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Subscribers read every story, every month, for less than one decent coffee.
          </p>
          <a
            href="/subscribe"
            onClick={() => trevo?.track("subscribe_clicked", { placement: "paywall" })}
            className="mt-4 inline-block rounded-full bg-neutral-900 px-6 py-2.5 font-medium text-[#faf7f2] hover:bg-neutral-700"
          >
            Subscribe to Foghorn
          </a>
        </div>
      ) : null}

      {remaining !== null && paragraphs ? (
        <p className="mt-8 rounded-lg bg-neutral-100 px-4 py-3 text-center text-sm text-neutral-600">
          {remaining === 0
            ? "That was your last free story this month."
            : `${remaining} free ${remaining === 1 ? "story" : "stories"} left this month.`}{" "}
          <a href="/subscribe" className="font-medium underline">
            Subscribe for unlimited reading
          </a>
        </p>
      ) : null}
    </div>
  );
}
