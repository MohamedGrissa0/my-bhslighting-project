"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PencilSimple, Trash, Plus } from "phosphor-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import axios from "axios";
import { SyncLoader } from "react-spinners";

export default function CategoriesPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [newCategory, setNewCategory] = useState({
    name: "",
    img: "",
    slug:"",
    description: "",
    file: null as File | null,
    isSubCategory: false,
    parent: "",
  });

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setNewCategory((prev) => ({ ...prev, file, img: url }));
    }
  };

  const handleAdd = async () => {
    console.log(newCategory)
    if (!newCategory.name || !newCategory.slug || !newCategory.description || !newCategory.file) return;

    try {
      const formData = new FormData();
      formData.append("name", newCategory.name);
            formData.append("slug", newCategory.slug);

      formData.append("description", newCategory.description);
      formData.append("image", newCategory.file!);

      if (newCategory.isSubCategory && newCategory.parent) {
        formData.append("parentCategory", newCategory.parent); // NOTE the field name
      }

      const res = await axios.post("http://localhost:5000/api/categories", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setCategories((prev) => [...prev, res.data]);
      setNewCategory({ name: "", img: "", description: "", file: null, isSubCategory: false, parent: "" ,slug:""});
    } catch (err) {
      console.error("Failed to add category:", err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/categories/${id}`);
      setCategories((prev) => prev.filter((cat) => cat._id !== id));
    } catch (err) {
      console.error("Failed to delete category");
    }
  };

  const handleEditRedirect = (id: string) => {
    router.push(`/categories/edit/${id}`);
  };
 useEffect(() => {
    const generatedSlug = newCategory.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .replace(/\s+/g, "-");

    setNewCategory((prev)=>{
      return {...prev , slug : generatedSlug}
    });
  }, [newCategory.name]);
  if (loading)
    return (
      <div className="flex justify-center items-center h-screen bg-gray-900">
        <SyncLoader color="#22c55e" size={30} />
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white px-6 py-12 md:px-12">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight select-none">📦 Manage Categories</h1>
          <nav className="flex flex-wrap items-center gap-1 text-sm text-gray-400 mt-2 select-none">
            <p>Dashboard</p>
            <span>/</span>
            <p>Categories</p>
            <span>/</span>
            <p className="text-white font-semibold">List</p>
          </nav>
        </header>

        {/* Add Category Section */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-800/70 rounded-3xl p-8 shadow-lg max-w-4xl mx-auto"
        >
          <h2 className="text-2xl font-semibold mb-6 select-none">➕ Add New Category</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 items-end">
            {/* Name */}
            <label className="flex flex-col text-gray-300 text-sm font-medium">
              Name
              <input
                type="text"
                placeholder="Category Name"
                value={newCategory.name}
                onChange={(e) => setNewCategory((prev) => ({ ...prev, name: e.target.value }))}
                className="mt-2 rounded-lg bg-gray-900 border border-gray-700 px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </label>
   <label className="flex flex-col text-gray-300 text-sm font-medium">
              Slug
              <input
                type="text"
                placeholder="Category Slug"
                value={newCategory.slug}
              
                className="mt-2 rounded-lg bg-gray-900 border border-gray-700 px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </label>

            {/* Image Upload */}
            <label className="flex flex-col text-gray-300 text-sm font-medium cursor-pointer">
              Image
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="mt-2 file:cursor-pointer file:rounded-lg file:bg-green-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-green-500"
              />
            </label>

            {/* Description */}
            <label className="flex flex-col text-gray-300 text-sm font-medium">
              Description
              <input
                type="text"
                placeholder="Description"
                value={newCategory.description}
                onChange={(e) => setNewCategory((prev) => ({ ...prev, description: e.target.value }))}
                className="mt-2 rounded-lg bg-gray-900 border border-gray-700 px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </label>

            {/* Submit Button */}
            <button
              onClick={handleAdd}
              disabled={!newCategory.name || !newCategory.description || !newCategory.file}
              className={`flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold transition ${
                !newCategory.name || !newCategory.description || !newCategory.file
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-500"
              }`}
            >
              <Plus size={18} /> Add
            </button>
          </div>

          {/* Subcategory Toggle */}
          <div className="mt-8 text-gray-300 select-none space-y-3 max-w-xs">
            <label className="inline-flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="w-5 h-5 rounded border-gray-500 text-green-500 focus:ring-green-400"
                checked={newCategory.isSubCategory}
                onChange={() =>
                  setNewCategory((prev) => ({
                    ...prev,
                    isSubCategory: !prev.isSubCategory,
                    parent: "",
                  }))
                }
              />
              <span className="text-lg font-medium">Is Subcategory?</span>
            </label>

            {newCategory.isSubCategory && (
              <select
                value={newCategory.parent}
                onChange={(e) => setNewCategory((prev) => ({ ...prev, parent: e.target.value }))}
                className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2 text-white"
              >
                <option value="">Select parent category</option>
                {categories
                  .filter((cat) => !cat.parentCategory)
                  .map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
              </select>
            )}
          </div>

          {/* Image Preview */}
          {newCategory.img && (
            <div className="mt-6 flex items-center gap-4">
              <div className="w-24 h-full  rounded-xl shadow-lg overflow-hidden border border-gray-700">
                <Image src={newCategory.img} alt="Preview" width={96} height={96} className="object-cover" unoptimized />
              </div>
              <p className="text-gray-400 italic select-none">Image preview</p>
            </div>
          )}
        </motion.section>

        {/* Categories Table */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-gray-800/70 rounded-3xl p-8 shadow-lg max-w-7xl mx-auto overflow-x-auto"
        >
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead className="bg-gray-700 text-gray-400 uppercase text-xs font-semibold select-none">
              <tr>
                <th className="py-3 px-5 rounded-tl-lg">Image</th>
                <th className="py-3 px-5">Name</th>
                <th className="py-3 px-5">Description</th>
                <th className="py-3 px-5 max-w-[180px]">Parent Category</th>
                <th className="py-3 px-5 text-center rounded-tr-lg">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {categories.map((cat) => (
                <tr key={cat._id} className="hover:bg-gray-700 transition-colors cursor-default">
                  <td className="py-4 px-5 w-20">
                    <div className="rounded-lg overflow-hidden shadow-inner border border-gray-700 w-12 h-12">
                      <Image
                        src={`http://localhost:5000/uploads/${cat.img}`}
                        alt={cat.name}
                        width={48}
                        height={48}
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  </td>
                  <td className="py-4 px-5 font-medium max-w-[180px] truncate" title={cat.name}>
                    {cat.name}
                  </td>
                  <td className="py-4 px-5 text-gray-300 max-w-[350px] break-words">{cat.description}</td>
                  <td
                    className="py-4 px-5 max-w-[180px] text-gray-400 truncate"
                    title={
                      cat.parentCategory
                        ? categories.find((c) => c._id === cat.parentCategory)?.name || "Unknown"
                        : "Main Category"
                    }
                  >
                    {cat.parentCategory
                      ? categories.find((c) => c._id === cat.parentCategory)?.name || "Unknown"
                      : "Main Category"}
                  </td>
                  <td className="py-4 px-5 text-center">
                    <div className="flex justify-center gap-5">
                      <button
                        onClick={() => handleEditRedirect(cat._id)}
                        aria-label={`Edit category ${cat.name}`}
                        className="p-2 rounded-full text-blue-400 hover:text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                      >
                        <PencilSimple size={20} />
                      </button>
                      <button
                        onClick={() => handleDelete(cat._id)}
                        aria-label={`Delete category ${cat.name}`}
                        className="p-2 rounded-full text-red-500 hover:text-red-400 focus:outline-none focus:ring-2 focus:ring-red-400 transition"
                      >
                        <Trash size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-500 select-none">
                    No categories found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </motion.section>
      </div>
    </div>
  );
}
