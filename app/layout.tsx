import type { Metadata } from "next";
import Link from "next/link";
import { getTrevoBootstrap } from "@trevosdk/nextjs";
import { TrevoProvider } from "@trevosdk/react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Foghorn — culture, food and the waterfront",
  description:
    "An independent city magazine. Three free stories a month; subscribers read everything.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const bootstrap = await getTrevoBootstrap();

  return (
    <html lang="en">
      <body className="antialiased bg-[#faf7f2] text-neutral-900 min-h-screen flex flex-col">
        <TrevoProvider
          apiKey={process.env.NEXT_PUBLIC_TREVO_API_KEY}
          bootstrap={bootstrap}
        >
          <header className="border-b-2 border-neutral-900">
            <div className="mx-auto flex h-16 w-full max-w-3xl items-center gap-6 px-4">
              <Link href="/" className="font-serif text-2xl font-black tracking-tight">
                FOGHORN
              </Link>
              <nav className="ml-auto flex items-center gap-5 text-sm">
                <Link href="/subscribe" className="rounded-full bg-neutral-900 px-4 py-1.5 font-medium text-[#faf7f2] hover:bg-neutral-700">
                  Subscribe
                </Link>
              </nav>
            </div>
          </header>
          <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">{children}</main>
          <footer className="border-t border-neutral-300 py-6 text-center text-sm text-neutral-500">
            Foghorn — a demo publication. The city is real; the stories aren&rsquo;t.
          </footer>
        </TrevoProvider>
      </body>
    </html>
  );
}
