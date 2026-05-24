"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";

export default function EditCategoryPage() {
  const { id } = useParams();
  const router = useRouter();

  const [category, setCategory] = useState({
    name: "",
    description: "",
    img: "",
    slug: "",
    file: null as File | null,
    parentCategory: "",
  });

  const [loading, setLoading] = useState(true);
  const [previewURL, setPreviewURL] = useState("");
  const [mainCategories, setMainCategories] = useState<{ _id: string; name: string }[]>([]);

  useEffect(() => {
    if (id) {
      fetchCategory();
      fetchMainCategories();
    }
  }, [id]);

  const fetchCategory = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/categories/${id}`);
      setCategory({
        name: res.data.name,
        description: res.data.description,
        img: res.data.img,
        slug: res.data.slug,
        file: null,
        parentCategory: res.data.parentCategory || "",
      });
      setPreviewURL(`http://localhost:5000/uploads/${res.data.img}`);
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch category", err);
    }
  };

  const fetchMainCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories?parentCategory=null");
      setMainCategories(res.data);
    } catch (err) {
      console.error("Failed to fetch main categories", err);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const localPreview = URL.createObjectURL(file);
      setCategory((prev) => ({ ...prev, file }));
      setPreviewURL(localPreview);
    }
  };
    useEffect(() => {
      if (!category.name) {
        setCategory((prev) => ({ ...prev, slug: "" }));
        return;
      }
      const generatedSlug = category.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");
      setCategory((prev) => ({ ...prev, slug: generatedSlug }));
    }, [category.name]);

  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append("name", category.name);
      formData.append("description", category.description);
      formData.append("slug", category.slug);
      if (category.file) formData.append("image", category.file);
      formData.append("parentCategory", category.parentCategory || "");

      await axios.put(`http://localhost:5000/api/categories/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      router.push("/categories");
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-900">
        <p className="text-gray-400 text-xl">Loading category data...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex flex-col items-center px-6 py-12">
      <div className="w-full max-w-3xl bg-gray-850 rounded-3xl p-10 shadow-xl ring-1 ring-green-600/40">
        <h1 className="text-4xl font-extrabold text-white mb-8 select-none drop-shadow-md">✏️ Edit Category</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="space-y-8"
          noValidate
        >
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-white/90 font-semibold mb-2 cursor-pointer">
              Category Name <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              type="text"
              value={category.name}
              onChange={(e) => setCategory({ ...category, name: e.target.value })}
              required
              placeholder="Enter category name"
              className="w-full rounded-xl bg-gray-900/80 border border-green-600 focus:border-green-400 focus:ring-2 focus:ring-green-500 text-white px-4 py-3 text-lg placeholder-gray-500 shadow-md transition"
              autoComplete="off"
            />
          </div>
           <div>
            <label htmlFor="slug" className="block text-white/90 font-semibold mb-2 cursor-pointer">
              Category Slug <span className="text-red-500">*</span>
            </label>
            <input
              id="slug"
              type="text"
              value={category.slug}
              required
              placeholder="Enter category name"
              className="w-full rounded-xl bg-gray-900/80 border border-green-600 focus:border-green-400 focus:ring-2 focus:ring-green-500 text-white px-4 py-3 text-lg placeholder-gray-500 shadow-md transition"
              autoComplete="off"
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-white/90 font-semibold mb-2 cursor-pointer">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              rows={4}
              value={category.description}
              onChange={(e) => setCategory({ ...category, description: e.target.value })}
              required
              placeholder="Enter category description"
              className="w-full rounded-xl bg-gray-900/80 border border-green-600 focus:border-green-400 focus:ring-2 focus:ring-green-500 text-white px-4 py-3 text-lg placeholder-gray-500 shadow-md resize-none transition"
            />
          </div>

          {/* Parent Category */}
          <div>
            <label htmlFor="parentCategory" className="block text-white/90 font-semibold mb-2 cursor-pointer">
              Parent Category (optional)
            </label>
            <select
              id="parentCategory"
              value={category.parentCategory}
              onChange={(e) => setCategory((prev) => ({ ...prev, parentCategory: e.target.value }))}
              className="w-full rounded-xl bg-gray-900/80 border border-green-600 focus:border-green-400 focus:ring-2 focus:ring-green-500 text-white px-4 py-3 text-lg shadow-md transition cursor-pointer"
            >
              <option value="">-- None (Main Category) --</option>
              {mainCategories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Image Upload */}
          <div>
            <label htmlFor="image" className="block text-white/90 font-semibold mb-2 cursor-pointer">
              Category Image {category.img ? "" : <span className="text-red-500">*</span>}
            </label>
            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="file:bg-green-600 file:text-white file:rounded-lg file:px-5 file:py-3 file:border-0 file:font-semibold hover:file:bg-green-500 cursor-pointer w-full"
            />
            {previewURL && (
              <div className="mt-5 rounded-2xl overflow-hidden w-36 h-36 shadow-lg border-2 border-green-600">
                <Image
                  src={previewURL}
                  alt="Category Preview"
                  width={144}
                  height={144}
                  className="object-cover"
                  unoptimized
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!category.name || !category.description}
            className={`w-full py-4 mt-6 rounded-3xl font-extrabold text-xl transition ${!category.name || !category.description
                ? "bg-gray-600 cursor-not-allowed text-gray-400"
                : "bg-green-600 hover:bg-green-500 text-white shadow-lg"
              }`}
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
