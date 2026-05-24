'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Head from 'next/head';
import { motion } from 'framer-motion';
import axios from 'axios';

export default function ProductPage({ slug }) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/products/slug/${slug}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [slug]);

  if (!product) return <div className="text-center p-10">Loading...</div>;

  return (
    <>
      <Head>
        <title>{product.metaTitle}</title>
        <meta name="description" content={product.metaDescription} />
        <meta property="og:title" content={product.metaTitle} />
        <meta property="og:description" content={product.metaDescription} />
        <meta property="og:image" content={`http://localhost:5000/uploads/${product.seoImages?.[0]}`} />
        <meta property="og:url" content={`http://localhost:5000/products/${product.metaSlug}`} />
      </Head>

      <main className="container mx-auto px-4 py-10 grid md:grid-cols-2 gap-10">
        <div className="relative w-full aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden">
          <Image
            src={`http://localhost:5000/uploads/${product.images[0]}`}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col gap-6">
          <div className="text-sm text-gray-500">Category: {product.category}</div>

          <h1 className="text-3xl font-semibold leading-snug">{product.name}</h1>

          <p className="text-lg text-yellow-600 font-medium">
            {product.discountPrice} EUR
            {product.discountPrice < product.price && (
              <span className="text-sm text-gray-400 line-through ml-2">
                {product.price} EUR
              </span>
            )}
          </p>

          {product.variants?.length > 0 && (
            <div>
              <label className="block font-medium mb-2">Select {product.variants[0].option}</label>
              <div className="flex gap-3">
                {product.variants[0].values.map((val) => (
                  <button
                    key={val}
                    className="px-4 py-2 border rounded-lg hover:border-black transition"
                  >
                    {val} GB
                  </button>
                ))}
              </div>
            </div>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition"
          >
            Add to Cart
          </motion.button>

          <p className="text-sm text-gray-500">Stock: {product.stock} available</p>

          <div className="border-t pt-6 mt-6 text-gray-700 text-sm space-y-4">
            <p>{product.content}</p>
            <div>
              Dimensions: {product.dimensions.length} x {product.dimensions.width} x {product.dimensions.height} cm
            </div>
            <div>Weight: {product.weight} kg</div>
            <div>Tags: {product.tags.join(', ')}</div>
          </div>
        </div>
      </main>
    </>
  );
}
