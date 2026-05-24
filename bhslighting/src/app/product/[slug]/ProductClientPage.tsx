"use client";

import { useAppDispatch } from "../../store/hooks";
import { addToCart } from "../../store/cartSlice";
import Image from "next/image";
import { useEffect, useState } from "react";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import GppGoodIcon from "@mui/icons-material/GppGood";
import ReplayIcon from "@mui/icons-material/Replay";
import ElectricBoltIcon from "@mui/icons-material/ElectricBolt";
import ProductCard from "../../../Components/ProductCard"; // adjust the path if needed

interface RelatedProduct {
  _id: string;
  name: string;
  price: number;
  discountPrice?: number;
  images: string[];
  slug: string;
  content: string;
  shortDescription?: string;
  sectionLabel?: string;
  label?: string;
}

interface VariantOption {
  option: string;
  values: string[];
}

export default function ProductClientPage({ product }: { product: any }) {
  const dispatch = useAppDispatch();
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [AllProducts, setAllProducts] = useState<RelatedProduct[]>([]);
  const [selectedVariants, setSelectedVariants] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (product.variants?.length) {
      const initial: { [key: string]: string } = {};
      product.variants.forEach((variant: VariantOption) => {
        initial[variant.option] = variant.values[0];
      });
      setSelectedVariants(initial);
    }
  }, [product]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("http://localhost:5000/api/products");
        const data: RelatedProduct[] = await res.json();
        const ids = product.relatedProducts?.map((p: any) => p._id) || [];
        const filtered = data.filter((item) => ids.includes(item._id));
        setAllProducts(filtered);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    }
    fetchProducts();
  }, [product]);

  const selectedImage = product.images?.[selectedImageIndex]
    ? `http://localhost:5000/uploads/${product.images[selectedImageIndex]}`
    : "";

  const handleAddToCart = (prod: any = product) => {
    dispatch(
      addToCart({
        _id: prod._id,
        name: prod.name,
        price: prod.discountPrice || prod.price,
        discountPrice: prod.discountPrice,
        image: prod.images?.[0]
          ? `http://localhost:5000/uploads/${prod.images[0]}`
          : "/placeholder.png",
        quantity: prod._id === product._id ? quantity : 1,
        stock: prod.stock,
        variants: prod._id === product._id ? selectedVariants : {},
      })
    );
  };

  return (
    <div className="bg-[#f8f5f0] mt-10 pt-24 pb-16 px-4 sm:px-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <p className="text-sm py-5 text-gray-500 tracking-wide">
            Accueil / Produits / {product.name}
          </p>
          <div className="w-full h-[500px] bg-white rounded-xl overflow-hidden mb-4 shadow">
            <img src={selectedImage} alt="Main" className="object-cover w-full h-full" />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {product.images?.map((img: string, idx: number) => (
              <div
                key={idx}
                className={`cursor-pointer rounded-xl border-2 ${selectedImageIndex === idx ? "border-orange-500" : "border-gray-200"} hover:border-orange-500`}
                onClick={() => setSelectedImageIndex(idx)}
              >
                <img
                  src={`http://localhost:5000/uploads/${img}`}
                  alt={`thumb-${idx}`}
                  className="w-full h-20 object-cover rounded-xl"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-y-6">
          <p className="text-xs text-[#d34141] font-bold">{product.category?.name || "Uncategorized"}</p>
          <h1 className="text-3xl font-extrabold text-gray-800">{product.name}</h1>
          <div className="text-2xl font-bold text-[#2e6138]">
            {product.discountPrice ? (
              <>
                <span className="line-through text-gray-400 mr-3">${product.price}</span>
                <span>${product.discountPrice}</span>
              </>
            ) : (
              `$${product.price}`
            )}
          </div>
          <p className={`text-sm font-medium ${product.stock > 0 ? "text-green-600" : "text-red-500"}`}>
            {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
          </p>

          {/* Variants */}
          {product.variants?.map((variant: VariantOption) => (
            <div key={variant.option}>
              <label className="block text-sm font-medium mb-1">{variant.option}</label>
              <div className="flex flex-wrap gap-2">
                {variant.values.map((value: string) => (
                  <button
                    key={value}
                    className={`px-3 py-1 rounded border ${selectedVariants[variant.option] === value ? "bg-[#2e6138] text-white border-[#2e6138]" : "border-gray-300 hover:border-[#2e6138]"}`}
                    onClick={() => setSelectedVariants((prev) => ({ ...prev, [variant.option]: value }))}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Quantity */}
          <div className="flex items-center gap-3">
            <label className="text-sm font-medium">Quantity</label>
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              className="w-16 border border-gray-300 rounded px-3 py-1 focus:outline-none"
            />
          </div>

          <button
            onClick={() => handleAddToCart()}
            className="bg-[#2e6138] text-white font-semibold px-6 py-2 rounded hover:bg-[#244f2e] transition"
          >
            Add to Cart
          </button>

          {product.shortDescription && (
            <p className="text-sm text-gray-700 leading-relaxed mt-2">
              {product.shortDescription}
            </p>
          )}
        </div>
      </div>

      {/* Technical Features */}
      <div className="bg-white max-w-7xl mx-auto rounded-2xl mt-16 p-6 md:p-12">
        <h2 className="text-center text-orange-500 font-bold text-xl uppercase mb-8">Technical Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((_, index) => (
            <div key={index} className="flex flex-col items-center text-center gap-2">
              <div className="bg-orange-300 p-3 rounded-full">
                <ElectricBoltIcon style={{ color: "#fff" }} />
              </div>
              <p className="font-medium">Power</p>
              <p>14W/m</p>
            </div>
          ))}
        </div>
      </div>

      {/* Description */}
      <div className="bg-white max-w-7xl mx-auto rounded-2xl mt-16 p-6 md:p-12">
        <h2 className="text-orange-500 font-bold text-xl uppercase mb-8">Description</h2>
        <p>{product.content}</p>
      </div>

      {/* Related Products with ProductCard */}
      {AllProducts.length > 0 && (
        <div className="mt-20 max-w-7xl mx-auto">
          <h2 className="uppercase text-orange-500 text-2xl font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {AllProducts.map((relProd) => (
              <ProductCard key={relProd._id} product={relProd} onAdd={handleAddToCart} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
