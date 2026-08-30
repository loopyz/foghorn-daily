import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, articleBySlug } from "@/lib/articles";
import { PREVIEW_PARAGRAPHS, recirculationFor } from "@/lib/paywall";
import PageView from "@/components/page-view";
import ArticleBody from "@/components/article-body";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) notFound();
  const related = recirculationFor(article);

  return (
    <article className="mx-auto max-w-2xl">
      <PageView event="article_view" />
      <p className="text-xs font-bold uppercase tracking-widest text-red-700">{article.section}</p>
      <h1 className="mt-2 font-serif text-3xl font-black leading-tight sm:text-4xl">
        {article.title}
      </h1>
      <p className="mt-3 text-lg text-neutral-600">{article.dek}</p>
      <p className="mt-2 border-b border-neutral-300 pb-4 text-sm text-neutral-500">
        {article.readMin} min read
      </p>

      <ArticleBody
        slug={article.slug}
        preview={article.paragraphs.slice(0, PREVIEW_PARAGRAPHS)}
      />

      <div className="mt-12 border-t-2 border-neutral-900 pt-6">
        <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500">
          Keep reading
        </h2>
        <div className="mt-4 grid gap-5">
          {related.map((a) => (
            <Link key={a.slug} href={`/articles/${a.slug}`} className="group block">
              <p className="text-xs font-bold uppercase tracking-widest text-red-700">{a.section}</p>
              <h3 className="font-serif text-lg font-bold group-hover:underline">{a.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
