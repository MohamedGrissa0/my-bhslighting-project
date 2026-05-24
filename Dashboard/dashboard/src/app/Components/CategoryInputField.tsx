"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { Trash2 } from "react-feather";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";

type Category = {
  _id: string;
  name: string;
};

interface Props {
  label: string;
  values: Category[];
  onChange: (values: Category[]) => void;
  allCategories: Category[];
}

export default function CategoryInputField({
  label,
  values,
  onChange,
  allCategories,
}: Props) {
  const [input, setInput] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const isFromBackend = (cat: Category) =>
    allCategories.some((c) => c._id === cat._id);

  console.log(values)
  const filteredSuggestions = useMemo(() => {
    return allCategories.filter(
      (cat) =>
        !values.some((v) => v._id === cat._id) &&
        cat.name.toLowerCase().includes(input.toLowerCase())
    );
  }, [input, values, allCategories]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAddNew = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    if (values.some((cat) => cat.name.toLowerCase() === trimmed.toLowerCase())) {
      alert("Category already added");
      return;
    }

    if (
      allCategories.some((cat) => cat.name.toLowerCase() === trimmed.toLowerCase())
    ) {
      alert("Category exists in backend, please select from dropdown");
      return;
    }

    const newCat: Category = {
      _id: crypto.randomUUID(),
      name: trimmed,
    };

    onChange([...values, newCat]);
    setInput("");
    setShowDropdown(false);
  };

  const handleSelect = (cat: Category) => {
    onChange([...values, cat]);
    setInput("");
    setShowDropdown(false);
  };

  const handleRemove = (id: string) => {
    onChange(values.filter((cat) => cat._id !== id));
  };

  return (
    <div className="relative mb-6 text-white" ref={wrapperRef}>
      <label className="block mb-2 text-sm font-medium text-white dark:text-gray-200">
        {label}
      </label>

      {/* Input and Add button */}
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAddNew();
            }
          }}
          placeholder={`Add or select ${label.toLowerCase()}`}
          className="flex-grow px-3 py-2 border border-gray-600 rounded-md bg-transparent text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button
          type="button"
          onClick={handleAddNew}
          className="px-4 py-2 text-sm font-semibold rounded bg-green-600 hover:bg-green-700 transition"
        >
          Add
        </button>
      </div>

      {/* Dropdown Suggestions */}
      <AnimatePresence>
        {showDropdown && filteredSuggestions.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="absolute z-10 mt-1 w-full max-h-48 overflow-y-auto bg-gray-900 border border-gray-700 rounded shadow-lg"
          >
            {filteredSuggestions.map((cat) => (
              <li
                key={cat._id}
                className="cursor-pointer px-4 py-2 hover:bg-green-700"
                onClick={() => handleSelect(cat)}
              >
                {cat.name}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      {/* Selected Categories */}
      <div className="flex flex-wrap gap-2 mt-3">
        {values.map((cat) => {
          const isEditable = !isFromBackend(cat);
          return (
            <motion.div
              key={cat._id}
              layout
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="flex items-center gap-2 bg-green-700 text-white px-3 py-1 rounded-full"
            >
              <input
                type="text"
                value={cat.name}
                disabled={!isEditable}
                onChange={(e) => {
                  const newName = e.target.value;
                  onChange(
                    values.map((c) =>
                      c._id === cat._id ? { ...c, name: newName } : c
                    )
                  );
                }}
                className={clsx(
                  "bg-transparent border-none outline-none truncate text-sm",
                  !isEditable && "cursor-not-allowed"
                )}
              />
              <button onClick={() => handleRemove(cat._id)} type="button">
                <Trash2 size={14} />
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
