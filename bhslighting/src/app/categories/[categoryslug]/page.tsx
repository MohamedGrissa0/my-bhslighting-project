import { notFound } from "next/navigation";
import { Metadata } from "next";
import ProductListClient from "./ProductListClient";

// Optional: Replace with your UI primitives or Tailwind components
function Container({ children }: { children: React.ReactNode }) {
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">{children}</div>;
}

function Heading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h1
      className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 capitalize ${className}`}
    >
      {children}
    </h1>
  );
}

function Text({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-gray-600 ${className}`}>{children}</p>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const res = await fetch("http://localhost:5000/api/categories");
  if (!res.ok) return [];

  const categories = await res.json();
  return categories.map((category: any) => ({
    categoryslug: category.slug,
  }));
}

export async function generateMetadata({ params }: { params: { categoryslug: string } }): Promise<Metadata> {
  return {
    title: `Catégorie: ${params.categoryslug}`,
    description: `Découvrez les meilleurs produits dans la catégorie ${params.categoryslug}.`,
  };
}

export default async function CategoryPage({ params }: { params: { categoryslug: string } }) {
  const res = await fetch(`http://localhost:5000/api/categories/slug/${params.categoryslug}`, {
    cache: "no-store",
  });

  if (!res.ok) return notFound();

  const category = await res.json();

  return (
    <section className="min-h-screen w-full bg-white text-gray-900 py-16 sm:py-20 lg:py-28">
      <Container>
        {/* Header */}
        <header className="text-center max-w-3xl mx-auto space-y-4">
          <Heading>{category.name}</Heading>
          <Text className="text-base sm:text-lg">
            Découvrez les meilleurs produits dans la catégorie{" "}
            <span className="font-semibold text-accent">{category.name}</span>.
          </Text>
          <div className="mx-auto mt-6 w-20 h-1 rounded-full bg-accent/80 shadow-md"></div>
        </header>

        {/* Product List */}
        <main className="mt-12">
          {/* Pass the category ID down for client-side fetching/rendering */}
          <ProductListClient categoryId={category._id} />
        </main>
      </Container>
    </section>
  );
}
