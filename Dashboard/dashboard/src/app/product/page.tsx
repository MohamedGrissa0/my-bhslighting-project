"use client";

import React, { useState } from "react";
import { MagnifyingGlass } from "phosphor-react";
import MultiSelectFilter from "../Components/MultiSelectFilter";
import ProductTable from "../Components/ProductTable";

const Page = () => {
  const [stock, setStock] = useState<string[]>([]);
  const [publish, setPublish] = useState<string[]>([]);
  const [search, setSearch] = useState<string>("");

  const stockOptions = ["In stock", "Low stock", "Out of stock"];
  const publishOptions = ["Published", "Draft"];

  const handleApply = () => {
    console.log("Filters applied:", { stock, publish, search });
  };

  return (
    <main className="min-h-screen text-white px-4 sm:px-6 lg:px-12 py-10">
      <div className="max-w-screen-xl mx-auto space-y-6">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight">🛒 Product List</h1>
          <nav
            className="flex flex-wrap items-center gap-1 text-sm text-gray-400 mt-2"
            aria-label="Breadcrumb"
          >
            <p>Dashboard</p>
            <span>/</span>
            <p>Product</p>
            <span>/</span>
            <p className="text-white font-medium">List</p>
          </nav>
        </header>

        <section className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg space-y-6">
          <div className="flex flex-col lg:flex-row items-start gap-4 lg:items-end">
            <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-4 flex-1">
              <MultiSelectFilter
                label="Stock"
                options={stockOptions}
                value={stock}
                onChange={(newStock) => setStock(newStock)}
                onApply={handleApply}
              />
              <MultiSelectFilter
                label="Publish"
                options={publishOptions}
                value={publish}
                onChange={(newPublish) => setPublish(newPublish)}
                onApply={handleApply}
              />
            </div>

            <div className="w-full lg:w-1/2">
              <div className="flex w-full items-center gap-2 px-4 py-[14px] border border-[#334155] bg-[#1c252e] rounded-lg transition focus-within:border-white">
                <MagnifyingGlass size={20} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-transparent outline-none text-white placeholder:text-gray-400 w-full text-sm"
                  aria-label="Search products"
                />
              </div>
            </div>
          </div>

          <ProductTable search={search} stock={stock} publish={publish} />
        </section>
      </div>
    </main>
  );
};

export default Page;
