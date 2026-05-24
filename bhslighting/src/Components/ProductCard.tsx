"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Eye } from "lucide-react";
import Link from "next/link";

const ProductCard = ({ product, onAdd }) => {
  const price = product.discountPrice ?? product.price;
  const imageUrl = product.images?.[0]
    ? `http://localhost:5000/uploads/${product.images[0]}`
    : "/placeholder.png";

  return (
    <motion.div
      layout
      whileHover={{ scale: 1.02 }}
      className="flex flex-col justify-between bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow relative h-full"
    >
      {/* Image Section */}
      <div className="relative h-60 w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
        {/* Action Buttons */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
          <Link
            href={`/product/${product.slug}`}
            className="bg-white p-2 rounded-full shadow-md hover:bg-green-700 hover:text-white transition"
          >
            <Eye size={16} />
          </Link>
          <button
            onClick={() => onAdd(product)}
            className="bg-white p-2 rounded-full shadow-md hover:bg-green-700 hover:text-white transition"
            aria-label={`Ajouter ${product.name} au panier`}
          >
            <ShoppingCart size={16} />
          </button>
        </div>

        {/* Label Badge */}
        {product.label && (
          <span className="absolute top-4 left-4 bg-green-700 text-white text-xs font-bold px-2 py-1 rounded shadow">
            {product.label}
          </span>
        )}
      </div>

      {/* Content Section */}
      <div className="flex flex-col justify-between p-6 flex-grow">
        <div className="flex flex-col gap-2 flex-grow">
          <span className="text-sm text-orange-700 font-semibold uppercase">
            {product.sectionLabel || "LED INTÉRIEURE"}
          </span>

          <h3 className="text-lg font-bold text-green-900 line-clamp-2 min-h-[3rem]">
            {product.name}
          </h3>

          <p className="text-gray-600 text-sm line-clamp-2 min-h-[2.75rem]">
            {product.shortDescription ||
              "Ruban flexible haute luminosité, 16 millions de couleurs, télécommande incluse."}
          </p>
        </div>

        {/* Price + Button */}
        <div className="mt-4 flex justify-between items-center">
          <span className="text-lg font-bold text-green-900">
            {price.toFixed(2)} TND
          </span>
          <button
            onClick={() => onAdd(product)}
            className="bg-[#2e6138] hover:bg-green-800 text-white text-sm py-2 px-4 rounded transition"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
