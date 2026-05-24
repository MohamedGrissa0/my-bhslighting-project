"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const FILTERS = [
  { label: "Tous les articles", value: "all" },
  { label: "Guides pratiques", value: "guide" },
  { label: "Tendances", value: "tendance" },
  { label: "Inspirations", value: "inspiration" },
  { label: "Techniques", value: "technique" },
];

const COLORS = {
  primary: "#256d6d",
  accent: "#ea6232",
  grayLight: "#f8f5f0",
  grayText: "#64748b",
  white: "#fff",
};

export default function InspirationsPage() {
  const [filter, setFilter] = useState("all");
  const [showAll, setShowAll] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/articles")
      .then((res) => res.json())
      .then(setArticles)
      .catch((e) => console.error("Erreur fetching articles:", e))
      .finally(() => setLoading(false));
  }, []);

  const filtered = articles.filter((a) => filter === "all" || a.category === filter);
  const visible = showAll ? filtered : filtered.filter((a) => !a.hidden);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert(`Merci pour votre abonnement : ${newsletterEmail}`);
    setNewsletterEmail("");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#fff9f2] mt-16 pt-16">
      <header className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">
          Inspirations & Guides LED
        </h1>
        <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
          Découvrez nos conseils, tendances et guides pratiques pour vos projets d’éclairage
        </p>
        <div className="mx-auto mt-6 h-1 w-24 bg-orange-500 rounded-full" />
      </header>

      <nav className="flex flex-wrap justify-center gap-4 mb-12">
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => {
              setFilter(value);
              setShowAll(false);
            }}
            className={`rounded-full px-6 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent ${
              filter === value
                ? "bg-primary text-white shadow-lg"
                : "bg-white border border-gray-300 text-primary hover:bg-primary hover:text-white"
            }`}
            aria-pressed={filter === value}
          >
            {label}
          </button>
        ))}
      </nav>

      <div className="max-w-xl mx-auto relative mb-16">
        <input
          type="search"
          placeholder="Rechercher un article..."
          className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-12 pr-4 text-gray-700 placeholder-gray-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
      </div>

      <section className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
        <AnimatePresence>
          {visible.map((a, i) => (
            <motion.article
              key={a._id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="flex flex-col rounded-xl bg-white shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all"
            >
              <Link
                href={`/articles/${a.slug}`}
                className="group relative h-48 overflow-hidden rounded-t-xl"
              >
                <Image
                  src={`http://localhost:5000/uploads/${a.mainImage}`}
                  alt={a.alt || a.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority={i < 3}
                />
                <span className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold ${a.tagBg} ${a.tagColor}`}>
                  {a.tagText}
                </span>
              </Link>
              <div className="flex flex-col flex-grow p-6">
                <div className="mb-2 text-sm text-gray-500 flex items-center space-x-2">
                  <time>{a.date}</time>
                  <span>•</span>
                  <span>{a.time}</span>
                </div>
                <h3 className="mb-3 text-xl font-semibold text-primary line-clamp-2">{a.title}</h3>
                <p className="mb-6 text-gray-600 line-clamp-3 flex-grow">{a.description}</p>
                <Link
                  href={`/articles/${a.slug}`}
                  className="mt-auto inline-flex items-center gap-2 text-accent font-semibold hover:underline"
                >
                  Lire l’article <ArrowRight size={18} />
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </section>

      {filtered.some((a) => a.hidden) && (
        <div className="text-center mb-16">
          <button
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-white transition"
          >
            {showAll ? "Afficher moins" : "Afficher plus d’articles"}
            {showAll ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      )}

      <div className="w-full bg-white py-12">
        <section className="max-w-2xl mx-auto rounded-xl p-10 text-center">
          <h2 className="text-3xl font-extrabold text-primary mb-4">
            Abonnez-vous à notre newsletter
          </h2>
          <p className="text-gray-500 mb-6">
            Recevez nos derniers articles, guides et offres spéciales directement dans votre boîte mail.
          </p>
          <form
            onSubmit={handleNewsletterSubmit}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <input
              type="email"
              placeholder="Votre email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="flex-grow px-5 py-3 rounded-lg border border-gray-300 placeholder-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-accent text-white font-bold hover:bg-orange-600 transition"
            >
              S’abonner
            </button>
          </form>
          <p className="mt-4 text-xs text-gray-400">
            Nous ne partagerons jamais votre email. Désabonnez-vous à tout moment.
          </p>
        </section>
      </div>
    </main>
  );
}
