  "use client";

  import React, { useEffect, useState, useCallback } from "react";
  import axios from "axios";
  import Link from "next/link";
  import { Swiper, SwiperSlide } from "swiper/react";
  import { Navigation, A11y, Autoplay } from "swiper/modules";
  import "swiper/css";
  import "swiper/css/navigation";
  import { motion, AnimatePresence } from "framer-motion";
  import { ChevronRight, ChevronDown } from "lucide-react";

  import { useAppDispatch } from "../app/store/hooks";
  import { addToCart } from "../app/store/cartSlice";
  import ProductCard from "./ProductCard";

  const FeaturedProducts = () => {
    const dispatch = useAppDispatch();

    const [selectedType, setSelectedType] = useState("Tous");
    const [showAll, setShowAll] = useState(false);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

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
      <>
        <section className="bg-gray-50 py-20 px-6 sm:px-12 lg:px-20">
          <div className="container mx-auto px-4 py-16">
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
              <p className="mt-4 text-lg font-bold text-gray-700">
                Découvrez nos best-sellers sélectionnés par nos clients
              </p>
              <div className="mt-6 w-24 h-1 mx-auto rounded-full bg-primary" />
            </motion.header>

            {/* Categories */}
            <div className="flex flex-wrap justify-center gap-5 mb-14">
              <button
                onClick={() => {
                  setSelectedType("Tous");
                  setShowAll(false);
                }}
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
                  onClick={() => {
                    setSelectedType(cat._id);
                    setShowAll(false);
                  }}
                  className={`flex items-center gap-3 rounded-full border px-5 py-3 text-sm font-semibold transition ${
                    selectedType === cat._id
                      ? "bg-primary/20 border-primary text-primary shadow-md"
                      : "bg-white border-gray-300 text-gray-700 hover:bg-primary/10 hover:border-primary"
                  }`}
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

            {/* Products */}
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-20 text-gray-500"
                >
                  Chargement des produits...
                </motion.div>
              ) : !showAll ? (
                <motion.div
                  key="carousel"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <Swiper
                    modules={[Navigation, A11y, Autoplay]}
                    navigation
                    loop
                    autoplay={{
                      delay: 1500,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true,
                    }}
                    spaceBetween={24}
                    slidesPerView={1.2}
                    breakpoints={{
                      640: { slidesPerView: 1.5 },
                      768: { slidesPerView: 2 },
                      1024: { slidesPerView: 3 },
                      1280: { slidesPerView: 3 },
                    }}
                    className="pb-10"
                  >
                    {filteredProducts.map((product) => (
                      <SwiperSlide key={product._id}>
                        <ProductCard product={product} onAdd={handleAddToCart} />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </motion.div>
              ) : (
                <motion.div
                  key="grid"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8"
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

            {/* Button */}
            <div className="flex justify-center mt-16">
              <Link
                href="/produits"
                className="font-bold text-lg text-white bg-[#2e6138] px-6 py-3 rounded-full hover:bg-[#244d2d] transition"
              >
                Voir toutes les nouveautés
              </Link>
            </div>
          </div>
        </section>

        <style jsx global>{`
          .swiper-button-next,
          .swiper-button-prev {
            color: #2e6138 !important;
            background: transparent !important;
            width: 2.5rem;
            height: 2.5rem;
          }
          .swiper-button-next::after,
          .swiper-button-prev::after {
            font-size: 2rem;
            font-weight: bold;
          }
        `}</style>
      </>
    );
  };

  export default FeaturedProducts;
