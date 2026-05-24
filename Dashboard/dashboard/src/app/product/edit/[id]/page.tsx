  "use client";

  import React, { useEffect, useRef, useMemo,useState } from "react";
  import { useRouter, useParams } from "next/navigation";
  import { Trash2, ChevronDown } from "react-feather";
  import { Switch, FormControlLabel } from "@mui/material";
  import toast from "react-hot-toast";
  import SyncLoader from "react-spinners/SyncLoader";
  import { motion, AnimatePresence } from "framer-motion";
  import clsx from "clsx";
import CategoryInputField from "@/app/Components/CategoryInputField";
  const initialDimensions = { length: "", width: "", height: "" };

  export default function EditProductPage() {
    const router = useRouter();
    const { id: productId } = useParams();

    const [categories, setCategories] = useState<{ _id: string; name: string }[]>([]);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
      name: "",
      slug: "",
      shortDescription: "",
      content: "",
      tags: [] as string[],
      sku: "",
      material: [] as string[],
      weight: "",
      stock: "",
      dimensions: { ...initialDimensions },
      price: "",
      discountPrice: "",
      tax: "",
      categories: [] ,  
      metaSlug: "",
      metaTitle: "",
      metaDescription: "",
      // Add sizes if you want later: sizes: "",
    });

    // Images (existing + new previews)
    const [existingImages, setExistingImages] = useState<string[]>([]);
    const [existingSeoImages, setExistingSeoImages] = useState<string[]>([]);
    const [newImages, setNewImages] = useState<File[]>([]);
    const [newPreviews, setNewPreviews] = useState<string[]>([]);
    const [newSeoImages, setNewSeoImages] = useState<File[]>([]);
    const [newSeoPreviews, setNewSeoPreviews] = useState<string[]>([]);

    const [isPublished, setIsPublished] = useState(false);

    // Variants
    const [enabled, setEnabled] = useState(false);
    const [variantOptions, setVariantOptions] = useState([{ id: 1, option: "", values: [] as string[] }]);

    // SEO toggle
    const [openSeo, setOpenSeo] = useState(false);

    // Related products
    const [allProducts, setAllProducts] = useState<any[]>([]);
    const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<any[]>([]);

    // Fetch categories
    useEffect(() => {
      async function fetchCategories() {
        try {
          const res = await fetch("http://localhost:5000/api/categories");
          if (!res.ok) throw new Error("Failed to fetch categories");
          const data = await res.json();
          const mapped = data.map((cat: any, i: number) =>
            cat._id ? { _id: cat._id, name: cat.name } : { _id: i.toString(), name: cat }
          );
          setCategories(mapped);
        } catch {
          toast.error("Failed to load categories");
        }
      }
      fetchCategories();
    }, []);

    // Fetch all products
    useEffect(() => {
      async function fetchAllProducts() {
        try {
          const res = await fetch("http://localhost:5000/api/products");
          if (!res.ok) throw new Error("Failed to fetch products");
          const data = await res.json();
          setAllProducts(data);
          setFilteredProducts(data.filter((item: any) => item._id !== productId));
        } catch (error) {
          console.error(error);
        }
      }
      fetchAllProducts();
    }, [productId]);

    // Fetch product data
    useEffect(() => {
      if (!productId || allProducts.length === 0) return;

      setLoading(true);

      async function fetchProduct() {
        try {
          const res = await fetch(`http://localhost:5000/api/products/${productId}`);
          if (!res.ok) throw new Error("Failed to fetch product");
          const data = await res.json();

          setFormData({
            name: data.name || "",
            slug: data.slug || "",
            shortDescription: data.shortDescription || "",
            content: data.content || "",
            tags: Array.isArray(data.tags) ? data.tags : [],
            sku: data.sku || "",
            material: Array.isArray(data.material) ? data.material : [],
            weight: data.weight !== undefined ? data.weight.toString() :  "",
            stock: data.stock !== undefined ? data.stock.toString() : "",
            dimensions: data.dimensions
              ? {
                length: data.dimensions.length?.toString() || "",
                width: data.dimensions.width?.toString() || "",
                height: data.dimensions.height?.toString() || "",
              }
              : { ...initialDimensions },
            price: data.price !== undefined ? data.price.toString() : "",
            discountPrice: data.discountPrice !== undefined ? data.discountPrice.toString() : "",
            tax: data.tax !== undefined ? data.tax.toString() : "",
            categories: Array.isArray(data.category) ? data.category : [],
            metaSlug: data.metaSlug || "",
            metaTitle: data.metaTitle || "",
            metaDescription: data.metaDescription || "",
          });

          setIsPublished(Boolean(data.isPublished));
          setExistingImages(data.images || []);
          setExistingSeoImages(data.seoImages || []);

          setVariantOptions(
            data.variants && data.variants.length > 0
              ? data.variants.map((v: any, i: number) => ({ id: i + 1, option: v.option, values: v.values }))
              : [{ id: 1, option: "", values: [] }]
          );
          setEnabled(data.variants && data.variants.length > 0);

          const relatedObjs = (data.relatedProducts || [])
            .map((relId: string) => allProducts.find((p) => p._id === relId))
            .filter(Boolean);
          setRelatedProducts(relatedObjs);
        } catch (error) {
          console.error(error);
          toast.error("Failed to load product");
        } finally {
          setLoading(false);
        }
      }

      fetchProduct();
    }, [productId, allProducts]);

    // Slug auto-generate
    useEffect(() => {
      if (!formData.name) {
        setFormData((prev) => ({ ...prev, slug: "" }));
        return;
      }
      const generatedSlug = formData.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");
      setFormData((prev) => ({ ...prev, slug: generatedSlug }));
    }, [formData.name]);

    // Build image URL
    const buildImageUrl = (filename: string) => `http://localhost:5000/uploads/${filename}`;

    // Handle simple and nested input changes
    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
      const { name, value } = e.target;
      if (["length", "width", "height"].includes(name)) {
        setFormData((prev) => ({
          ...prev,
          dimensions: { ...prev.dimensions, [name]: value },
        }));
      } else {
        setFormData((prev) => ({ ...prev, [name]: value }));
      }
    };

    // Handle arrays (tags, material)
    const handleArrayChange = (
      name: "tags" | "material" | "categories",
      values: string[] | { _id: string; name: string }[]
    ) => {
      setFormData((prev) => ({
        ...prev,
        [name]: values.filter((v) => (typeof v === "string" ? v.trim() !== "" : true)),
      }));
    };

    // Image upload handlers
    const handleImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!e.target.files) return;
      const files = Array.from(e.target.files);
      setNewImages(files);
      newPreviews.forEach((url) => URL.revokeObjectURL(url));
      setNewPreviews(files.map((file) => URL.createObjectURL(file)));
    };
    const handleSeoImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!e.target.files) return;
      const files = Array.from(e.target.files);
      setNewSeoImages(files);
      newSeoPreviews.forEach((url) => URL.revokeObjectURL(url));
      setNewSeoPreviews(files.map((file) => URL.createObjectURL(file)));
    };

    // Delete images
    const deleteExistingImage = (filename: string) =>
      setExistingImages((prev) => prev.filter((img) => img !== filename));
    const deleteExistingSeoImage = (filename: string) =>
      setExistingSeoImages((prev) => prev.filter((img) => img !== filename));

    // Related products handlers
    const removeRelatedProduct = (id: string) => setRelatedProducts((prev) => prev.filter((p) => p._id !== id));
    const handleRelatedSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
      const search = e.target.value.toLowerCase();
      const filtered = allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(search) &&
          !relatedProducts.some((r) => r._id === p._id) &&
          p._id !== productId
      );
      setFilteredProducts(filtered);
    };
    const addRelatedProduct = (prod: any) => {
      setRelatedProducts((prev) => [...prev, prod]);
      setFilteredProducts((prev) => prev.filter((p) => p._id !== prod._id));
    };

    // Variants handlers
    const handleOptionChange = (id: number, key: "option" | "values", value: any) => {
      setVariantOptions((prev) =>
        prev.map((variant) => (variant.id === id ? { ...variant, [key]: value } : variant))
      );
    };
    const handleValueAdd = (id: number, val: string) => {
      if (!val.trim()) return;
      setVariantOptions((prev) =>
        prev.map((variant) => {
          if (variant.id === id && !variant.values.includes(val)) {
            return { ...variant, values: [...variant.values, val] };
          }
          return variant;
        })
      );
    };
    const handleValueRemove = (id: number, val: string) => {
      setVariantOptions((prev) =>
        prev.map((variant) =>
          variant.id === id ? { ...variant, values: variant.values.filter((v) => v !== val) } : variant
        )
      );
    };
    const handleRemoveOption = (id: number) => {
      setVariantOptions((prev) => prev.filter((variant) => variant.id !== id));
    };
    const handleAddOption = () => {
      const newId = variantOptions.length ? Math.max(...variantOptions.map((v) => v.id)) + 1 : 1;
      setVariantOptions((prev) => [...prev, { id: newId, option: "", values: [] }]);
    };

    // Submit handler
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);

      try {
        const form = new FormData();

        // Append simple fields except dimensions, category, variants, relatedProducts
        form.append("name", formData.name);
        form.append("slug", formData.slug);
        form.append("shortDescription", formData.shortDescription);
        form.append("content", formData.content);
        form.append("sku", formData.sku);
        form.append("metaSlug", formData.metaSlug);
        form.append("metaTitle", formData.metaTitle);
        form.append("metaDescription", formData.metaDescription);
        form.append("isPublished", isPublished ? "true" : "false");

        // Arrays of strings
        form.append("tags", JSON.stringify(formData.tags));
        form.append("material", JSON.stringify(formData.material));

        // Numbers as strings
        form.append("weight", formData.weight ? Number(formData.weight).toString() : "0");
        form.append("stock", formData.stock ? Number(formData.stock).toString() : "0");
        form.append("price", formData.price ? Number(formData.price).toString() : "0");
        form.append("discountPrice", formData.discountPrice ? Number(formData.discountPrice).toString() : "0");
        form.append("tax", formData.tax ? Number(formData.tax).toString() : "0");

        // Dimensions (numbers)
        const dimensionsToSend = {
          length: Number(formData.dimensions.length) || 0,
          width: Number(formData.dimensions.width) || 0,
          height: Number(formData.dimensions.height) || 0,
        };
        form.append("dimensions", JSON.stringify(dimensionsToSend));

        // Categories: send array of names (strings)
        // ✅ Send array of category IDs (not names)
        form.append(
          "category",
          JSON.stringify(formData.categories.map((cat) => cat._id))
        );

        // Variants: remove id before sending
        const variantsToSend = variantOptions.map(({ option, values }) => ({ option, values }));
        form.append("variants", JSON.stringify(variantsToSend));

        // Related products as array of ObjectIds
        form.append(
          "relatedProducts",
          JSON.stringify(relatedProducts.map((p) => p._id))
        );

        // Existing images info for backend to keep/delete
        form.append("existingImages", JSON.stringify(existingImages));
        form.append("existingSeoImages", JSON.stringify(existingSeoImages));

        // Append new files
        newImages.forEach((img) => form.append("images", img));
        newSeoImages.forEach((img) => form.append("seoImages", img));

        const res = await fetch(`http://localhost:5000/api/products/${productId}`, {
          method: "PUT",
          body: form,
        });

        if (!res.ok) throw new Error("Failed to update product");

        toast.success("Product updated successfully");
        router.push("/product");
      } catch (error) {
        console.error(error);
        toast.error("Failed to update product");
      } finally {
        setLoading(false);
      }
    };

    if (loading) {
      return (
        <div className="flex justify-center items-center h-screen ">
          <SyncLoader color="#00a76f" size={30} />
        </div>
      );
    }


    console.log(formData)
    return (
      <div className="max-w-5xl mx-auto p-6 text-white  min-h-screen">
        <h1 className="text-3xl font-bold mb-8">Edit Product</h1>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic info */}
          <InputField label="Product Name" name="name" value={formData.name} onChange={handleChange} required />

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="text-sm select-none">/products/</div>
            <input
              type="text"
              value={formData.slug}
              readOnly
              placeholder="Slug (auto-generated)"
              className="border px-4 py-2 rounded-md text-sm w-full sm:w-1/2 bg-gray-700 text-gray-400 cursor-not-allowed"
            />
          </div>

          <TextArea label="Sub Description" name="shortDescription" value={formData.shortDescription} onChange={handleChange} />
          <TextArea label="Content" name="content" value={formData.content} onChange={handleChange} />

          {/* Arrays */}
          <ArrayInputField label="Material" name="material" values={formData.material} onChange={handleArrayChange} />
          <ArrayInputField label="Tags" name="tags" values={formData.tags} onChange={handleArrayChange} />

          {/* Other inputs */}
          {["sku", "weight", "stock"].map((field) => (
            <InputField
              key={field}
              label={field.charAt(0).toUpperCase() + field.slice(1)}
              name={field}
              type={field === "stock" || field === "weight" ? "number" : "text"}
              value={formData[field as keyof typeof formData]}
              onChange={handleChange}
            />
          ))}

          {/* Dimensions */}
          <fieldset className="border border-gray-700 p-4 rounded-md">
            <legend className="text-sm mb-2">Dimensions (cm)</legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {Object.entries(formData.dimensions).map(([dim, val]) => (
                <input
                  key={dim}
                  name={dim}
                  type="number"
                  min="0"
                  step="any"
                  value={val}
                  onChange={handleChange}
                  placeholder={dim.charAt(0).toUpperCase() + dim.slice(1)}
                  className="p-3 border rounded-lg bg-transparent text-white border-gray-700"
                />
              ))}
            </div>
          </fieldset>

          {/* Price and tax */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {["price", "discountPrice", "tax"].map((field) => (
              <InputField
                key={field}
                label={field.charAt(0).toUpperCase() + field.slice(1)}
                name={field}
                type="number"
                min="0"
                step="any"
                value={formData[field as keyof typeof formData]}
                onChange={handleChange}
              />
            ))}
          </div>

          {/* Related Products */}
          <div>
            <h2 className="mb-2 text-lg font-semibold">Related Products</h2>
            {relatedProducts.length === 0 && <p className="text-gray-400 mb-2">No related products added</p>}
            <div className="flex flex-wrap gap-3 mb-4">
              {relatedProducts.map((prod) => (
                <div
                  key={prod._id}
                  className="bg-gray-800 rounded p-2 flex items-center gap-3"
                >
                  {prod.images && prod.images.length > 0 ? (
                    <img
                      src={buildImageUrl(prod.images[0])}
                      alt={prod.name}
                      className="w-14 h-14 object-cover rounded"
                    />
                  ) : (
                    <div className="w-14 h-14 flex items-center justify-center bg-gray-700 rounded text-gray-400 text-xs">
                      No Image
                    </div>
                  )}
                  <div className="flex-1">{prod.name}</div>
                  <button
                    type="button"
                    onClick={() => removeRelatedProduct(prod._id)}
                    className="p-1 rounded hover:bg-red-600"
                    title="Remove related product"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
            <input
              type="text"
              placeholder="Search products to relate"
              onChange={handleRelatedSearch}
              className="w-full p-2 rounded bg-gray-800 text-white border border-gray-700"
            />
            <div className="max-h-40 overflow-y-auto mt-2 border border-gray-700 rounded-md bg-gray-800">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((prod) => (
                  <div
                    key={prod._id}
                    onClick={() => addRelatedProduct(prod)}
                    className="flex items-center gap-3 p-2 cursor-pointer rounded hover:bg-green-700 transition"
                    title={prod.name}
                  >
                    {prod.images && prod.images.length > 0 ? (
                      <img
                        src={`http://localhost:5000/uploads/${prod.images[0]}`}
                        alt={prod.name}
                        className="w-12 h-12 object-cover rounded"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-12 h-12 flex items-center justify-center bg-gray-700 rounded text-gray-400 text-xs">
                        No Image
                      </div>
                    )}
                    <span className="text-white truncate">{prod.name}</span>
                  </div>
                ))
              ) : (
                <p className="text-gray-400 p-2 text-center">No products found</p>
              )}
            </div>

          </div>

          {/* Category */}


<CategoryInputField
  label="Categories"
  values={formData.categories}
  onChange={(newCats) => setFormData((prev) => ({ ...prev, categories: newCats }))}
  allCategories={categories}
/>
<div>



</div>

          {/* Publish */}
          <FormControlLabel
            control={<Switch checked={isPublished} onChange={() => setIsPublished((prev) => !prev)} color="success" />}
            label="Publish Product"
          />

          {/* Variants */}
          <div className="border border-gray-700 rounded p-4">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-semibold">Variants</h2>
              <FormControlLabel
                control={<Switch checked={enabled} onChange={() => setEnabled((prev) => !prev)} color="success" />}
                label="Enable Variants"
              />
            </div>
            {enabled && (
              <>
                {variantOptions.map(({ id, option, values }) => (
                  <div key={id} className="mb-4 border-b border-gray-700 pb-4">
                    <div className="flex justify-between items-center mb-2">
                      <input
                        type="text"
                        placeholder="Option name (e.g. Color)"
                        value={option}
                        onChange={(e) => handleOptionChange(id, "option", e.target.value)}
                        className="p-2 rounded bg-gray-800 border border-gray-700 text-white w-full max-w-xs"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveOption(id)}
                        className="ml-4 p-1 rounded hover:bg-red-600"
                        title="Remove option"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                    <ValuesInput
                      values={values}
                      onAdd={(val) => handleValueAdd(id, val)}
                      onRemove={(val) => handleValueRemove(id, val)}
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={handleAddOption}
                  className="bg-green-600 px-4 py-2 rounded text-white"
                >
                  Add Variant Option
                </button>
              </>
            )}
          </div>

          {/* SEO Section */}
          <div className="border border-gray-700 rounded p-4">
            <div
              onClick={() => setOpenSeo((prev) => !prev)}
              className="flex justify-between items-center cursor-pointer select-none mb-2"
            >
              <h2 className="text-lg font-semibold">SEO Settings</h2>
              <ChevronDown
                size={24}
                className={`transition-transform duration-300 ${openSeo ? "rotate-180" : "rotate-0"}`}
              />
            </div>
            {openSeo && (
              <>
                <InputField
                  label="Meta Slug"
                  name="metaSlug"
                  value={formData.metaSlug}
                  onChange={handleChange}
                />
                <InputField
                  label="Meta Title"
                  name="metaTitle"
                  value={formData.metaTitle}
                  onChange={handleChange}
                />
                <TextArea
                  label="Meta Description"
                  name="metaDescription"
                  value={formData.metaDescription}
                  onChange={handleChange}
                />

                {/* SEO Images */}
                <div className="mb-4">
                  <label className="block mb-1 text-sm">SEO Images</label>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleSeoImagesChange}
                    className="mb-2 text-sm"
                  />
                  <div className="flex gap-2 flex-wrap">
                    {/* Existing */}
                    {existingSeoImages.map((img) => (
                      <div key={img} className="relative">
                        <img
                          src={buildImageUrl(img)}
                          alt="SEO"
                          className="w-20 h-20 object-cover rounded"
                        />
                        <button
                          type="button"
                          onClick={() => deleteExistingSeoImage(img)}
                          className="absolute top-0 right-0 bg-red-600 p-1 rounded-full hover:bg-red-800"
                          title="Remove image"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                    {/* New previews */}
                    {newSeoPreviews.map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt="New SEO"
                        className="w-20 h-20 object-cover rounded"
                      />
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Images Section (existing + new) */}
          <div className="mb-6">
            <label className="block mb-1 text-sm">Product Images</label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImagesChange}
              className="mb-2"
            />
            <div className="flex gap-2 flex-wrap">
              {/* Existing */}
              {existingImages.map((img) => (
                <div key={img} className="relative">
                  <img
                    src={buildImageUrl(img)}
                    alt="Product"
                    className="w-20 h-20 object-cover rounded"
                  />
                  <button
                    type="button"
                    onClick={() => deleteExistingImage(img)}
                    className="absolute top-0 right-0 bg-red-600 p-1 rounded-full hover:bg-red-800"
                    title="Remove image"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
              {/* New previews */}
              {newPreviews.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="New product"
                  className="w-20 h-20 object-cover rounded"
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-md font-semibold transition disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    );
  }

  function InputField({
    label,
    name,
    type = "text",
    value,
    onChange,
    required = false,
  }: {
    label: string;
    name: string;
    type?: string;
    value: any;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
  }) {
    return (
      <div className="flex flex-col mb-4">
        <label htmlFor={name} className="mb-1 text-sm">
          {label}
        </label>
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className="p-3 border rounded bg-transparent border-gray-600 text-white"
          required={required}
        />
      </div>
    );
  }

  function TextArea({
    label,
    name,
    value,
    onChange,
  }: {
    label: string;
    name: string;
    value: any;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  }) {
    return (
      <div className="flex flex-col mb-4">
        <label htmlFor={name} className="mb-1 text-sm">
          {label}
        </label>
        <textarea
          id={name}
          name={name}
          rows={4}
          value={value}
          onChange={onChange}
          className="p-3 border rounded bg-transparent border-gray-600 text-white"
        />
      </div>
    );
  }

  function ArrayInputField({
    label,
    name,
    values,
    onChange,
  }: {
    label: string;
    name: "tags" | "material" | "categories";
    values: string[];
    onChange: (name: "tags" | "material", values: string[]) => void;
  }) {
    const [input, setInput] = useState("");

    const handleAdd = () => {
      if (!input.trim()) return;
      const updated = [...values, input.trim()];
      onChange(name, updated);
      setInput("");
    };

    const handleRemove = (val: string) => {
      const updated = values.filter((v) => v !== val);
      onChange(name, updated);
    };

    return (
      <div className="mb-4">
        <label className="block mb-1 text-sm">{label}</label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-grow border border-gray-600 rounded bg-transparent text-white p-2"
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAdd())}
            placeholder={`Add ${label.toLowerCase()}`}
          />
          <button type="button" onClick={handleAdd} className="bg-green-600 px-3 rounded text-white">
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {values.map((val) => (
            <div key={val} className="bg-green-700 px-3 py-1 rounded-full flex items-center gap-2">
              {val}
              <button type="button" onClick={() => handleRemove(val)}>
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }





  function ValuesInput({
    values,
    onAdd,
    onRemove,
  }: {
    values: string[];
    onAdd: (val: string) => void;
    onRemove: (val: string) => void;
  }) {
    const [input, setInput] = useState("");

    const handleAdd = () => {
      if (!input.trim()) return;
      onAdd(input.trim());
      setInput("");
    };

    return (
      <div>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-grow border border-gray-600 rounded bg-transparent text-white p-2"
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAdd())}
            placeholder="Add value"
          />
          <button type="button" onClick={handleAdd} className="bg-green-600 px-3 rounded text-white">
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {values.map((val) => (
            <div key={val} className="bg-green-700 px-3 py-1 rounded-full flex items-center gap-2">
              {val}
              <button type="button" onClick={() => onRemove(val)}>
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }






