"use client";

import { useState } from "react";
import { useTrevo } from "@trevosdk/react";

export default function SubscribeForm() {
  const trevo = useTrevo();
  const [state, setState] = useState<"idle" | "saving" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setState("saving");
    setError(null);
    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: data.get("email") }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(body.error ?? "Something went wrong.");
      setState("idle");
      return;
    }
    trevo?.track("subscription_completed", { subId: body.subId });
    setState("done");
  }

  if (state === "done") {
    return (
      <div className="mt-8 rounded-xl border-2 border-neutral-900 bg-white p-6">
        <h2 className="font-serif text-xl font-black">Welcome aboard.</h2>
        <p className="mt-2 text-sm text-neutral-600">
          Your meter is off. <a href="/" className="font-medium underline">Go read everything.</a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-8">
      <div className="flex gap-2">
        <input
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-full border-2 border-neutral-900 bg-white px-4 py-2.5 outline-none"
        />
        <button
          disabled={state === "saving"}
          className="rounded-full bg-neutral-900 px-6 py-2.5 font-medium text-[#faf7f2] hover:bg-neutral-700 disabled:opacity-60"
        >
          {state === "saving" ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
      <p className="mt-3 text-xs text-neutral-500">Demo publication — no card, no charge.</p>
    </form>
  );
}
