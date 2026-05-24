"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PencilSimple, Trash, Plus, Check, X } from "phosphor-react";
import Image from "next/image";
import axios from "axios";
import { SyncLoader } from "react-spinners";

export default function PartenairesDashboard() {
  const [partenaires, setPartenaires] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newPartenaire, setNewPartenaire] = useState({
    name: "",
    file: null as File | null,
    img: "",
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedPartenaire, setEditedPartenaire] = useState({
    name: "",
    file: null as File | null,
    img: "",
  });

  const fetchPartenaires = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/partenaires");
      setPartenaires(res.data);
    } catch (err) {
      console.error("Error fetching partenaires:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPartenaires();
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isEdit = false) => {
    const file = e.target.files?.[0];
    if (file) {
      const img = URL.createObjectURL(file);
      if (isEdit) {
        setEditedPartenaire((prev) => ({ ...prev, file, img }));
      } else {
        setNewPartenaire((prev) => ({ ...prev, file, img }));
      }
    }
  };

  const handleAdd = async () => {
    if (!newPartenaire.name || !newPartenaire.file) return;

    try {
      const formData = new FormData();
      formData.append("name", newPartenaire.name);
      formData.append("image", newPartenaire.file!);

      const res = await axios.post("http://localhost:5000/api/partenaires", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setPartenaires((prev) => [...prev, res.data]);
      setNewPartenaire({ name: "", file: null, img: "" });
    } catch (err) {
      console.error("Failed to add partenaire:", err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this partenaire?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/partenaires/${id}`);
      setPartenaires((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Failed to delete partenaire:", err);
    }
  };

  const startEdit = (p: any) => {
    setEditingId(p._id);
    setEditedPartenaire({
      name: p.name,
      img: `http://localhost:5000/uploads/${p.image}`,
      file: null,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditedPartenaire({ name: "", file: null, img: "" });
  };

  const saveEdit = async (id: string) => {
    try {
      const formData = new FormData();
      formData.append("name", editedPartenaire.name);
      if (editedPartenaire.file) {
        formData.append("image", editedPartenaire.file);
      }

      const res = await axios.put(`http://localhost:5000/api/partenaires/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setPartenaires((prev) => prev.map((p) => (p._id === id ? res.data : p)));
      cancelEdit();
    } catch (err) {
      console.error("Failed to update partenaire:", err);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen bg-gray-900">
        <SyncLoader color="#22c55e" size={30} />
      </div>
    );

    console.log(partenaires
    )
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white px-6 py-12 md:px-12">
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="mb-8">
          <h1 className="text-4xl font-extrabold">🤝 Manage Partenaires</h1>
        </header>

        {/* Add Form */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-800/70 rounded-3xl p-8 shadow-lg max-w-4xl mx-auto"
        >
          <h2 className="text-2xl font-semibold mb-6">➕ Add New Partenaire</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 items-end">
            <label className="flex flex-col text-gray-300 text-sm font-medium">
              Name
              <input
                type="text"
                placeholder="Partner name"
                value={newPartenaire.name}
                onChange={(e) => setNewPartenaire((prev) => ({ ...prev, name: e.target.value }))}
                className="mt-2 rounded-lg bg-gray-900 border border-gray-700 px-3 py-2 text-white"
              />
            </label>

            <label className="flex flex-col text-gray-300 text-sm font-medium cursor-pointer">
              Image
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e)}
                className="mt-2 file:cursor-pointer file:rounded-lg file:bg-green-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-green-500"
              />
            </label>

            <button
              onClick={handleAdd}
              disabled={!newPartenaire.name || !newPartenaire.file}
              className={`flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold transition ${
                !newPartenaire.name || !newPartenaire.file
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-500"
              }`}
            >
              <Plus size={18} /> Add
            </button>
          </div>

          {newPartenaire.img && (
            <div className="mt-6 flex items-center gap-4">
              <div className="w-24 rounded-xl shadow-lg overflow-hidden border border-gray-700">
                <Image src={newPartenaire.img} alt="Preview" width={96} height={96} className="object-cover" unoptimized />
              </div>
              <p className="text-gray-400 italic">Image preview</p>
            </div>
          )}
        </motion.section>

        {/* Table */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-gray-800/70 rounded-3xl p-8 shadow-lg max-w-7xl mx-auto overflow-x-auto"
        >
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead className="bg-gray-700 text-gray-400 uppercase text-xs font-semibold">
              <tr>
                <th className="py-3 px-5 rounded-tl-lg">Image</th>
                <th className="py-3 px-5">Name</th>
                <th className="py-3 px-5 text-center rounded-tr-lg">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {partenaires.map((p) => (
                <tr key={p._id} className="hover:bg-gray-700 transition-colors">
                  <td className="py-4 px-5">
                    <div className="rounded-lg overflow-hidden border border-gray-700 w-12 h-12">
                      <Image
                        src={editingId === p._id ? editedPartenaire.img : `http://localhost:5000${p.image}`}
                        alt={p.name}
                        width={48}
                        height={48}
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  </td>
                  <td className="py-4 px-5">
                    {editingId === p._id ? (
                      <input
                        type="text"
                        value={editedPartenaire.name}
                        onChange={(e) => setEditedPartenaire((prev) => ({ ...prev, name: e.target.value }))}
                        className="bg-gray-900 border border-gray-600 rounded px-2 py-1 w-full text-white"
                      />
                    ) : (
                      p.name
                    )}
                  </td>
                  <td className="py-4 px-5 text-center">
                    <div className="flex justify-center gap-4">
                      {editingId === p._id ? (
                        <>
                          <button
                            onClick={() => saveEdit(p._id)}
                            className="p-2 rounded-full text-green-400 hover:text-green-300"
                          >
                            <Check size={20} />
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="p-2 rounded-full text-gray-400 hover:text-gray-300"
                          >
                            <X size={20} />
                          </button>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageUpload(e, true)}
                            className="hidden"
                            id={`file-${p._id}`}
                          />
                          <label
                            htmlFor={`file-${p._id}`}
                            className="cursor-pointer p-2 text-sm text-blue-400 underline hover:text-blue-300"
                          >
                            Change Image
                          </label>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => startEdit(p)}
                            className="p-2 rounded-full text-blue-400 hover:text-blue-300"
                          >
                            <PencilSimple size={20} />
                          </button>
                          <button
                            onClick={() => handleDelete(p._id)}
                            className="p-2 rounded-full text-red-500 hover:text-red-400"
                          >
                            <Trash size={20} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {partenaires.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-12 text-center text-gray-500">
                    No partenaires found.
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
