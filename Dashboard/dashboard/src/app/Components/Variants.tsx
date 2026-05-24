"use client";

import { useState } from "react";
import { TrashIcon } from "@heroicons/react/24/outline";
import { ChevronDown } from "lucide-react";
import {
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from "@heroicons/react/24/outline";

const typeOptions = ["Textual buttons", "Radio buttons", "Dropdown"];

export default function VariantsPage() {
  const [enabled, setEnabled] = useState(true);
  const [variantOptions, setVariantOptions] = useState([
    { id: Date.now(), option: "", type: typeOptions[0], values: [] },
  ]);
    const [open, setOpen] = useState(true);
  

  const handleAddOption = () => {
    setVariantOptions([
      ...variantOptions,
      {
        id: Date.now() + Math.random(),
        option: "",
        type: typeOptions[0],
        values: [],
      },
    ]);
  };

  const handleRemoveOption = (id: number) => {
    setVariantOptions(variantOptions.filter((opt) => opt.id !== id));
  };

  const handleValueAdd = (id: number, value: string) => {
    setVariantOptions((prev) =>
      prev.map((opt) =>
        opt.id === id && value.trim()
          ? {
              ...opt,
              values: [...new Set([...opt.values, value.trim()])],
            }
          : opt
      )
    );
  };

  const handleValueRemove = (id: number, value: string) => {
    setVariantOptions((prev) =>
      prev.map((opt) =>
        opt.id === id
          ? {
              ...opt,
              values: opt.values.filter((val) => val !== value),
            }
          : opt
      )
    );
  };

  const handleOptionChange = (id: number, field: string, value: string) => {
    setVariantOptions((prev) =>
      prev.map((opt) =>
        opt.id === id
          ? {
              ...opt,
              [field]: value,
            }
          : opt
      )
    );
  };

  return (
    <div className=" rounded-lg text-white border border-gray-200 shadow-sm p-6 space-y-4 md:p-8">
        <div className="flex items-center cursor-pointer mb-4" onClick={() => setOpen(!open)}>
        <ChevronDown className={`mr-2 transition-transform ${open ? 'rotate-180' : ''}`} color="#000" size={16} />
      </div>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold">Variants</h2>
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={enabled}
              onChange={() => setEnabled(!enabled)}
            />
            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-600 relative transition-colors">
              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow peer-checked:translate-x-5 transition-transform duration-200"></div>
            </div>
          </label>
        </div>

        {/* Body */}
        {enabled && (
          <div className="p-6">
            {variantOptions.map((variant) => (
              <div
                key={variant.id}
                className=" border border-gray-200 rounded-xl p-4 mb-4 shadow-sm"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                  {/* Option Name */}
                  <div>
                    <label className="block text-sm font-medium text-white mb-1">
                      Option
                    </label>
                    <input
                      type="text"
                      value={variant.option}
                      onChange={(e) =>
                        handleOptionChange(variant.id, "option", e.target.value)
                      }
                      placeholder="e.g. Size"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Type Selector */}
                  <div>
                    <label className="block text-sm font-medium text-white mb-1">
                      Type
                    </label>
                    <select
                      value={variant.type}
                      onChange={(e) =>
                        handleOptionChange(variant.id, "type", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2  focus:ring-blue-500"
                    >
                      {typeOptions.map((type) => (
                        <option key={type} value={type} className="text-black">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Values */}
                  <div>
                    <label className="block text-sm font-medium text-white mb-1">
                      Value
                    </label>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      {variant.values.map((val) => (
                        <div
                          key={val}
                          className="flex items-center bg-pink-100 text-pink-700 px-2 py-1 text-sm rounded-md"
                        >
                          {val}
                          <button
                            onClick={() => handleValueRemove(variant.id, val)}
                            className="ml-1 text-pink-500 hover:text-pink-700 font-bold"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                    <input
                      type="text"
                      placeholder="Add value then press Enter"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleValueAdd(variant.id, (e.target as HTMLInputElement).value);
                          (e.target as HTMLInputElement).value = "";
                        }
                      }}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Delete Option */}
                <div className="flex justify-end mt-4">
                  <button
                    className="text-gray-400 hover:text-red-500"
                    onClick={() => handleRemoveOption(variant.id)}
                  >
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}

            {/* Add Option Button */}
            <button
              onClick={handleAddOption}
              className="mt-2 text-pink-600 hover:text-pink-800 font-medium flex items-center"
            >
              + Add an option
            </button>
          </div>
        )}
    </div>
  );
}
