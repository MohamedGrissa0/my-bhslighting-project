"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, StarHalf } from "lucide-react";
import { parse } from "date-fns";
import { fr } from "date-fns/locale";

const testimonials = [
  {
    name: "Sophie Martin",
    location: "Paris, France",
    date: "12 juin 2025",
    img: "https://randomuser.me/api/portraits/women/43.jpg",
    rating: 5,
    quote:
      "J'ai équipé toute ma maison avec les produits 3+5 Lighting et je suis bluffé par la qualité d'éclairage et les économies réalisées sur ma facture.",
  },
  {
    name: "Thomas Leroy",
    location: "Lyon, France",
    date: "5 juin 2025",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 4.5,
    quote:
      "En tant qu'architecte d'intérieur, je recommande systématiquement 3+5 Lighting à mes clients pour leurs projets haut de gamme. La qualité est au rendez-vous.",
  },
  {
    name: "Élodie Petit",
    location: "Marseille, France",
    date: "28 mai 2025",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
    rating: 5,
    quote:
      "Le service client est exceptionnel et les produits sont d'une fiabilité rare. J'ai équipé mon restaurant et mes clients adorent l'ambiance créée.",
  },
];

const TestimonialCard = ({
  testimonial,
  index,
}: {
  testimonial: typeof testimonials[0];
  index: number;
}) => {
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;

    return (
      <div
        className="flex items-center text-yellow-400"
        aria-label={`${rating} étoiles`}
        role="img"
      >
        {[...Array(fullStars)].map((_, i) => (
          <Star key={i} className="w-5 h-5" />
        ))}
        {halfStar && <StarHalf className="w-5 h-5" />}
      </div>
    );
  };

  // Parse French date string to ISO
  const parsedDate = parse(testimonial.date, "d MMMM yyyy", new Date(), {
    locale: fr,
  });
  const isoDate = !isNaN(parsedDate.getTime())
    ? parsedDate.toISOString()
    : undefined;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.3 }}
      tabIndex={0}
      aria-label={`Avis de ${testimonial.name}`}
      className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-shadow focus:outline-none focus:ring-4 focus:ring-primary/40"
    >
      <div className="flex justify-between items-center mb-4">
        {renderStars(testimonial.rating)}
        <time
          className="text-sm text-gray-400"
          dateTime={isoDate}
          aria-label={`Date de l'avis : ${testimonial.date}`}
        >
          {testimonial.date}
        </time>
      </div>
      <blockquote className="text-gray-800 italic leading-relaxed mb-8">
        “{testimonial.quote}”
      </blockquote>
      <footer className="flex items-center gap-4">
        <img
          src={testimonial.img}
          alt={`Photo de ${testimonial.name}`}
          className="w-14 h-14 rounded-full object-cover ring-2 ring-primary"
          loading="lazy"
        />
        <div>
          <p className="text-primary font-semibold text-lg">{testimonial.name}</p>
          <p className="text-sm text-gray-500">{testimonial.location}</p>
        </div>
      </footer>
    </motion.article>
  );
};

const Testimonials = () => {
  return (
    <section className="bg-gradient-to-b from-white to-primary/10 py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight mb-4">
          Ce que disent nos clients
        </h2>
        <p className="text-lg font-bold text-gray-600 max-w-3xl mx-auto">
          Découvrez les retours de nos clients satisfaits
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {testimonials.map((testimonial, i) => (
          <TestimonialCard key={i} testimonial={testimonial} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
