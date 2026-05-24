"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Image } from "phosphor-react";
import { Switch, FormControlLabel } from "@mui/material";

// Simulate fetching existing product data (replace with API)
const fetchProductById = async (id) => {
  return {
    name: "Urban Explorer Sneakers",
    description: "Lightweight and durable sneakers for daily wear.",
    content: "These sneakers are perfect for city life and beyond.",
    isPublished: true,
    price: 59.99,
    discount: 49.99,
    tax: 12,
  };
};

const Page = () => {
  const [isPublished, setIsPublished] = useState(false);
  const [productData, setProductData] = useState({});
  const searchParams = useSearchParams();
  const productId = searchParams.get("id");

  useEffect(() => {
    if (productId) {
      fetchProductById(productId).then((data) => {
        setProductData(data);
        setIsPublished(data.isPublished);
        // Set other fields here if controlled
      });
    }
  }, [productId]);

  return (
    <div className="min-h-screen text-white px-4 sm:px-6 lg:px-10 py-10">
      <div className="max-w-screen-xl mx-auto">
        <p className="text-2xl font-semibold">
           Edit Product
        </p>

        {/* Breadcrumbs */}
          <nav
            className="flex flex-wrap items-center gap-1 text-sm text-gray-400 mt-2"
            aria-label="Breadcrumb"
          >
            <p>Dashboard</p>
            <span>/</span>
            <p>Product</p>
            <span>/</span>
            <p className="text-white font-medium">Edit</p>
          </nav>

        {/* Form container */}
        <div className="bg-[#1c252e] p-6 sm:p-8 mt-10 xl:mx-50 rounded-xl space-y-8">
          {/* Details */}
          <div className="space-y-1">
            <p className="text-lg font-semibold">Details</p>
            <p className="text-sm text-gray-400">Title, short description, image...</p>
          </div>

          <input
            type="text"
            defaultValue={productData.name}
            placeholder="Product name"
            className="w-full p-3 border border-[#334155] rounded-lg bg-transparent text-white placeholder:text-gray-400"
          />

          <textarea
            defaultValue={productData.description}
            placeholder="Sub description"
            className="w-full p-3 border border-[#334155] rounded-lg h-32 bg-transparent text-white placeholder:text-gray-400 resize-none"
          />

          {/* Content Editor */}
          <div>
            <p className="font-semibold mb-2">Content</p>
            <div className="border border-[#334155] rounded-lg">
              <div className="flex gap-2 p-2 border-b border-[#334155] text-sm text-gray-300">
                <select className="bg-transparent outline-none">
                  <option>Paragraph</option>
                </select>
                <button className="hover:text-white font-bold">B</button>
                <button className="hover:text-white italic">I</button>
                <button className="hover:text-white underline">U</button>
              </div>
              <textarea
                defaultValue={productData.content}
                placeholder="Write something awesome..."
                className="w-full p-3 h-40 bg-transparent text-white placeholder:text-gray-400 resize-none outline-none"
              />
            </div>
          </div>

          {/* Product Properties */}
          <div className="space-y-6">
            <p className="text-lg font-semibold">Product Properties</p>

            {[
              { label: "Color(s)", placeholder: "e.g. Red, Blue, Green" },
              { label: "Tags", placeholder: "e.g. casual, streetwear, sport" },
              { label: "Product Code (SKU)", placeholder: "e.g. SKU123456" },
              { label: "Size", placeholder: "e.g. S, M, L, XL" },
              { label: "Weight (kg)", placeholder: "e.g. 0.5" },
              { label: "Material", placeholder: "e.g. Cotton, Leather" },
            ].map((field, idx) => (
              <div className="flex flex-col" key={idx}>
                <label className="mb-1 text-sm text-gray-300">{field.label}</label>
                <input
                  type="text"
                  placeholder={field.placeholder}
                  className="p-3 border border-[#334155] rounded-lg bg-transparent text-white placeholder:text-gray-400"
                />
              </div>
            ))}

            {/* Dimensions */}
            <div>
              <label className="mb-2 text-sm text-gray-300 block">Dimensions (cm)</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {["Length", "Width", "Height"].map((dim, idx) => (
                  <input
                    key={idx}
                    type="text"
                    placeholder={dim}
                    className="p-3 border border-[#334155] rounded-lg bg-transparent text-white placeholder:text-gray-400"
                  />
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { label: "Price", placeholder: "e.g. 49.99", key: "price" },
                { label: "Discount Price", placeholder: "e.g. 39.99", key: "discount" },
                { label: "Tax (%)", placeholder: "e.g. 15", key: "tax" },
              ].map((field, idx) => (
                <div className="flex flex-col" key={idx}>
                  <label className="mb-1 text-sm text-gray-300">{field.label}</label>
                  <input
                    type="number"
                    placeholder={field.placeholder}
                    defaultValue={productData[field.key]}
                    className="p-3 border border-[#334155] rounded-lg bg-transparent text-white placeholder:text-gray-400"
                  />
                </div>
              ))}
            </div>

            {/* Category */}
            <div className="flex flex-col">
              <label className="mb-1 text-sm text-gray-300">Category</label>
              <select className="p-3 border border-[#334155] rounded-lg bg-transparent text-white">
                <option className="bg-[#1c252e]">Select category</option>
                <option className="bg-[#1c252e]">Clothing</option>
                <option className="bg-[#1c252e]">Shoes</option>
                <option className="bg-[#1c252e]">Accessories</option>
                <option className="bg-[#1c252e]">Others</option>
              </select>
            </div>
          </div>

          {/* Images Upload */}
          <div>
            <p className="font-semibold mb-2">Images</p>
            <div className="border border-[#334155] rounded-lg flex flex-col items-center justify-center py-10 text-center">
              <Image size={100} />
              <p className="text-sm text-white">Drop or select file</p>
              <p className="text-sm text-gray-400">
                Drop files here or click to{" "}
                <span className="text-blue-400 underline cursor-pointer">browse</span> your
                machine.
              </p>
            </div>
          </div>

          {/* Publish Toggle using MUI */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <label className="text-sm text-gray-300">Publish this product?</label>
            <FormControlLabel
              control={
                <Switch
                  checked={isPublished}
                  onChange={() => setIsPublished(!isPublished)}
                  sx={{
                    color: "#888",
                    "&.Mui-checked": {
                      color: "#10b981",
                    },
                    "& .MuiSwitch-track": {
                      backgroundColor: isPublished ? "#10b981" : "#4b5563",
                    },
                  }}
                />
              }
              label=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
