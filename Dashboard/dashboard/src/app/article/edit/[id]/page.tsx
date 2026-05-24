"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import toast from "react-hot-toast";

type BlockType = "text" | "image";

interface Block {
  id: string;
  _id?: string; // existing DB id for blocks (optional)
  type: BlockType;
  content: string; // text or image filename or preview URL
  file?: File; // for new image uploads
  isNew?: boolean; // mark new blocks (no _id)
}

interface Article {
  _id: string;
  title: string;
  mainImage: string | null; // filename or URL
  blocks: Block[];
  published?: boolean;
  slug:string,
}

const EditArticle = () => {
  const router = useRouter();
  const params = useParams();
  const articleId = params.id;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
    const [slug, setSlug] = useState("");

  const [published, setPublished] = useState(false);

  // Main image state
  const [mainImageOldUrl, setMainImageOldUrl] = useState<string | null>(null); // existing image filename
  const [mainImageFile, setMainImageFile] = useState<File | null>(null); // new uploaded file
  const [deleteMainImage, setDeleteMainImage] = useState(false); // flag to delete existing main image

  // Blocks: array of text or image blocks
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [deletedBlockIds, setDeletedBlockIds] = useState<string[]>([]); // track existing blocks user deletes

  // For inserting images after a block
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const replaceFileInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});
  const insertAfterIdRef = useRef<string | null>(null);

  // Backend URL base for images
  const imageBaseUrl = "http://localhost:5000/uploads/";

  // Fetch article on mount
  useEffect(() => {
    async function fetchArticle() {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:5000/api/articles/${articleId}`);
        if (!res.ok) throw new Error("Failed to fetch article");
        const data: Article = await res.json();
console.log(data)
        setTitle(data.title);
        setSlug(data.slug)
        setPublished(!!data.published);
        setMainImageOldUrl(data.mainImage || null);
        setMainImageFile(null);
        setDeleteMainImage(false);

        // Map blocks: keep _id for existing blocks, assign random id for React keys
        setBlocks(
          data.blocks.map((block) => ({
            ...block,
            id: crypto.randomUUID(),
            isNew: false,
          }))
        );

        setDeletedBlockIds([]);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load article");
      } finally {
        setLoading(false);
      }
    }
    fetchArticle();
  }, [articleId]);

  // Main image change
  const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMainImageFile(file);
      setMainImageOldUrl(null);
      setDeleteMainImage(false);
    }
  };

  // Delete existing main image button
  const handleDeleteMainImage = () => {
    setMainImageFile(null);
    setMainImageOldUrl(null);
    setDeleteMainImage(true);
  };


      // Slug auto-generate
      useEffect(() => {
        if (!title) {
          setSlug("");
          return;
        }
        const generatedSlug = title
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-");
        setSlug(generatedSlug);
      }, [title]);

  // Add new block (text or image)
  const addBlock = (type: BlockType, afterId?: string, file?: File) => {
    const newBlock: Block = {
      id: crypto.randomUUID(),
      type,
      content: "",
      isNew: true,
      ...(file && { file }),
    };
    if (type === "image" && file) {
      newBlock.content = URL.createObjectURL(file);
    }

    setBlocks((prev) => {
      if (!afterId) return [...prev, newBlock];
      const idx = prev.findIndex((b) => b.id === afterId);
      if (idx === -1) return [...prev, newBlock];
      const copy = [...prev];
      copy.splice(idx + 1, 0, newBlock);
      return copy;
    });
  };

  // Delete block by id
  const deleteBlock = (id: string) => {
    setBlocks((prev) => {
      const blockToDelete = prev.find((b) => b.id === id);
      if (!blockToDelete) return prev;

      // If existing block (_id present), add to deletedBlockIds for backend to remove
      if (blockToDelete._id) {
        setDeletedBlockIds((ids) => [...ids, blockToDelete._id!]);
      }

      return prev.filter((b) => b.id !== id);
    });
  };

  // Replace existing block image (trigger hidden file input)
  const triggerReplaceBlockImage = (blockId: string) => {
    if (replaceFileInputRefs.current[blockId]) {
      replaceFileInputRefs.current[blockId]!.click();
    }
  };

  // Handle replacing an existing block image
  const handleReplaceBlockImage = (
    e: React.ChangeEvent<HTMLInputElement>,
    blockId: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setBlocks((prev) =>
      prev.map((block) => {
        if (block.id === blockId) {
          return {
            ...block,
            file,
            content: URL.createObjectURL(file),
            isNew: true, // Mark as new to send file on update
            _id: undefined, // clear old DB id so backend treats as new
          };
        }
        return block;
      })
    );
  };

  // Handle text change in text block
  const handleTextChange = (id: string, value: string) => {
    setBlocks((prev) =>
      prev.map((block) => (block.id === id ? { ...block, content: value } : block))
    );
  };

  // Handle inserting new image block after a given block
  const handleAddImageAfter = (blockId: string) => {
    insertAfterIdRef.current = blockId;
    fileInputRef.current?.click();
  };

  // Add new image block on file input change (for insert after)
  const handleInsertImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      addBlock("image", insertAfterIdRef.current || undefined, file);
      insertAfterIdRef.current = null;
    }
  };

  // Save updates to backend
  const handleSave = async () => {
    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }
    setSaving(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("published", String(published));
      formData.append("deletedBlockIds", JSON.stringify(deletedBlockIds));
      formData.append("deleteMainImage", String(deleteMainImage));
        formData.append("slug", slug);
   if (mainImageFile) {
      formData.append('mainImage', mainImageFile); // send main image file
    }
     

      // Prepare blocks data:
      // For new images with file, send files and use placeholder content
      const blocksToSend = blocks.map((block) => {
        if (block.type === "image" && block.file) {
          formData.append("images", block.file);
          return { type: "image", content: "placeholder" };
        }
        return { type: block.type, content: block.content };
      });

      formData.append("blocks", JSON.stringify(blocksToSend));

      const res = await fetch(`http://localhost:5000/api/articles/${articleId}`, {
        method: "PUT",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to update article");
      }

      console.log(formData)
      toast.success("Article updated!");
      router.push("/article");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error updating article");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-white text-center p-10">Loading article...</div>;
  }

  return (
    <div className="min-h-screen px-4 py-10 max-w-4xl mx-auto text-white">
      <h1 className="text-3xl font-bold mb-6">Edit Article</h1>

      {/* Title */}
      <input
        type="text"
        className="w-full p-4 rounded-md bg-transparent border border-gray-600 mb-6 text-white placeholder:text-gray-400"
        placeholder="Article title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

             <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="text-sm select-none">/products/</div>
            <input
              type="text"
              value={slug}
              readOnly
              placeholder="Slug (auto-generated)"
              className="border px-4 py-2 rounded-md text-sm w-full sm:w-1/2 bg-gray-700 text-gray-400 cursor-not-allowed"
            />
          </div>

      {/* Published toggle */}
      <label className="inline-flex items-center mb-6 gap-2">
        <input
          type="checkbox"
          checked={published}
          onChange={() => setPublished((p) => !p)}
          className="form-checkbox h-5 w-5 text-cyan-600"
        />
        <span>Published</span>
      </label>

      {/* Main Image Section */}
      <div className="mb-6">
        <label className="block mb-2">Main Article Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleMainImageChange}
          className="block text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan-600 file:text-white hover:file:bg-cyan-500"
        />

        {/* Show preview or existing main image */}
        {(mainImageFile || mainImageOldUrl) && (
          <div className="relative mt-4 max-w-md">
            <img
              src={
                mainImageFile
                  ? URL.createObjectURL(mainImageFile)
                  : mainImageOldUrl
                  ? `${imageBaseUrl}${mainImageOldUrl}`
                  : ""
              }
              alt="Main preview"
              className="max-h-64 rounded-md object-cover w-full"
            />
            <button
              onClick={handleDeleteMainImage}
              className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
              title="Delete main image"
              type="button"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* Blocks */}
      <div>
        {blocks.map((block) => (
          <div key={block.id} className="mb-6 relative group border border-gray-700 rounded-md p-4">
            {block.type === "text" ? (
              <textarea
                rows={4}
                className="w-full p-2 rounded-md bg-transparent border border-gray-600 text-white placeholder:text-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-600"
                placeholder="Write something..."
                value={block.content}
                onChange={(e) => handleTextChange(block.id, e.target.value)}
              />
            ) : (
              <div className="relative">
                <img
                  src={
                    block.file
                      ? block.content // preview URL for new uploaded image
                      : `${imageBaseUrl}${block.content}` // existing image filename prepended with backend URL
                  }
                  alt="Block image"
                  className="w-full max-h-96 rounded-md object-cover"
                />
                <button
                  onClick={() => deleteBlock(block.id)}
                  className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                  title="Delete block"
                  type="button"
                >
                  ✕
                </button>

                {!block.isNew && (
                  <>
                    <button
                      onClick={() => triggerReplaceBlockImage(block.id)}
                      className="absolute top-1 right-10 bg-blue-600 text-white rounded-full p-1 hover:bg-blue-700"
                      title="Replace Image"
                      type="button"
                    >
                      🔄
                    </button>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      ref={(el) => (replaceFileInputRefs.current[block.id] = el)}
                      onChange={(e) => handleReplaceBlockImage(e, block.id)}
                    />
                  </>
                )}
              </div>
            )}

            {/* Controls for text blocks */}
            {block.type === "text" && (
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => addBlock("text", block.id)}
                  className="px-3 py-1 rounded bg-cyan-600 hover:bg-cyan-500"
                  type="button"
                >
                  + Text after
                </button>
                <button
                  onClick={() => handleAddImageAfter(block.id)}
                  className="px-3 py-1 rounded bg-cyan-600 hover:bg-cyan-500"
                  type="button"
                >
                  + Image after
                </button>
                <button
                  onClick={() => deleteBlock(block.id)}
                  className="px-3 py-1 rounded bg-red-600 hover:bg-red-500"
                  type="button"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        className="hidden"
        onChange={handleInsertImageUpload}
      />

      <div className="flex gap-4 flex-wrap mt-6">
        <button
          onClick={() => addBlock("text")}
          className="px-4 py-2 bg-cyan-600 rounded-lg hover:bg-cyan-500 transition"
          type="button"
        >
          + Text
        </button>
        <button
          onClick={() => {
            insertAfterIdRef.current = blocks.length ? blocks[blocks.length - 1].id : null;
            fileInputRef.current?.click();
          }}
          className="px-4 py-2 bg-cyan-600 rounded-lg hover:bg-cyan-500 transition"
          type="button"
        >
          + Image
        </button>
        <button
          disabled={saving}
          onClick={handleSave}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
            saving ? "bg-gray-600 cursor-not-allowed" : "bg-green-600 hover:bg-green-500"
          }`}
          type="button"
        >
          💾 Save
        </button>
      </div>
    </div>
  );
};

export default EditArticle;
