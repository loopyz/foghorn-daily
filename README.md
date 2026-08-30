# Foghorn

An independent city magazine with a metered paywall — a full-stack Next.js demo app used to exercise [Trevo](https://trevosdk.com).

Server-side decisions live in `lib/paywall.ts`: the free-article meter, preview depth, subscription pricing, and the recirculation ordering (same section first, then longest reads). `/api/read` enforces the meter and records `article_read` server-side; `/api/subscribe` records `subscription_started`. Both use idempotent insertIds.

Env: `NEXT_PUBLIC_TREVO_API_KEY` (browser), `TREVO_SECRET_KEY` (server).
