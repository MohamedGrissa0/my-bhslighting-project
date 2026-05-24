'use client';

import { useState } from 'react';
import { ChevronDown, Info } from 'lucide-react';

export default function SeoSection() {
  const [open, setOpen] = useState(true);

  return (
    <div className="border rounded-lg shadow-sm p-4  text-white w-full ">
      {/* Header */}
      <div className="flex items-center justify-between cursor-pointer mb-4" onClick={() => setOpen(!open)}>
        <h2 className="flex items-center text-lg font-semibold text-gray-800">
          <ChevronDown className={`mr-2 transition-transform text-white ${open ? 'rotate-180' : ''}`} size={18} />
          SEO
          <Info className="ml-2 text-gray-400" size={16} />
        </h2>
      </div>

      {open && (
        <div className="space-y-6">
          {/* Meta Slug & Title */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-white mb-1">Meta slug</label>
              <input
                type="text"
                placeholder="Slug"
                className="w-full border rounded-md px-4 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1">Meta title</label>
              <input
                type="text"
                placeholder="Title"
                className="w-full border rounded-md px-4 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>
          </div>

          {/* Meta Description */}
          <div>
            <label className="block text-sm font-medium text-white mb-1">Meta description</label>
            <textarea
              placeholder="Description"
              rows={4}
              className="w-full border rounded-md px-4 py-2 text-sm placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          {/* Meta Images */}
          <div>
            <label className="block text-sm font-medium text-white mb-1">Meta images</label>
            <div className="w-full border rounded-md h-48 flex flex-col items-center justify-center text-center text-gray-400 hover:bg-gray-50 cursor-pointer transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12v6m0 0l-3-3m3 3l3-3M12 4v8" />
              </svg>
              <p className="text-sm">Choose file to upload</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
