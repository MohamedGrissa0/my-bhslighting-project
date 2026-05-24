"use client";

import React from "react";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaPinterest, FaPaperPlane } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Branding */}
          <div>
            <div className="flex items-center mb-4">
              <span className="text-2xl font-bold text-white mr-1">3+5</span>
              <span className="text-2xl font-bold text-accent">lighting</span>
            </div>
            <p className="text-gray-300 mb-4">
              Spécialistes en éclairage LED haut de gamme depuis 2010.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-300 hover:text-white transition">
                <FaFacebookF />
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white transition">
                <FaInstagram />
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white transition">
                <FaPinterest />
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-accent">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-gray-300 hover:text-white transition">
                  Catégories
                </Link>
              </li>
              <li>
                <Link href="/produits" className="text-gray-300 hover:text-white transition">
                  Produits
                </Link>
              </li>
              <li>
                <Link href="/articles" className="text-gray-300 hover:text-white transition">
                  Inspirations
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-accent">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition">
                  Centre d&apos;aide
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition">
                  Livraison & Retours
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition">
                  Garantie
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-accent">Newsletter</h4>
            <p className="text-gray-300 mb-4">
              Abonnez-vous pour recevoir nos offres spéciales et conseils.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Votre email"
                className="px-3 py-2 w-full rounded-l focus:outline-none text-gray-800"
              />
              <button
                type="submit"
                className="bg-accent hover:bg-orange-600 px-3 py-2 rounded-r text-white transition"
              >
                <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2025 3+5 Lighting. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
