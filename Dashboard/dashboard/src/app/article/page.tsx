"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { MagnifyingGlass } from "phosphor-react";
import DateInput from "../Components/DateInput";
import ArticleTable from "../Components/ArticleTable";
import { SyncLoader } from "react-spinners";
import toast from "react-hot-toast";

const filters = [
  { label: "All" },
  { label: "Draft" },
  { label: "Published" },
];

export default function ArticleDashboard() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleDelete = async (id: string) => {
    console.log(id);
    try {
      await axios.delete(`http://localhost:5000/api/articles/${id}`);
      toast.success("Article deleted!");
      // Refetch articles after delete
      fetchArticles();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete article.");
    }
  };

  // Fetch articles on mount and after delete
  const fetchArticles = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/articles");
      setArticles(res.data);
      console.log(res.data)
      console.log(res.data);
    } catch (error) {
      console.error("Failed to fetch articles:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  // Filter by published boolean and search term in title
  const filteredArticles = articles.filter((article) => {
    let statusMatch = true;
    if (activeFilter === "Published") {
      statusMatch = article.published === true;
    } else if (activeFilter === "Draft") {
      statusMatch = article.published === false;
    }
    const searchMatch = article.title.toLowerCase().includes(search.toLowerCase());
    return statusMatch && searchMatch;
  });

  // Calculate counts for each filter button
  const counts = {
    All: articles.length,
    Draft: articles.filter((a) => a.published === false).length,
    Published: articles.filter((a) => a.published === true).length,
  };

  return (
    <div className="min-h-screen text-white px-4 sm:px-6 lg:px-12 py-10">
      <div className="max-w-screen-xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">📚 Articles</h1>
          <div className="flex flex-wrap items-center gap-1 text-sm text-gray-400 mt-2">
            <span>Dashboard</span>
            <span>/</span>
            <span>Articles</span>
            <span>/</span>
            <span className="text-white font-medium">List</span>
          </div>
        </div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/10 backdrop-blur-md rounded-xl p-4 shadow-lg"
        >
          <div className="flex flex-wrap gap-6">
            {filters.map((item, idx) => {
              const isActive = activeFilter === item.label;
              return (
                <motion.button
                  key={idx}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveFilter(item.label)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-white text-black"
                      : "bg-[#2c3e50] text-gray-300 hover:bg-[#3b4d60]"
                  }`}
                >
                  {item.label} <span className="ml-2">({counts[item.label] || 0})</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Filters and search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-4 bg-white/10 backdrop-blur-md rounded-xl p-4 items-center shadow-lg"
        >
          <DateInput label="From" />
          <DateInput label="To" />
          <div className="flex flex-1 items-center gap-2 px-4 py-2 border border-[#333e47] rounded-lg focus-within:border-white bg-transparent">
            <MagnifyingGlass size={20} className="text-gray-400" />
            <input
              placeholder="Search by title or author"
              className="w-full bg-transparent text-sm outline-none p-3 text-white placeholder:text-gray-400"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </motion.div>

        {/* Table */}
        {loading ? (
          <div className="flex justify-center items-center h-screen">
            <SyncLoader color="#00a76f" size={30} />
          </div>
        ) : (
          <ArticleTable articles={filteredArticles} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}
