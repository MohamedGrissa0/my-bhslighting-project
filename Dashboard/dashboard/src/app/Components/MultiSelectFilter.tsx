"use client";

import React, { useState, useRef, useEffect } from "react";
import { Check } from "phosphor-react";

interface MultiSelectFilterProps {
  label: string;
  options: string[];
  value: string[];
  onChange: (newValue: string[]) => void;
  onApply: () => void;
}

const MultiSelectFilter: React.FC<MultiSelectFilterProps> = ({
  label,
  options,
  value,
  onChange,
  onApply,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (option: string) => {
    if (value.includes(option)) {
      onChange(value.filter((item) => item !== option));
    } else {
      onChange([...value, option]);
    }
  };

  return (
    <div className="relative w-full max-w-xs" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left px-4 py-2 bg-[#1c252e] border border-[#334155] text-white rounded-xl text-sm hover:border-white transition"
      >
        {label}
      </button>

      {isOpen && (
        <div className="absolute mt-2 z-10  w-full bg-[#1c252e] border border-[#334155] rounded-xl shadow-lg text-white p-2 space-y-1">
          {options.map((option) => (
            <div
              key={option}
              className="flex items-center justify-between px-2 py-1 hover:bg-gray-700 rounded-md cursor-pointer"
              onClick={() => toggleOption(option)}
            >
              <span className="text-sm">{option}</span>
              {value.includes(option) && <Check size={16} />}
            </div>
          ))}

         
        </div>
      )}
    </div>
  );
};

export default MultiSelectFilter;
