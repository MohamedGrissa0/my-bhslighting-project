"use client";

import { motion } from "framer-motion";
import { Bolt, Clock, Leaf } from "lucide-react";

const cards = [
  {
    icon: <Bolt className="w-8 h-8" aria-hidden="true" />,
    title: "Économie d'énergie",
    desc: "Jusqu'à 80% d'économie par rapport aux solutions traditionnelles",
  },
  {
    icon: <Clock className="w-8 h-8" aria-hidden="true" />,
    title: "Longue durée de vie",
    desc: "50 000 heures d'éclairage soit plus de 15 ans d'utilisation",
  },
  {
    icon: <Leaf className="w-8 h-8" aria-hidden="true" />,
    title: "Écologique",
    desc: "Sans mercure et recyclable à 95%",
  },
];

const Avantages = () => {
  return (
    <section
      className="bg-[#fff9f2] py-20"
      aria-labelledby="avantages-title"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2
            id="avantages-title"
            className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight"
          >
            Pourquoi choisir nos produits LED ?
          </h2>
          <p className="mt-4 font-bold text-lg text-gray-700">
            Découvrez les avantages de notre technologie LED haut de gamme
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
          {cards.map(({ icon, title, desc }, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.25 }}
              tabIndex={0}
              className="group bg-white rounded-3xl p-10 shadow-md hover:shadow-xl transition-shadow outline-none focus-within:ring-4 focus-within:ring-primary/50"
              aria-label={title}
            >
              <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 rounded-full bg-primary text-white shadow-lg transition-transform group-hover:scale-110">
                {icon}
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3 text-center">{title}</h3>
              <p className="text-center text-gray-700 leading-relaxed">{desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Avantages;
