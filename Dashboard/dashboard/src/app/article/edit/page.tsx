'use client';

import { useState, useRef } from 'react';
import { Plus, ImageSquare, Trash } from 'phosphor-react';
import { motion, AnimatePresence } from 'framer-motion';

type BlockType = 'text' | 'image';

interface Block {
  id: string;
  type: BlockType;
  content: string;
}

const ArticleEditor = () => {
  const [blocks, setBlocks] = useState<Block[]>([
    { id: crypto.randomUUID(), type: 'text', content: '' },
  ]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [insertAfterId, setInsertAfterId] = useState<string | null>(null);

  const addBlock = (type: BlockType, afterId?: string) => {
    const newBlock: Block = {
      id: crypto.randomUUID(),
      type,
      content: '',
    };
    setBlocks((prev) => {
      const index = afterId ? prev.findIndex((b) => b.id === afterId) + 1 : prev.length;
      const updated = [...prev];
      updated.splice(index, 0, newBlock);
      return updated;
    });
  };

  const handleTextChange = (id: string, value: string) => {
    setBlocks((prev) =>
      prev.map((block) => (block.id === id ? { ...block, content: value } : block))
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        const imgBlock: Block = {
          id: crypto.randomUUID(),
          type: 'image',
          content: reader.result as string,
        };
        setBlocks((prev) => {
          const index = insertAfterId
            ? prev.findIndex((b) => b.id === insertAfterId) + 1
            : prev.length;
          const newBlocks = [...prev];
          newBlocks.splice(index, 0, imgBlock);
          return newBlocks;
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const deleteBlock = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div className="min-h-screen px-4 py-10 sm:px-6 lg:px-20 bg-gradient-to-tr from-[#0f2027] via-[#203a43] to-[#2c5364] text-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Create Article</h1>

        <AnimatePresence>
          {blocks.map((block) => (
            <motion.div
              key={block.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="relative group"
            >
              {block.type === 'text' ? (
                <textarea
                  value={block.content}
                  onChange={(e) => handleTextChange(block.id, e.target.value)}
                  placeholder="Start writing..."
                  className="w-full bg-transparent border border-[#334155] rounded-lg p-4 mb-4 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-600 resize-none"
                  rows={4}
                />
              ) : (
                <div className="mb-4 relative">
                  <img
                    src={block.content}
                    alt="Uploaded"
                    className="w-full rounded-lg object-cover max-h-96"
                  />
                </div>
              )}

              {/* Inline controls */}
              <div className="absolute -left-10 top-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => {
                    setInsertAfterId(block.id);
                    fileInputRef.current?.click();
                  }}
                  className="p-2 bg-gray-700 hover:bg-gray-600 rounded-full mb-2"
                  title="Insert Image"
                >
                  <ImageSquare size={18} />
                </button>
                <button
                  onClick={() => addBlock('text', block.id)}
                  className="p-2 bg-gray-700 hover:bg-gray-600 rounded-full mb-2"
                  title="Insert Text"
                >
                  <Plus size={18} />
                </button>
                <button
                  onClick={() => deleteBlock(block.id)}
                  className="p-2 bg-red-600 hover:bg-red-500 rounded-full"
                  title="Delete Block"
                >
                  <Trash size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          className="hidden"
          onChange={handleImageUpload}
        />

        <div className="mt-6 flex gap-4">
          <button
            onClick={() => addBlock('text')}
            className="px-4 py-2 bg-cyan-600 rounded-lg hover:bg-cyan-500 transition"
          >
            + Text
          </button>
          <button
            onClick={() => {
              setInsertAfterId(blocks[blocks.length - 1].id);
              fileInputRef.current?.click();
            }}
            className="px-4 py-2 bg-cyan-600 rounded-lg hover:bg-cyan-500 transition"
          >
            + Image
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArticleEditor;
