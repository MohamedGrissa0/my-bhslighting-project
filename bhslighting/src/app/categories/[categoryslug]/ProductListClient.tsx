"use client";

import { useAppDispatch } from "../../store/hooks";
import { addToCart } from "../../store/cartSlice";
import { useCallback, useEffect, useState } from "react";
import ProductCard from "../../../Components/ProductCard"; // Make sure this path is correct
import { motion } from "framer-motion";

interface Product {
  _id: string;
  name: string;
  price: number;
  discountPrice?: number;
  images: string[];
  slug: string;
  stock: number;
  category: any;
}

export default function ProductListClient({ categoryId }: { categoryId: string }) {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useAppDispatch();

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

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:5000/api/products");
        const data = await res.json();

        const filtered = data.filter((item: Product) => {
          if (Array.isArray(item.category)) {
            return item.category.some((cat: any) => cat.$oid === categoryId || cat === categoryId);
          }
          return item.category === categoryId || item.category?._id === categoryId;
        });

        setFilteredProducts(filtered);
      } catch (err) {
        console.error("Error fetching products", err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [categoryId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-accent border-t-transparent"></div>
      </div>
    );
  }

  if (filteredProducts.length === 0) {
    return (
      <div className="text-center text-gray-500 py-20 text-lg">
        Aucun produit disponible dans cette catégorie pour le moment.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-8 mt-10">
      {filteredProducts.map((product) => (
        <motion.div
          key={product._id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <ProductCard
            product={product}
          onAdd={handleAddToCart}
          />
        </motion.div>
      ))}
    </div>
  );
}
