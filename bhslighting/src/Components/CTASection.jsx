'use client';
import { ShoppingCart, Phone } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="relative bg-[#2e6138] text-white overflow-hidden py-24">
      <div className="absolute inset-0 opacity-10 bg-[url('/grid.svg')] bg-cover bg-center pointer-events-none" />
      <div className="relative z-10 container mx-auto px-4 max-w-6xl text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight mb-6">
          Illuminez votre monde avec élégance
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/80 mb-10">
          Explorez notre collection premium de solutions LED et donnez vie à vos espaces avec style et efficacité.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="/produits"
            className="inline-flex items-center justify-center bg-white text-primary font-semibold px-8 py-4 rounded-full shadow-xl transition duration-300 ease-in-out hover:scale-105 hover:bg-gray-100"
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            Acheter maintenant
          </a>
          <a
            href="contact"
            className="inline-flex items-center justify-center border border-white text-white px-8 py-4 rounded-full transition duration-300 ease-in-out hover:scale-105 hover:bg-white/10"
          >
            <Phone className="w-5 h-5 mr-2" />
            Nous contacter
          </a>
        </div>
      </div>
    </section>
  );
}
