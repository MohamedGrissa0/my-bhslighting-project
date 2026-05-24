"use client";

import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronDown } from "lucide-react";

import { useAppDispatch } from "../store/hooks"; // adjust path if needed
import { addToCart } from "../store/cartSlice"; // adjust path if needed
import ProductCard from "../../Components/ProductCard"; // ✅ externalized

const ProductPage = () => {
  const dispatch = useAppDispatch();

  const [selectedType, setSelectedType] = useState("Tous");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products & categories on mount
  useEffect(() => {
    (async () => {
      try {
        const [productRes, categoryRes] = await Promise.all([
          axios.get("http://localhost:5000/api/products"),
          axios.get("http://localhost:5000/api/categories"),
        ]);
        setProducts(productRes.data);
        setCategories(categoryRes.data);
      } catch (error) {
        console.error("Erreur lors du chargement :", error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Filter products by category
  const filteredProducts =
    selectedType === "Tous"
      ? products
      : products.filter((product) => {
          const cat = product.category;
          if (Array.isArray(cat)) return cat.includes(selectedType);
          return cat === selectedType || cat?._id === selectedType;
        });

  const handleAddToCart = useCallback(
    (product) => {
      // Extract first variant values as an object: { Ram: "4", Size: "128" }
      const selectedVariants = {};
      if (Array.isArray(product.variants)) {
        product.variants.forEach((variant) => {
          if (variant.values && variant.values.length > 0) {
            selectedVariants[variant.option] = variant.values[0];
          }
        });
      }

      dispatch(
        addToCart({
          _id: product._id,
          name: product.name,
          price: product.discountPrice || product.price,
          discountPrice: product.discountPrice,
          image: product.images?.[0]
            ? `http://localhost:5000/uploads/${product.images[0]}`
            : "/placeholder.png",
          quantity: 1,
          stock: product.stock,
          variants: selectedVariants, // add variants info here
        })
      );
    },
    [dispatch]
  );

  return (
    <section className="bg-gray-50 py-20 px-6 sm:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto mt-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <h2 className="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">
            Nos Produits Phares
          </h2>
          <p className="mt-4 text-lg text-gray-700">
            Découvrez nos best-sellers sélectionnés par nos clients
          </p>
          <div className="mt-6 w-24 h-1 mx-auto rounded-full bg-primary" />
        </motion.header>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-5 mb-14">
          <button
            onClick={() => setSelectedType("Tous")}
            className={`flex items-center gap-3 rounded-full border px-5 py-3 text-sm font-semibold transition ${
              selectedType === "Tous"
                ? "bg-primary/20 border-primary text-primary shadow-md"
                : "bg-white border-gray-300 text-gray-700 hover:bg-primary/10 hover:border-primary"
            }`}
          >
            Tous
            {selectedType === "Tous" ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
          </button>

          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => setSelectedType(cat._id)}
              className={`flex items-center gap-3 rounded-full border px-5 py-3 text-sm font-semibold transition ${
                selectedType === cat._id
                  ? "bg-primary/20 border-primary text-primary shadow-md"
                  : "bg-white border-gray-300 text-gray-700 hover:bg-primary/10 hover:border-primary"
              }`}
              aria-label={`Filtrer par catégorie ${cat.name}`}
            >
              <img
                src={`http://localhost:5000/uploads/${cat.img}`}
                alt={cat.name}
                className="w-6 h-6 rounded-full object-cover"
                loading="lazy"
              />
              <span className="capitalize">{cat.name}</span>
              {selectedType === cat._id ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20 text-gray-500"
              aria-live="polite"
            >
              Chargement des produits...
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-8"
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onAdd={handleAddToCart}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProductPage;
