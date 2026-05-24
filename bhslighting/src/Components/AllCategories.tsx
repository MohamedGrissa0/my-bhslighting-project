"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

interface Category {
  _id: string;
  name: string;
  description: string;
  image: string;
  slug: string;
}

interface Product {
  _id: string;
  name: string;
  category: (string | { _id: string })[];
}

export default function AllCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          fetch("http://localhost:5000/api/categories"),
          fetch("http://localhost:5000/api/products"),
        ]);
        const cats = await catRes.json();
        const prods = await prodRes.json();
        setCategories(cats);
        setProducts(prods);
      } catch (error) {
        console.error("Error fetching categories/products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const enrichedCategories = useMemo(() => {
    const countMap: Record<string, number> = {};

    products.forEach((product) => {
      product.category?.forEach((cat) => {
        const id = typeof cat === "string" ? cat : cat?._id || cat?.["$oid"];
        if (id) {
          countMap[id] = (countMap[id] || 0) + 1;
        }
      });
    });

    return categories.map((cat) => ({
      ...cat,
      count: countMap[cat._id] || 0,
    }));
  }, [categories, products]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-white">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <section id="categories" className="bg-[#fff9f2]">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
 <h2 className="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">            Explorez nos univers lumineux
          </h2>
          <p className="text-gray-600 mt-6 font-bold  max-w-2xl mx-auto">
            Découvrez nos différentes gammes d&apos;éclairage LED adaptées à tous vos besoins.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrichedCategories.map((cat) => (
            <div
              key={cat._id}
              className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 h-64"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(http://localhost:5000/uploads/${cat.img})` }}
              ></div>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition"></div>

              {/* Product count badge */}
              <div className="absolute top-4 left-4 bg-orange-500 text-white text-sm font-semibold px-3 py-1 rounded-full shadow">
                {cat.count} produit{cat.count > 1 ? "s" : ""}
              </div>

              <div className="relative h-full flex flex-col justify-end p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{cat.name}</h3>
                <p className="text-white/90 mb-4 line-clamp-2">{cat.description}</p>
                <Link
                  href={`/categories/${cat.slug}`}
                  className="text-accent font-semibold group-hover:text-white transition"
                >
                  Voir les produits <i className="fas fa-arrow-right ml-2"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
