"use client";

import React, { useState, useRef, useEffect } from "react";
import { DotsThreeVertical, PencilSimple, Trash } from "phosphor-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface Article {
  _id: string; // fixed from id
  title: string;
  createdAt: string;
  mainImage: string;
  published?: boolean;
}

interface ArticleTableProps {
  articles: Article[];
  onDelete: (id: string) => Promise<void>;
}

const ArticleTable = ({ articles, onDelete }: ArticleTableProps) => {
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const [Articles , setArticles]= useState<Article[]>(articles)
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMenuOpenId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleEdit = (id: string) => {
    router.push(`/article/edit/${id}`);
  };



    const handleDeleteClick = async (id: string) => {
    try {
      const res = await fetch(`http://localhost:5000/api/articles/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");

      setArticles((prev) => prev.filter((a) => a._id !== id));
      toast.success("Article deleted");
      setMenuOpenId(null);
    } catch (error) {
      toast.error("Failed to delete Article");
      console.error(error);
    }
  };

  return (
    <div className="w-full overflow-x-auto text-white bg-white/10 backdrop-blur-md rounded-2xl">
      <table className="min-w-[600px] w-full divide-y divide-gray-700 text-sm">
        <thead className="bg-[#28323d] text-left">
          <tr>
            <th className="px-4 py-6 font-medium">Image</th>
            <th className="px-4 py-6 font-medium">Title</th>
            <th className="px-4 py-6 font-medium">Created At</th>
            <th className="px-4 py-6 font-medium">Publish</th>
            <th className="px-4 py-6 font-medium">
              <DotsThreeVertical size={20} />
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          <AnimatePresence>
            {Articles.map((article) => {
              const openMenu = menuOpenId === article._id;
              return (
                <motion.tr
                  key={article._id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="hover:bg-[#1f2937]"
                >
                  <td className="px-4 py-4">
                    <Image
                      src={`http://localhost:5000/uploads/${article.mainImage}`}
                      alt={article.title}
                      width={60}
                      height={40}
                      className="rounded-md object-cover"
                    />
                  </td>
                  <td className="px-4 py-4 font-medium">{article.title}</td>
                  <td className="px-4 py-4">
                    {new Date(article.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs rounded-md ${
                        article.published ? "bg-cyan-600" : "bg-gray-600"
                      }`}
                    >
                      {article.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-4 relative whitespace-nowrap">
                    <DotsThreeVertical
                      size={20}
                      className="text-gray-400 cursor-pointer"
                      onClick={() =>
                        setMenuOpenId(openMenu ? null : article._id)
                      }
                    />
                    {openMenu && (
                      <div
                        ref={dropdownRef}
                        className="absolute top-10 right-0 bg-[#1f2937] shadow-lg rounded-md border border-gray-700 flex flex-col z-50 w-32"
                      >
                        <button
                          onClick={() => handleEdit(article._id)}
                          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-700 transition text-sm"
                        >
                          <PencilSimple size={18} />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDeleteClick(article._id)}
                          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-700 transition text-sm text-red-400"
                        >
                          <Trash size={18} />
                          <span>Delete</span>
                        </button>
                      </div>
                    )}
                  </td>
                </motion.tr>
              );
            })}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
};

export default ArticleTable;
