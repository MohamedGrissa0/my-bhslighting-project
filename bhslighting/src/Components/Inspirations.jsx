'use client'

import React, { useEffect, useState } from 'react'
import { Calendar, Clock, ArrowRight, Loader2, FileWarning } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import Link from 'next/link'

export default function Inspirations() {
  const [articles, setArticles] = useState([])
  const [showAll, setShowAll] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/articles')
        const published = res.data.filter(article => article.published)
        setArticles(published)
      } catch (err) {
        console.error('Error fetching articles:', err)
        setError('Impossible de récupérer les articles.')
      } finally {
        setLoading(false)
      }
    }

    fetchArticles()
  }, [])

  const articlesToShow = showAll ? articles : articles.slice(0, 3)

  return (
  <section className="bg-[#fff9f2] py-20 px-6 sm:px-12 lg:px-20">
        <div className="container mx-auto px-4 py-16">      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl"> Inspirations & Guides</h2>
        <p className="text-gray-600 mt-4 font-bold text-lg">Explorez nos contenus pour vous guider dans vos choix.</p>
      </div>

      {loading && ( 
        <div className="flex justify-center items-center h-48">
          <Loader2 className="animate-spin w-8 h-8 text-gray-400" />
        </div>
      )}

      {error && (
        <div className="flex flex-col items-center text-red-500 gap-2">
          <FileWarning size={32} />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {!loading && !error && (
        <AnimatePresence mode="wait">
          <motion.div
            key="article-list"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
              hidden: {},
            }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {articlesToShow.map((article) => {
              const firstTextBlock = article.blocks?.find(b => b.type === 'text')?.content || 'Aucun contenu disponible.'
              const imageUrl = `http://localhost:5000/uploads/${article.mainImage}`

              return (
                <motion.div
                  key={article._id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white rounded-2xl shadow hover:shadow-lg transition-shadow flex flex-col overflow-hidden"
                >
                  <img
                    src={imageUrl}
                    alt={article.title}
                    className="w-full h-52 object-cover"
                  />
                  
                  <div className="p-6 flex flex-col flex-1">
                        <div className="text-sm text-gray-500 flex gap-4 items-center mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar size={16} />{' '}
                        {new Date(article.createdAt).toLocaleDateString('fr-FR')}
                      </span>
                      
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                
                    <p className="text-sm text-gray-600 flex-1 line-clamp-3">
                      {firstTextBlock}
                    </p>
                    <a
                      href={`/articles/${article.slug}`}
                      className="mt-5 inline-flex items-center text-orange-600 hover:underline text-sm font-medium"
                    >
                      Lire la suite <ArrowRight className="ml-1 w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
            <div className="flex justify-center mt-16">
                      <Link
                        href="/articles"
                        className="font-bold text-lg text-white bg-[#2e6138] px-6 py-3 rounded-full hover:bg-[#244d2d] transition"
                      >
                        Voir toutes les articles
                      </Link>
                    </div>
        </AnimatePresence>
      )}

      {!loading && articles.length > 3 && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-5 py-2 text-sm font-medium text-blue-600 border border-blue-600 rounded-full hover:bg-blue-50 transition"
          >
            {showAll ? 'Afficher moins' : 'Afficher plus'}
          </button>
        </div>
      )}
      </div>
    </section>
  )
}
