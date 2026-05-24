"use client";

import Image from "next/image";
import React from "react";

export default function ArticleContent({ article }: { article: any }) {
  return (
    <section className="min-h-screen mt-14  bg-[#f8f5f0] px-4 md:px-8 py-16">
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl  text-left font-extrabold tracking-tight text-[#2e6138] uppercase">
            {article.title}
          </h1>
          <p className="text-gray-600 text-base md:text-lg">{article.description}</p>
          <div className="h-1 w-16 bg-[#ea6232] mx-auto rounded-full" />
        </header>

        {article.mainImage && (
          <div className="relative w-full h-[300px] md:h-[500px] rounded-lg overflow-hidden shadow-lg">
            <Image
              src={`http://localhost:5000/uploads/${article.mainImage}`}
              alt={article.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
        )}

        <article className="bg-white p-6 md:p-10 rounded-lg shadow-md space-y-10">
          {Array.isArray(article.blocks) &&
            article.blocks.map((block: any, index: number) => {
              if (block.type === "text") {
                return (
                  <p
                    key={index}
                    className="text-lg text-gray-700 leading-relaxed whitespace-pre-line"
                  >
                    {block.content}
                  </p>
                );
              }

              if (block.type === "image" && block.content) {
                return (
                  <div
                    key={index}
                    className="w-full h-[250px] md:h-[400px] relative rounded-lg overflow-hidden shadow-md"
                  >
                    <Image
                      src={`http://localhost:5000/uploads/${block.content}`}
                      alt={`Image ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 768px"
                    />
                  </div>
                );
              }

              return null;
            })}
        </article>
      </div>
    </section>
  );
}