"use client"
import { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import GppGoodIcon from '@mui/icons-material/GppGood';
import ElectricBoltIcon from '@mui/icons-material/ElectricBolt';
import ReplayIcon from '@mui/icons-material/Replay';
import Footer from '../../Components/Footer';
export default function ProductPage() {
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('description');
  const [mainImage, setMainImage] = useState('https://images.unsplash.com/photo-1600210492493-0946911123ea?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80');
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("#f44336"); // default to red
  const [selectedLength, setSelectedLength] = useState("1m");

  const thumbnails = [
    'https://images.unsplash.com/photo-1600210492493-0946911123ea?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
  ];

  const products = [
    {
      label: 'BESTSELLER',
      category: 'LED INTÉRIEURE',
      title: 'Ruban LED 24V RGB',
      description:
        'Ruban flexible haute luminosité, 16 millions de couleurs, télécommande incluse.',
      price: 49.99,
      image:
        'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1350&q=80',
      rating: 4.5,
    },
    {
      label: 'NOUVEAU',
      category: 'LED COMMERCIALE',
      title: 'Plafonnier LED 60x60',
      description:
        'Éclairage uniforme pour faux plafonds, 4000 lumens, 36W.',
      price: 89.99,
      image:
        'https://images.unsplash.com/photo-1581094794320-c811e0b50a84?auto=format&fit=crop&w=1350&q=80',
      rating: 4,
    },
    {
      category: 'LED EXTÉRIEURE',
      title: 'Projecteur LED 100W',
      description:
        'Puissant projecteur étanche IP65 pour espaces extérieurs, 9000 lumens.',
      price: 129.99,
      image:
        'https://images.unsplash.com/photo-1581094794321-35d1f8726c9a?auto=format&fit=crop&w=1350&q=80',
      rating: 5,
    },
    {
      label: '-20%',
      category: 'LED DESIGN',
      title: 'Suspension LED Orbit',
      description:
        'Suspension contemporaine avec éclairage direct/indirect, 3 coloris.',
      price: 179.99,
      oldPrice: 224.99,
      image:
        'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1350&q=80',
      rating: 3.5,
    },
    {
      category: 'AMPOULE LED',
      title: 'Ampoule LED E27 15W',
      description:
        'Équivalent 100W, 1521 lumens, température variable 2700K-6500K.',
      price: 24.99,
      image:
        'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=1350&q=80',
      rating: 4,
    },
  ]

  const handleAddToCart = () => {
    const existing = cart.find(item => item.id === 1);
    if (existing) {
      existing.quantity += quantity;
      setCart([...cart]);
    } else {
      setCart([...cart, { id: 1, name: "Ruban LED RGB", price: 39.99, quantity }]);
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Head>
        <title>Ruban LED 24V RGB | 3+5 Lighting</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>

      <div className="font-sans antialiased bg-[#f8f5f0] pt-25">


        <main className="container  mx-auto px-4 py-8">
          <div className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-[#ea6232]">Accueil</Link> / <Link href="/products" className="hover:text-[#ea6232]">Produits</Link> / Ruban LED RGB
          </div>

          <div className="grid bg-[#f7f4ef] p-2 md:p-8 rounded-2xl grid-cols-1 md:grid-cols-2 gap-12 font-sans">
            {/* Left: Images */}
            <div>
              <div className="w-full h-[500px] md:h-[600px] bg-white rounded-xl overflow-hidden mb-4 shadow">
                <img src={mainImage} alt="Main" className="object-cover w-full h-full" />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {thumbnails.map((src, idx) => (
                  <div
                    key={idx}
                    className={`cursor-pointer rounded-xl border-2 ${mainImage === src ? "border-orange-500" : "border-gray-200"
                      } hover:border-orange-500 transition`}
                    onClick={() => setMainImage(src)}
                  >
                    <img
                      src={src}
                      alt={`thumb-${idx}`}
                      className="w-full h-20 object-cover rounded-xl"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Product Info */}
            <div className='flex  flex-col gap-y-6'>
              <p className="text-xs text-[#d34141] font-bold mb-1">LED INTÉRIEURE</p>
              <h1 className="text-3xl font-extrabold text-gray-800 mb-2">Ruban LED 24V RGB</h1>
              <p className="text-2xl font-bold text-[#2e6138] mb-2">49.99 TND</p>
              <p className="text-sm text-gray-700 mb-4">Ruban LED flexible haute luminosité avec 16 millions de couleurs disponibles. Idéal pour créer des ambiances uniques dans votre intérieur. Télécommande incluse pour un contrôle facile.</p>

              {/* Colors */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Couleur :</label>
                <div className="flex space-x-3">
                  {["#f44336", "#2196f3", "#4caf50", "#9c27b0", "#ffffff"].map((color, i) => (
                    <button
                      key={i}
                      className={`w-6 h-6 rounded-full  ${selectedColor === color ? "ring-2 ring-[#000]" : ""
                        }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setSelectedColor(color)}
                    />
                  ))}
                </div>
              </div>

              {/* Length */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Longueur :</label>
                <div className="flex flex-wrap gap-2">
                  {["1m", "2m", "5m", "10m"].map((length, i) => (
                    <button
                      key={i}
                      className={`px-3 py-1 rounded border ${selectedLength === length
                        ? "bg-[#2e6138] text-white border-[#2e6138]"
                        : "border-gray-300 hover:border-[#2e6138]"
                        }`}
                      onClick={() => setSelectedLength(length)}
                    >
                      {length}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center space-x-3 mb-4">
                <label className="text-sm font-medium text-gray-700">Quantité</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="w-16 border border-gray-300 rounded px-3 py-1 focus:outline-none"
                />
              </div>

              {/* Add to cart */}
              <button
                onClick={handleAddToCart}
                className="bg-[#2e6138] text-white font-semibold px-6 py-2 rounded hover:bg-[#244f2e] transition"
              >
                Ajouter au panier
              </button>

              {/* Extra info */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 text-gray-700 text-sm">
                <div className="flex items-start gap-3">
                  <LocalShippingIcon sx={{ color: '#f97316', fontSize: 40 }} />
                  <span className="font-medium leading-snug">
                    Livraison gratuite <br />
                    <span className="text-xs text-gray-500">à partir de 50 TND</span>
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <GppGoodIcon sx={{ color: '#f97316', fontSize: 40 }} />
                  <span className="font-medium leading-snug">
                    Garantie 5 ans <br />
                    <span className="text-xs text-gray-500">sur tous les produits</span>
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <ReplayIcon sx={{ color: '#f97316', fontSize: 40 }} />
                  <span className="font-medium leading-snug">
                    Retours faciles <br />
                    <span className="text-xs text-gray-500">sous 30 jours</span>
                  </span>
                </div>
              </div>

            </div>
          </div>


          <main className="container mx-auto p-4">
            <div className='container mx-auto p-4 bg-white rounded-2xl mt-10'>
              <h1 className='text-center uppercase text-2xl font-bold text-orange-500'>Caractéristiques techniques</h1>
              <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-8'>
                {[1, 2, 3].map((_, index) => (
                  <div key={index} className='flex flex-col gap-y-2 items-center justify-center'>
                    <div className='rounded-full bg-orange-300 w-max p-2'>
                      <ElectricBoltIcon style={{ color: '#fff' }} />
                    </div>
                    <p>Puissance</p>
                    <p>14W/m</p>
                  </div>
                ))}
              </div>
            </div>
          </main>

          <div className="mt-10 bg-white p-4 rounded-2xl">
            <div className="flex border-b border-gray-300 mb-4">
              <button onClick={() => setActiveTab('description')} className={`px-4 py-2 ${activeTab === 'description' ? 'border-b-2 border-[#ea6232] text-[#ea6232]' : 'text-gray-600'}`}>Description</button>
              <button onClick={() => setActiveTab('specs')} className={`px-4 py-2 ${activeTab === 'specs' ? 'border-b-2 border-[#ea6232] text-[#ea6232]' : 'text-gray-600'}`}>Caractéristiques</button>
              <button onClick={() => setActiveTab('reviews')} className={`px-4 py-2 ${activeTab === 'reviews' ? 'border-b-2 border-[#ea6232] text-[#ea6232]' : 'text-gray-600'}`}>Avis</button>
            </div>
            {activeTab === 'description' && <div className="text-gray-700">Transformez votre intérieur avec notre ruban LED RGB
              Notre ruban LED 24V RGB est la solution parfaite pour ajouter une touche d'ambiance à votre espace de vie. Avec 16 millions de couleurs disponibles et une luminosité ajustable, vous pouvez créer l'atmosphère parfaite pour chaque occasion.

              Facile à installer grâce à son adhésif 3M au dos, ce ruban LED peut être coupé tous les 5cm pour s'adapter parfaitement à vos besoins. La télécommande incluse vous permet de contrôler la couleur, la luminosité et même des effets dynamiques comme le clignotement ou le fondu.

              Ruban flexible haute luminosité
              16 millions de couleurs RGB
              Télécommande IR incluse
              Alimentation 24V incluse
              Protection IP65 (résistant aux éclaboussures)
              Garantie 5 ansx.</div>}
            {activeTab === 'specs' && <ul className="list-disc pl-6 text-gray-700 space-y-1"><li>Tension : 24V</li><li>Longueur : 5 mètres</li><li>Couleurs : RGB</li><li>Télécommande incluse</li><li>Étanche : Oui (IP65)</li></ul>}
            {activeTab === 'reviews' && <div className="text-gray-700">Aucun avis pour le moment. Soyez le premier à donner votre avis !</div>}
          </div>
        </main>
        <div className='container mx-auto p-4'>
          <h1 className="uppercase text-orange-500 text-2xl font-bold">Produits similaires</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <div key={i} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition relative">
                {/* Product Image */}
                <div className="relative">
                  <div
                    className="h-60 bg-cover bg-center"
                    style={{ backgroundImage: `url(${product.image})` }}
                  />

                  {/* Action Buttons */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                    <button className="bg-white p-2 rounded-full shadow-md hover:bg-primary hover:text-white transition">
                      <i className="fas fa-heart"></i>
                    </button>
                    <button className="bg-white p-2 rounded-full shadow-md hover:bg-primary hover:text-white transition">
                      <i className="fas fa-eye"></i>
                    </button>
                    <button className="bg-white p-2 rounded-full shadow-md hover:bg-primary hover:text-white transition">
                      <i className="fas fa-shopping-cart"></i>
                    </button>
                  </div>

                  {/* Labels */}
                  {product.label && (
                    <span className="absolute top-4 left-4 bg-accent text-white text-xs font-bold px-2 py-1 rounded">
                      {product.label}
                    </span>
                  )}
                  {product.label === '-20%' && (
                    <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                      {product.label}
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-sm text-accent font-semibold">{product.category}</span>
                    <div className="flex text-yellow-400">
                      {Array.from({ length: 5 }, (_, j) => {
                        const isHalf = product.rating && product.rating > j && product.rating < j + 1;
                        const isFull = product.rating && product.rating >= j + 1;
                        return (
                          <i
                            key={j}
                            className={`fas ${isFull ? 'fa-star' : isHalf ? 'fa-star-half-alt' : 'far fa-star'
                              }`}
                          ></i>
                        );
                      })}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-primary my-2">{product.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{product.description}</p>

                  {/* Price and Button */}
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-lg font-bold text-primary">€{product.price.toFixed(2)}</span>
                      {product.oldPrice && (
                        <span className="text-sm text-gray-400 line-through ml-2">
                          €{product.oldPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <button className="bg-primary hover:bg-green-800 text-white text-sm py-2 px-4 rounded transition">
                      Ajouter au panier
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        <Footer />
      </div>
    </>
  );
}
