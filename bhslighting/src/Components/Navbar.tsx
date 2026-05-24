'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, UserCircle, Menu, X, Trash2 } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../app/store/hooks';
import { removeFromCart } from '../app/store/cartSlice';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cart = useAppSelector((state) => state.cart.items);
  const dispatch = useAppDispatch();

 const cartCount = (Array.isArray(cart) ? cart : []).reduce(
  (total, item) => total + (item.quantity ?? 0),
  0
);

const cartTotal = (Array.isArray(cart) ? cart : []).reduce(
  (total, item) => total + (item.quantity ?? 0) * (item.price ?? 0),
  0
);

  const navLinks = [
    { label: 'Accueil', href: '/' },
    { label: 'Catégories', href: '/categories' },
    { label: 'Produits', href: '/produits' },
    { label: 'Articles', href: '/articles' },
    { label: 'Article', href: '/article' },
    
    { label: 'Produit', href: '/product' },
        { label: 'Contact', href: '/contact' },

  ];

  const formatVariants = (variants?: { [key: string]: string }) => {
    if (!variants) return null;
    return Object.entries(variants)
      .map(([key, value]) => `${key}: ${value}`)
      .join(', ');
  };

  return (
    <nav className="fixed top-0 z-50 w-full bg-white/70 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center backdrop-blur justify-between px-4 py-3 lg:py-4">
        <Link href="/" className="flex items-center">
          <div className="relative w-14 h-14">
            <Image
              src="https://led-fornt.netlify.app/logo.f512e4d3.png"
              alt="Logo"
              fill
              className="object-contain"
            />
          </div>
        </Link>

        <div className="hidden lg:flex z-[1] items-center gap-6">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-gray-700 font-medium hover:text-accent transition"
            >
              {label}
            </Link>
          ))}
          <div className="flex items-center gap-4 ml-6">
            <Link href="#" className="text-gray-700 hover:text-accent">
              <UserCircle size={22} />
            </Link>
            <button
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="relative text-gray-700 hover:text-accent"
            >
              <ShoppingCart size={22} />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        <button
          className="lg:hidden text-gray-700 hover:text-accent"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden px-4 pb-4 pt-2 space-y-3 bg-white shadow-md"
          >
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="block py-2 text-gray-700 font-medium border-b hover:text-accent"
              >
                {label}
              </Link>
            ))}
            <div className="flex justify-between items-center pt-2">
              <Link href="#" className="text-gray-700 hover:text-accent">
                <UserCircle size={22} /> Mon compte
              </Link>
              <button
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="relative text-gray-700 hover:text-accent"
              >
                <ShoppingCart size={22} />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4 }}
            className="fixed top-0 right-0 z-[99] h-full w-full sm:max-w-md bg-white shadow-xl flex flex-col"
          >
            <div className="flex justify-between items-center p-4 border-gray-200 border-b">
              <h3 className="text-xl font-bold py-4">Votre Panier</h3>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-gray-500 hover:text-red-500"
              >
                <X size={24} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-col  justify-center items-center flex-grow p-8">
                <ShoppingCart className="text-5xl text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">Votre panier est vide</p>
                <Link
                  href="/produits"
                  className="mt-6 inline-block bg-accent text-white font-semibold py-2 px-6 rounded-full hover:bg-accent-dark"
                >
                  Parcourir les produits
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-grow px-4 py-4  space-y-4 overflow-auto">
                  {cart.map((item, index) => (
                    <div
                      key={index}
                      className="flex gap-4  p-2 items-center px-4 pb-4"
                    >
                      <div className="relative  w-20 h-20 rounded-lg overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-md font-semibold line-clamp-2">
                          {item.name}
                        </h4>
                        {item.variants && (
                          <p className="text-xs text-gray-500 italic">
                            {formatVariants(item.variants)}
                          </p>
                        )}
                        <p className="text-sm text-gray-500">
                          Quantité: {item.quantity}
                        </p>
                        <p className="text-sm text-gray-500">
                          Prix: €{item.price.toFixed(2)}
                        </p>
                        <p className="font-semibold mt-1">
                          Total: €{(item.quantity * item.price).toFixed(2)}
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          dispatch(
                            removeFromCart({
                              id: item._id,
                              variants: item.variants,
                            })
                          )
                        }
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t px-8 border-gray-200 bg-gray-50">
                  <div className="flex justify-between font-semibold text-lg mb-2">
                    <span>Sous-total</span>
                    <span>{cartTotal.toFixed(2)} TND</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500 mb-4">
                    <span>Continuer mes achats</span>
                    <span>7 TND</span>
                  </div>
                  <Link href="/commande">
                    <button className="w-full bg-[#db5f32] text-white py-3 cursor-pointer rounded-lg font-semibold hover:bg-accent-dark transition">
                      Passer la commande
                    </button>
                  </Link>
                  <button  onClick={()=>{setIsCartOpen(false)}} className='w-full border-[#db5f32] border-1 text-[#db5f32] mt-2 text-center  py-3 rounded-lg font-semibold  cursor-pointer hover:bg-accent-dark transition'>Continuer mes achats</button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
