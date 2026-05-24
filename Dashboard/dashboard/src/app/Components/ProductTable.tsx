"use client";

import React, { useEffect, useRef, useState } from "react";
import { DotsThreeVertical, PencilSimple, Trash } from "phosphor-react";
import Image from "next/image";
import { Checkbox } from "@mui/material";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation"; // at the top
import { SyncLoader } from "react-spinners";

interface Product {
  _id: string;
  name: string;
  category: string;
  createdAt: string;
  stock: number;
  price: number;
  isPublished: boolean;
  images: string[];
}

interface ProductTableProps {
  search: string;
  stock: string[];
  publish: string[];
}

const getStockStatus = (stock: number) => {
  if (stock === 0) return { label: "Out of stock", color: "bg-red-600" };
  if (stock <= 10) return { label: "Low stock", color: "bg-yellow-500" };
  return { label: `${stock} in stock`, color: "bg-green-500" };
};

const formatDate = (iso: string) => {
  const date = new Date(iso);
  const options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
  };
  return date.toLocaleDateString(undefined, options);
};

const formatTime = (iso: string) => {
  const date = new Date(iso);
  return date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
};

const ProductTable: React.FC<ProductTableProps> = ({ search, stock, publish }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkedId, setCheckedId] = useState<string | null>(null);
  const [actionMenuId, setActionMenuId] = useState<string | null>(null);
  const [filteredData, setFilteredData] = useState<Product[]>([]);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter(); // inside the component

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/products");
        const data = await res.json();
        console.log(data)
        setProducts(data);
      } catch (error) {
        toast.error("Failed to load products");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setActionMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const filtered = products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());

      const stockStatus =
        product.stock === 0
          ? "Out of stock"
          : product.stock <= 10
            ? "Low stock"
            : "In stock";
      const matchesStock = stock.length === 0 || stock.includes(stockStatus);

      const publishStatus = product.isPublished
        ? "Published"
        : product.stock === 0
          ? "Unpublished"
          : "Draft";
      const matchesPublish = publish.length === 0 || publish.includes(publishStatus);

      return matchesSearch && matchesStock && matchesPublish;
    });

    setFilteredData(filtered);
  }, [search, stock, publish, products]);

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");

      setProducts((prev) => prev.filter((p) => p._id !== id));
      toast.success("Product deleted");
    } catch (error) {
      toast.error("Failed to delete product");
      console.error(error);
    }
  };

  const handleEdit = (id: string) => {
    toast("Edit clicked. You can navigate or open a modal.");
    // You can redirect: router.push(`/admin/products/edit/${id}`);
  };


  console.log(filteredData)

if (loading)
  return (
    <div className="flex justify-center items-center h-screen">
         <SyncLoader color="#00a76f" size={30} />
       </div>
  );
  return (
    <div className="w-full overflow-x-auto text-white">
      <table className="min-w-[700px] w-full divide-y divide-gray-700 text-sm">
        <thead className="bg-[#28323d] text-left">
          <tr>
            <th className="px-4 py-2 font-medium">
              <Checkbox
                sx={{
                  color: "#00a76f",
                  "&.Mui-checked": {
                    color: "#00a76f",
                  },
                }}
              />
            </th>
            <th className="px-4 py-6 font-medium">Product</th>
            <th className="px-4 py-6 font-medium">Created At</th>
            <th className="px-4 py-6 font-medium">Stock</th>
            <th className="px-4 py-6 font-medium">Price</th>
            <th className="px-4 py-6 font-medium">Publish</th>
            <th className="px-4 py-6 font-medium">
              <DotsThreeVertical size={20} />
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {filteredData.map((product) => {
            const stockStatus = getStockStatus(product.stock);
            const isRowMenuOpen = actionMenuId === product._id;

            return (
              <tr key={product._id} className="hover:bg-[#1f2937] relative">
                <td className="px-4 py-4">
                  <Checkbox
                    checked={checkedId === product._id}
                    onChange={() =>
                      setCheckedId(checkedId === product._id ? null : product._id)
                    }
                    sx={{
                      color: "#00a76f",
                      "&.Mui-checked": {
                        color: "#00a76f",
                      },
                    }}
                  />
                </td>
                <td className="px-4 py-4 flex items-center gap-3 min-w-[200px]">
                  <Image
                    src={
                      product.images?.[0]
                        ? `http://localhost:5000/uploads/${product.images[0]}`
                        : "/no-image.jpg"
                    }
                    alt={product.name}
                    width={40}
                    height={40}
                    className="rounded-md"
                  />
                  <div>
                    <p className="font-medium text-white truncate max-w-[150px]">
                      {product.name}
                    </p>
                   <p className="text-xs text-gray-400 truncate">
  {(product.category as any[])?.map((cat) => cat.name).join(", ")}
</p>

                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <p>{formatDate(product.createdAt)}</p>
                  <p className="text-xs text-gray-400">{formatTime(product.createdAt)}</p>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${stockStatus.color}`} />
                    <span className="text-sm text-gray-300">{stockStatus.label}</span>
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap font-semibold">
                  ${product.price.toFixed(2)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 text-xs rounded-md ${product.isPublished ? "bg-cyan-600" : "bg-gray-600"
                      }`}
                  >
                    {product.isPublished ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-4 py-4 relative">
                  <DotsThreeVertical
                    size={20}
                    className="text-gray-400 cursor-pointer"
                    role="button"
                    aria-haspopup="true"
                    aria-expanded={isRowMenuOpen}
                    aria-controls={`menu-${product._id}`}
                    onClick={() =>
                      setActionMenuId(isRowMenuOpen ? null : product._id)
                    }
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        setActionMenuId(isRowMenuOpen ? null : product._id);
                      }
                    }}
                  />
                  {isRowMenuOpen && (
                    <div
                      id={`menu-${product._id}`}
                      ref={dropdownRef}
                      className="absolute top-10 right-0 bg-[#1f2937] shadow-lg rounded-md border border-gray-700 flex flex-col z-50 w-32"
                      role="menu"
                    >
                      <button
                        onClick={() => router.push(`/product/edit/${product._id}`)}
                        className="flex items-center gap-2 px-3 py-2 hover:bg-gray-700 transition text-sm"
                      >
                        <PencilSimple size={18} />
                        <span>Edit</span>
                      </button>
                      <button
                        className="flex items-center gap-2 px-3 py-2 hover:bg-gray-700 transition text-sm text-red-400"
                        onClick={() => handleDelete(product._id)}
                      >
                        <Trash size={18} />
                        <span>Delete</span>
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
