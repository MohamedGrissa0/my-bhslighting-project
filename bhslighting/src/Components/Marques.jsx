"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

const Marques = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = "http://localhost:5000/api/partenaires";

  useEffect(() => {
    let isMounted = true;

    const fetchBrands = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(API_URL);
        if (isMounted) {
          const fetchedBrands = res.data.map((item) => ({
            name: item.name,
            src: `http://localhost:5000${item.image}`,
          }));
          setBrands(fetchedBrands);
        }
      } catch (err) {
        if (isMounted) setError("Failed to load partners.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchBrands();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-white">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <section className="bg-white py-10">
        <div className="container mx-auto px-4 text-center text-red-500">
          {error}
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="text-md font-semibold text-gray-500 uppercase tracking-wider">
            Nos partenaires
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 items-center">
          {brands.map((brand, index) => (
            <img
              key={brand.name + index}
              src={brand.src}
              alt={brand.name}
              className="h-16 w-16 md:h-24 md:w-24 object-contain opacity-70 hover:opacity-100 transition duration-300 ease-in-out mx-auto"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Marques;
