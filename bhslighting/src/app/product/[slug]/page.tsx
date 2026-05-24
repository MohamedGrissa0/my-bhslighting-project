// /app/product/[slug]/page.tsx (NO "use client" here)
import { notFound } from "next/navigation";
import ProductClientPage from "./ProductClientPage"; // 👈 new component
import { Metadata } from "next";

export const dynamicParams = false;

export async function generateStaticParams() {
  const res = await fetch("http://localhost:5000/api/products");
  const products = await res.json();
  return products.map((product: any) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  return {
    title: params.slug,
  };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const res = await fetch(`http://localhost:5000/api/products/slug/${params.slug}`, {
    cache: "no-store",
  });

  if (!res.ok) return notFound();

  const product = await res.json();

  return <ProductClientPage product={product} />;
}
