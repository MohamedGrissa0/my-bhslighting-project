// File: app/articles/[slug]/page.tsx

import { notFound } from "next/navigation";
import { Metadata } from "next";
import ArticleContent from "../../../Components/ArticleContent";

export const dynamicParams = false;

export async function generateStaticParams() {
  const res = await fetch("http://localhost:5000/api/articles");
  if (!res.ok) return [];
  const articles = await res.json();
  return articles.map((article: any) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  return {
    title: params.slug,
  };
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const res = await fetch(`http://localhost:5000/api/articles/slug/${params.slug}`, {
    cache: "no-store",
  });

  if (!res.ok) return notFound();
  const article = await res.json();

  return <ArticleContent article={article} />;
}
