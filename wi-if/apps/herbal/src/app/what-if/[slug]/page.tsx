import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WHAT_IF_ARTICLES } from "../../../data/what-if-articles";
import { WhatIfArticleView } from "./article-view";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return WHAT_IF_ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const article = WHAT_IF_ARTICLES.find((a) => a.slug === params.slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.prompt,
  };
}

export default function WhatIfArticlePage({ params }: Props) {
  const article = WHAT_IF_ARTICLES.find((a) => a.slug === params.slug);
  if (!article) notFound();

  // Find related articles by shared tags
  const related = WHAT_IF_ARTICLES.filter(
    (a) =>
      a.slug !== article.slug &&
      a.tags.some((t) => article.tags.includes(t))
  ).slice(0, 3);

  return <WhatIfArticleView article={article} related={related} />;
}
