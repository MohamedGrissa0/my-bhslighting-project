"use client";

import { useState } from "react";

export default function AddToCartButton({ productId }: { productId: string }) {
  const [quantity, setQuantity] = useState(1);

  function handleAddToCart() {
    // Replace with your real add-to-cart logic
    alert(`Added ${quantity} of product ${productId} to cart.`);
  }

  return (
    <div className="flex items-center space-x-3 mt-4">
      <label htmlFor="quantity" className="font-medium">
        Quantité:
      </label>
      <input
        id="quantity"
        type="number"
        min={1}
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="w-16 border rounded px-2 py-1 focus:outline-none"
      />
      <button
        onClick={handleAddToCart}
        className="bg-[#2e6138] text-white font-semibold px-6 py-2 rounded hover:bg-[#244f2e] transition"
      >
        Ajouter au panier
      </button>
    </div>
  );
}
