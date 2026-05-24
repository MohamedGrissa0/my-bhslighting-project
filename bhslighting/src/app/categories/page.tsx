"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaLightbulb,
  FaRegLightbulb,
  FaChevronDown,
  FaChevronUp,
  FaSun,
  FaCloudMoon,
  FaLaptopHouse,
  FaBuilding,
  FaChair,
  FaTools,
  FaRegDotCircle,
  FaGripLinesVertical,
  FaProjectDiagram,
  FaRegKeyboard,
  FaStore,
} from "react-icons/fa";

import AllCategories from "../../Components/AllCategories";
import Avantages from "../../Components/Avantages";
import ProductCard from "../../Components/ProductCard"; // 🟡 Make sure path is correct

export default function Page() {
  // const [showAll, setShowAll] = useState(false);

  // // 🧪 Example product list (replace with real fetched data)
  // const products = [
  //   {
  //     _id: "1",
  //     name: "Ruban LED RGB",
  //     price: 35.0,
  //     discountPrice: 29.9,
  //     slug: "ruban-led-rgb",
  //     images: ["led1.jpg"],
  //     label: "Promo",
  //     sectionLabel: "LED INTÉRIEURE",
  //     shortDescription:
  //       "Ruban LED RGB avec télécommande et support adhésif.",
  //   },
  //   {
  //     _id: "2",
  //     name: "Spot encastrable LED",
  //     price: 22.5,
  //     slug: "spot-led",
  //     images: ["spot.jpg"],
  //     sectionLabel: "SPOTS",
  //   },
  // ];

  // 🛒 Add to cart handler (mock)
  const handleAddToCart = (product: any) => {
    console.log("Add to cart:", product);
  };

  return (
    <div className="pt-20 bg-[#f8f5f0]">
      {/* Header / Categories */}
      <AllCategories />

      {/* Avantages Section */}
      <Avantages />

      {/* Products Grid */}
      {/* <div className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-green-900 mb-6">
          Produits populaires
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onAdd={handleAddToCart}
            />
          ))}
        </div>
      </div> */}
    </div>
  );
}
