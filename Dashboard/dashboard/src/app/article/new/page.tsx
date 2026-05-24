  'use client';

  import { useState, useRef, useEffect } from 'react';
  import { Plus, ImageSquare, Trash, FloppyDisk } from 'phosphor-react';
  import { motion, AnimatePresence } from 'framer-motion';
  import toast from 'react-hot-toast';
  import { FormControlLabel, Switch } from '@mui/material';

  type BlockType = 'text' | 'image';

  interface Block {
    id: string;
    type: BlockType;
    content: string; // For text or image filename/preview URL
    file?: File;     // Temporary file object for images
  }

  const ArticleEditor = () => {
    const [blocks, setBlocks] = useState<Block[]>([
      { id: crypto.randomUUID(), type: 'text', content: '' },
    ]);
    const [slug, setSlug] = useState("");

    const [title, setTitle] = useState('');
    const [published, setPublished] = useState(false);  // <-- NEW state for publish
    const [mainImageFile, setMainImageFile] = useState<File | null>(null);
    const [mainImagePreview, setMainImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const mainImageInputRef = useRef<HTMLInputElement | null>(null);
    const [insertAfterId, setInsertAfterId] = useState<string | null>(null);

    // Handle main image selection & preview
    const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        setMainImageFile(file);
        setMainImagePreview(URL.createObjectURL(file));
      }
    };

    const addBlock = (type: BlockType, afterId?: string, file?: File) => {
      const newBlock: Block = {
        id: crypto.randomUUID(),
        type,
        content: '',
        ...(file && { file }),
      };

      if (type === 'image' && file) {
        newBlock.content = URL.createObjectURL(file); // preview URL
      }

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
      const file = e.target.files?.[0];
      if (file) {
        addBlock('image', insertAfterId || undefined, file);
      }
    };

    const deleteBlock = (id: string) => {
      setBlocks((prev) => prev.filter((b) => b.id !== id));
    };

          useEffect(() => {
          const generatedSlug = title
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, "")
            .replace(/\s+/g, "-");
      
          setSlug(generatedSlug);
        }, [title]);

  const handleSave = async () => {
    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }

    if (!slug.trim()) {
      toast.error("Slug is required");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("slug", slug);
    formData.append("published", String(published));

    // Add main image if available
    if (mainImageFile) {
      formData.append("mainImage", mainImageFile);
    }

    // Format blocks and collect images with real filenames
  const cleanedBlocks = blocks.map((block) => {
    if (block.type === "image" && block.file) {
      formData.append("images", block.file);
      return {
        type: "image",
        content: "placeholder", // <-- send placeholder so backend knows to replace
      };
    }
    return {
      type: "text",
      content: block.content,
    };
  });


    formData.append("blocks", JSON.stringify(cleanedBlocks));

    try {
      const res = await fetch("http://localhost:5000/api/articles", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to save article");

      toast.success("Article saved!");
      setTitle("");
      setSlug("");
      setBlocks([{ id: crypto.randomUUID(), type: "text", content: "" }]);
      setMainImageFile(null);
      setMainImagePreview(null);
      setPublished(false);
    } catch (err) {
      console.error("Save error:", err);
      toast.error("Something went wrong while saving.");
    }
  };


    return (
      <div className="min-h-screen px-4 py-10 sm:px-6 lg:px-20 text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Create Article</h1>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter article title"
            className="w-full bg-transparent border border-[#334155] rounded-lg p-4 mb-6 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-600"
          />

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="text-sm">/articles/</div>
              <input
                type="text"
                value={slug}
                readOnly
                placeholder="Slug"
                className="border px-4 py-2 rounded-md text-sm w-full sm:w-1/2 bg-transparent text-white border-gray-600"
              />
            </div>
          {/* Main Image Upload */}
          <div className="mb-6">
            <label className="block mb-2 font-medium">Main Article Image</label>
            <input
              type="file"
              accept="image/*"
              ref={mainImageInputRef}
              className="block text-sm text-gray-400 file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-cyan-600 file:text-white
                hover:file:bg-cyan-500"
              onChange={handleMainImageChange}
            />
            {mainImagePreview && (
              <img
                src={mainImagePreview}
                alt="Main article preview"
                className="mt-4 rounded-lg max-h-64 object-cover"
              />
            )}
          </div>


            <div className="flex justify-between items-center">
                  <span className="text-sm">Publish this product?</span>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={published}
                        onChange={() => setPublished(!published)}
                        sx={{
                          color: "#fff",
                          "&.Mui-checked": { color: "#10b981" },
                          "& .MuiSwitch-track": {
                            backgroundColor: published ? "#10b981" : "#4b5563",
                          },
                        }}
                      />
                    }
                    label=""
                  />
                </div>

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

                <div className="absolute -left-10 top-4 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center">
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

          <div className="mt-6 flex gap-4 flex-wrap">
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
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 transition rounded-lg"
            >
              <FloppyDisk size={18} />
              Save
            </button>
          </div>
        </div>
      </div>
    );
  };

  export default ArticleEditor;
