"use client";

import React, { useState, useEffect } from "react";
import { Image } from "phosphor-react";
import { Switch, FormControlLabel } from "@mui/material";
import { ChevronDown, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";
import { Search } from "lucide-react"; // Place this at the top
import Select from "react-select";


const Page = () => {
  const [openSeo, setOpenSeo] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const [openVariants, setOpenVariants] = useState(true);
  const [isPublished, setIsPublished] = useState(false);

  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [seoImages, setSeoImages] = useState([]);
  const [seoPreviews, setSeoPreviews] = useState([]);

  const [slug, setSlug] = useState("");
  const [enabled, setEnabled] = useState(true);
  const [variantOptions, setVariantOptions] = useState([]);
  useEffect(() => {
    if (variantOptions.length === 0) {
      setVariantOptions([{ id: uuidv4(), option: "", values: [] }]);
    }
  }, []);
  const [allProducts, setAllProducts] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    setFilteredProducts(allProducts); // initialize with full list
  }, [allProducts]);
  const [formData, setFormData] = useState({
    name: "",
    shortDescription: "",
    content: "",
    stock: "",
    sku: "",
    sizes: "",
    weight: "",
    dimensions: { length: "", width: "", height: "" },
    price: "",
    discountPrice: "",
    tax: "",
    material: [],
    category: [],
    metaSlug: "",
    metaTitle: "",
    metaDescription: "",
  });
  const [tags, setTags] = useState<string[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/products");
        const data = await res.json();
        setAllProducts(data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    return () => {
      previews.forEach(URL.revokeObjectURL);
      seoPreviews.forEach(URL.revokeObjectURL);
    };
  }, [previews, seoPreviews]);

  const handleAddOption = () => {
    setVariantOptions((prev) => [...prev, { id: Date.now() + Math.random(), option: "", values: [] }]);
  };

  const handleRemoveOption = (id) => {
    setVariantOptions((prev) => prev.filter((opt) => opt.id !== id));
  };

  const handleValueAdd = (id, value) => {
    if (!value.trim()) return;
    setVariantOptions((prev) =>
      prev.map((opt) =>
        opt.id === id ? { ...opt, values: [...new Set([...opt.values, value.trim()])] } : opt
      )
    );
  };

  const handleValueRemove = (id, value) => {
    setVariantOptions((prev) =>
      prev.map((opt) => (opt.id === id ? { ...opt, values: opt.values.filter((val) => val !== value) } : opt))
    );
  };

  const handleOptionChange = (id, field, value) => {
    setVariantOptions((prev) =>
      prev.map((opt) => (opt.id === id ? { ...opt, [field]: value } : opt))
    );
  };

  useEffect(() => {
    const generatedSlug = formData.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .replace(/\s+/g, "-");

    setSlug(generatedSlug);
  }, [formData.name]);

  const handleChange = (e) => {
    const { name, value, options } = e.target;
console.log(selectedCategories)
    if (name === "category") {
      // Get all selected options as array of values
      const selectedOptions = Array.from(options)
        .filter((option) => option.selected)
        .map((option) => option.value);
      setFormData((prev) => ({
        ...prev,
        category: selectedOptions,
      }));
    } else if (["length", "width", "height"].includes(name)) {
      setFormData((prev) => ({
        ...prev,
        dimensions: { ...prev.dimensions, [name]: value },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };


  // Validation function
  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Product Name is required");
      return false;
    }
    if (!slug.trim()) {
      toast.error("Slug is required");
      return false;
    }
    if (selectedCategories.length === 0) {
      toast.error("Please select at least one category");
      return false;
    }
if (
  !selectedCategories.length ||
  !selectedCategories.every(selected =>
    categories.some(cat => cat.label === selected.label)
  )
) {
  toast.error("Please select at least one valid category");
  console.log("categories:", categories);
  console.log("formData:", formData);
  console.log("selectedCategories:", selectedCategories);
  console.log("formData.category:", formData.category);
  return false;
}


    if (formData.price === "" || isNaN(Number(formData.price)) || Number(formData.price) < 0) {
      toast.error("Price must be a valid positive number");
      return false;
    }
    if (formData.discountPrice !== "" && (isNaN(Number(formData.discountPrice)) || Number(formData.discountPrice) < 0)) {
      toast.error("Discount Price must be a valid positive number");
      return false;
    }
    if (formData.tax !== "" && (isNaN(Number(formData.tax)) || Number(formData.tax) < 0)) {
      toast.error("Tax must be a valid positive number");
      return false;
    }
    if (formData.stock !== "" && (isNaN(Number(formData.stock)) || Number(formData.stock) < 0)) {
      toast.error("Stock must be a valid positive number");
      return false;
    }
    if (formData.weight !== "" && (isNaN(Number(formData.weight)) || Number(formData.weight) < 0)) {
      toast.error("Weight must be a valid positive number");
      return false;
    }
    for (const dim of ["length", "width", "height"]) {
      const val = formData.dimensions[dim];
      if (val !== "" && (isNaN(Number(val)) || Number(val) < 0)) {
        toast.error(`${dim.charAt(0).toUpperCase() + dim.slice(1)} must be a valid positive number`);
        return false;
      }
    }
    return true;
  };
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/categories");
        if (!res.ok) throw new Error("Failed to fetch categories");
        const data = await res.json();
        const mapped = data.map((cat) => ({
          value: cat._id || cat.name,
          label: cat.name,
        }));
        setCategories(mapped);
      } catch (err) {
        toast.error("Could not load categories");
      }
    };
    fetchCategories();
  }, []);

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  const form = new FormData();

  for (const key in formData) {
    if (key === "dimensions") {
      form.append(key, JSON.stringify(formData[key]));
    } else if (key === "material") {
      form.append(key, JSON.stringify(formData.material));
    } else if (key === "category") {
      selectedCategories.forEach((c) => {
        form.append("category", c.value);
      });
    } else if (["price", "discountPrice", "tax", "stock", "weight"].includes(key)) {
      form.append(key, Number(formData[key]) || 0);
    } else {
      form.append(key, formData[key]);
    }
  }

  form.append("relatedProducts", JSON.stringify(relatedProducts));
  form.append("slug", slug);
  form.append("isPublished", JSON.stringify(isPublished));
  form.append("variants", JSON.stringify(variantOptions));
  form.append("tags", JSON.stringify(tags));

  images.forEach((img) => form.append("images", img));
  seoImages.forEach((img) => form.append("seoImages", img));

  try {
    const res = await fetch("http://localhost:5000/api/products", {
      method: "POST",
      body: form,
    });

    const data = await res.json(); // 👈 get the JSON response

    if (!res.ok) {
      throw new Error(data.error || "Failed to create product");
    }

    toast.success("Product created successfully!");

    // Reset form
    setFormData({
      name: "",
      shortDescription: "",
      content: "",
      stock: "",
      sku: "",
      sizes: "",
      weight: "",
      material: [],
      dimensions: { length: "", width: "", height: "" },
      price: "",
      discountPrice: "",
      tax: "",
      category: [],
      metaSlug: "",
      metaTitle: "",
      metaDescription: "",
    });

    setTags([]);
    setSlug("");
    setVariantOptions([{ id: Date.now(), option: "", values: [] }]);
    setImages([]);
    setPreviews([]);
    setSeoImages([]);
    setSeoPreviews([]);
    setSelectedCategories([]);
    setIsPublished(false);
    setEnabled(true);

  } catch (error) {
    console.error("Error submitting product:", error.message);
    toast.error(error.message); // ✅ shows "A product with this name already exists." from backend
  }
};


  const handleImagesChange = (e) => {
    const files = Array.from(e.target.files || []);
    setImages(files);
    setPreviews(files.map((file) => URL.createObjectURL(file)));
  };

  const handleSeoImagesChange = (e) => {
    const files = Array.from(e.target.files || []);
    setSeoImages(files);
    setSeoPreviews(files.map((file) => URL.createObjectURL(file)));
  };


  return (
    <div className="min-h-screen  text-white px-4 py-10 md:px-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center md:text-left">
          Create a New Product
        </h1>
        <form onSubmit={handleSubmit} className="space-y-10">
          <InputField
            label="Product Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="text-sm">https://zigzagg.tn/products/</div>
            <input
              type="text"
              value={slug}
              readOnly
              placeholder="Slug"
              className="border px-4 py-2 rounded-md text-sm w-full sm:w-1/2 bg-transparent text-white border-gray-600"
            />
          </div>

          <TextArea
            label="Sub Description"
            name="shortDescription"
            value={formData.shortDescription}
            onChange={handleChange}
          />
          <TextArea
            label="Content"
            name="content"
            value={formData.content}
            onChange={handleChange}
          />

          {["sku", "weight", "stock"].map((field) => (
            <InputField
              key={field}
              label={field.charAt(0).toUpperCase() + field.slice(1)}
              name={field}
              type={["weight", "stock"].includes(field) ? "number" : "text"}
              value={formData[field]}
              onChange={handleChange}
            />
          ))}
          <div className="flex flex-col">
            <label className="mb-1 text-sm text-gray-300">Materials</label>

            <div className="flex flex-wrap gap-2 mb-2">
              {formData.material.map((mat, idx) => (
                <span key={idx} className="bg-purple-100 text-purple-800 px-2 py-1 rounded-md text-sm flex items-center gap-1">
                  {mat}
                  <button
                    type="button"
                    className="ml-1"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        material: prev.material.filter((m) => m !== mat),
                      }))
                    }
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <input
              type="text"
              placeholder="Type material and press Enter"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  const newMat = e.currentTarget.value.trim();
                  if (newMat && !formData.material.includes(newMat)) {
                    setFormData((prev) => ({
                      ...prev,
                      material: [...prev.material, newMat],
                    }));
                  }
                  e.currentTarget.value = "";
                }
              }}
              className="p-3 border border-gray-600 rounded-lg bg-transparent text-white"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-sm text-gray-300">Tags</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {tags.map((tag, idx) => (
                <span key={idx} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-md text-sm flex items-center gap-1">
                  {tag}
                  <button
                    type="button"
                    className="ml-1"
                    onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <input
              type="text"
              placeholder="Type a tag and press Enter"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  const newTag = e.currentTarget.value.trim();
                  if (newTag && !tags.includes(newTag)) {
                    setTags((prev) => [...prev, newTag]);
                  }
                  e.currentTarget.value = "";
                }
              }}
              className="p-3 border border-gray-600 rounded-lg bg-transparent text-white"
            />
          </div>

          <fieldset className="border border-gray-700 p-4 rounded-md">
            <legend className="text-sm mb-2">Dimensions (cm)</legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {Object.keys(formData.dimensions).map((dim) => (
                <input
                  key={dim}
                  name={dim}
                  type="number"
                  min="0"
                  step="any"
                  value={formData.dimensions[dim]}
                  onChange={handleChange}
                  placeholder={dim.charAt(0).toUpperCase() + dim.slice(1)}
                  className="p-3 border rounded-lg bg-transparent text-white border-gray-700"
                />
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {["price", "discountPrice", "tax"].map((field) => (
              <InputField
                key={field}
                label={field.charAt(0).toUpperCase() + field.slice(1)}
                name={field}
                type="number"
                min="0"
                step="any"
                value={formData[field]}
                onChange={handleChange}
              />
            ))}
          </div>


          <div>
            <label htmlFor="category" className="text-sm mb-2 block">
              Category
            </label>
            <Select
              options={categories}
              value={selectedCategories}
              onChange={(selected) => setSelectedCategories(selected || [])}
              isMulti
              placeholder="Select categories..."
              classNamePrefix="react-select"
              className="text-black"
            />
          </div>






          <div className="relative">
            <label className="text-sm mb-2 block">Related Products</label>

            <div className="relative mb-2">
              <input
                type="text"
                placeholder="Search products..."
                onChange={(e) => {
                  const search = e.target.value.toLowerCase();
                  const filtered = allProducts.filter(p =>
                    p.name.toLowerCase().includes(search)
                  );
                  setFilteredProducts(filtered);
                }}
                className="w-full p-3 pl-10 border border-gray-600 rounded-lg bg-transparent text-white"
              />
              <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            </div>

            <div className="max-h-60 overflow-y-auto border border-gray-600 rounded-md divide-y divide-gray-700">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div
                    key={product._id}
                    className={`flex items-center gap-3 p-2 cursor-pointer hover:bg-gray-800 ${relatedProducts.includes(product._id) ? "bg-gray-900" : ""
                      }`}
                    onClick={() => {
                      setRelatedProducts((prev) =>
                        prev.includes(product._id)
                          ? prev.filter((id) => id !== product._id)
                          : [...prev, product._id]
                      );
                    }}
                  >
                    <img
                      src={`http://localhost:5000/uploads/${product.images?.[0]}` || "/no-image.png"}
                      alt={product.name}
                      className="w-10 h-10 object-cover rounded"
                    />
                    <span>{product.name}</span>
                  </div>
                ))
              ) : (
                <div className="p-3 text-gray-400 text-sm">No products found.</div>
              )}
            </div>

            {relatedProducts.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {relatedProducts.map((id) => {
                  const prod = allProducts.find((p) => p._id === id);
                  return (
                    <div key={id} className="flex items-center gap-2 bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                      <img src={`http://localhost:5000/uploads/${prod?.images?.[0]}` || "/no-image.png"} alt={prod?.name} className="w-6 h-6 object-cover rounded" />
                      {prod?.name}
                      <button
                        type="button"
                        onClick={() => setRelatedProducts((prev) => prev.filter((pid) => pid !== id))}
                        className="ml-1 text-red-500"
                      >
                        ×
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>


          <FileUpload
            label="Product Images"
            accept="image/*"
            multiple
            onChange={handleImagesChange}
            previews={previews}
          />

          <div className="flex justify-between items-center">
            <span className="text-sm">Publish this product?</span>
            <FormControlLabel
              control={
                <Switch
                  checked={isPublished}
                  onChange={() => setIsPublished(!isPublished)}
                  sx={{
                    color: "#fff",
                    "&.Mui-checked": { color: "#10b981" },
                    "& .MuiSwitch-track": {
                      backgroundColor: isPublished ? "#10b981" : "#4b5563",
                    },
                  }}
                />
              }
              label=""
            />
          </div>

          <DisclosureCard title="SEO Settings" open={openSeo} setOpen={setOpenSeo}>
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

            <FileUpload
              label="SEO Images"
              accept="image/*"
              multiple
              onChange={handleSeoImagesChange}
              previews={seoPreviews}
              id="seo-image-upload"
            />
          </DisclosureCard>

          <DisclosureCard title="Variants" open={openVariants} setOpen={setOpenVariants}>
            <div className="flex justify-between items-center">
              <p className="text-sm">Enable Variants</p>
              <Switch
                checked={enabled}
                onChange={() => setEnabled(!enabled)}
                color="primary"
              />
            </div>

            {enabled &&
              variantOptions.map((variant) => (
                <div
                  key={variant.id}
                  className="p-4 border rounded-lg mt-4 space-y-4 bg-gray-900"
                >
                  <InputField
                    label="Option"
                    name="option"
                    value={variant.option}
                    onChange={(e) =>
                      handleOptionChange(variant.id, "option", e.target.value)
                    }
                    required
                  />

                  <div>
                    <label className="text-sm mb-1 block">Values</label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {variant.values.map((val) => (
                        <span
                          key={val}
                          className="bg-pink-100 text-pink-800 px-2 py-1 rounded-md text-sm flex items-center gap-1"
                        >
                          {val}
                          <button
                            type="button"
                            aria-label={`Remove value ${val}`}
                            className="ml-1 focus:outline-none"
                            onClick={() => handleValueRemove(variant.id, val)}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                    <input
                      type="text"
                      placeholder="Add value then press Enter"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleValueAdd(variant.id, e.target.value);
                          e.target.value = "";
                        }
                      }}
                      className="w-full border px-3 py-2 rounded-md bg-transparent text-white border-gray-600"
                    />
                  </div>
                  <button
                    type="button"
                    className="text-red-500 flex items-center gap-1"
                    onClick={() => handleRemoveOption(variant.id)}
                  >
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              ))}
            <button
              type="button"
              onClick={handleAddOption}
              className="text-blue-500 mt-4"
            >
              + Add Option
            </button>
          </DisclosureCard>

          <div className="text-right">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="bg-green-500 hover:bg-green-600 transition px-6 py-3 rounded-lg text-white font-semibold"
            >
              Submit Product
            </motion.button>
          </div>
        </form>
      </div>
    </div>
  );
};

const InputField = ({
  label,
  name,
  value,
  onChange,
  required = false,
  type = "text",
}) => (
  <div className="flex flex-col">
    <label htmlFor={name} className="mb-1 text-sm text-gray-300">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      required={required}
      min={type === "number" ? "0" : undefined}
      step={type === "number" ? "any" : undefined}
      className="p-3 border border-gray-600 rounded-lg bg-transparent text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
);

const TextArea = ({ label, name, value, onChange }) => (
  <div className="flex flex-col">
    <label htmlFor={name} className="mb-1 text-sm text-gray-300">
      {label}
    </label>
    <textarea
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      rows={4}
      className="w-full p-3 border border-gray-600 rounded-lg bg-transparent text-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
);

const DisclosureCard = ({ title, children, open, setOpen }) => (
  <div className="border border-gray-700 rounded-lg">
    <button
      type="button"
      className="flex justify-between items-center w-full px-4 py-3 bg-gray-800 text-left text-white font-semibold"
      onClick={() => setOpen(!open)}
      aria-expanded={open}
    >
      <span>{title}</span>
      <ChevronDown
        className={`transition-transform ${open ? "rotate-180" : ""}`}
        size={20}
      />
    </button>
    {open && <div className="p-4 space-y-4">{children}</div>}
  </div>
);

const FileUpload = ({ label, accept, multiple, onChange, previews, id }) => (
  <div>
    <label
      htmlFor={id || "file-upload"}
      className="border border-gray-700 cursor-pointer rounded-lg py-6 px-6 flex flex-col items-center justify-center text-gray-300 hover:bg-gray-900 transition"
    >
      <Image size={36} />
      <span className="mt-2">{label}</span>
      <input
        type="file"
        id={id || "file-upload"}
        accept={accept}
        multiple={multiple}
        onChange={onChange}
        className="hidden"
      />
    </label>

    {previews && previews.length > 0 && (
      <div className="mt-2 flex flex-wrap gap-2">
        {previews.map((url, idx) => (
          <img
            key={idx}
            src={url}
            alt={`preview-${idx}`}
            className="w-20 h-20 object-cover rounded-md"
          />
        ))}
      </div>
    )}
  </div>
);

export default Page;
