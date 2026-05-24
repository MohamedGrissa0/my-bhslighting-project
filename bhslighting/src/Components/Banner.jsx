import React from 'react'
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import GppGoodIcon from '@mui/icons-material/GppGood';
const Banner = () => {
  return (
    <div className=''>
      <section id="home" className="relative  p-12 overflow-hidden">
        <div className="absolute inset-0 hero-gradient z-10"></div>
        <div className="absolute inset-0 bg-gray-900/30 z-10"></div>
        <div
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')] bg-cover bg-center"
        ></div>
        <div className='flex flex-col'>
          <div className="container mx-auto px-4  py-50 md:py-40 relative z-20">
          <div className="max-w-2xl text-center mx-auto">
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight"
            >
              <span className="text-accent">Éclairage LED</span> Professionnel
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Solutions lumineuses haut de gamme pour particuliers et professionnels.
              <span className="block mt-2 font-medium">Garantie 5 ans sur tous nos produits.</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#products"
                className="bg-accent hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
              >
                <i className="fas fa-lightbulb mr-2"></i> Découvrir nos produits
              </a>
              <a
                href="#categories"
                className="bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 flex items-center justify-center border border-white/30"
              >
                <i className="fas fa-play-circle mr-2"></i> Voir la vidéo
              </a>
            </div>
          </div>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 bg-black/80 text-white py-3 z-20"
        >
          <div className="container mx-auto  py-3  ">
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-4">
              <div className="flex items-center">
               
                <div className='flex gap-x-5 items-center'>
                  <LocalShippingIcon sx={{ color: '#f97316' , fontSize:'40px'}} />
                  <span className='text-lg'>Livraison offerte dès 50€</span>
                </div>
              </div>
              <div className="flex items-center">
                <div className="bg-accent/20 p-2 rounded-full mr-3">
                  <i className="fas fa-shield-alt text-accent text-xl"></i>
                </div>
                <div className='flex gap-x-5 items-center'>
                  <GppGoodIcon sx={{ color: '#f97316' , fontSize:'40px'}} />
                  <span>Garantie 5 ans
</span>
                </div>              </div>
              <div className="flex items-center">
                <div className="bg-accent/20 p-2 rounded-full mr-3">
                  <i className="fas fa-headset text-accent text-xl"></i>
                </div>
                <div className='flex gap-x-5 items-center'>
                  <SupportAgentIcon sx={{ color: '#f97316' , fontSize:'40px'}} />
                  <span>Support technique 7j/7
</span>
                </div>              </div>
            </div>
          </div>
        </div>

        </div>
      </section>
    </div>
  )
}

export default Banner
