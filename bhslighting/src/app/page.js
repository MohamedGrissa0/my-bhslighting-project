import Avantages from '../Components/Avantages'
import Banner from '../Components/Banner'
import Categories from '../Components/AllCategories'
import CTASection from '../Components/CTASection'
import FeaturedProducts from '../Components/FeaturedProducts'
import Footer from '../Components/Footer'
import Inspirations from '../Components/Inspirations'
import Marques from '../Components/Marques'
import Navbar from '../Components/Navbar.tsx'
import Testimonials from '../Components/Testimonials.tsx'
import React from 'react'
import AllCategories from '../Components/AllCategories'

const Home = () => {
  return (
    <div>
      <Navbar />
      <Banner />
      <Marques />
      <AllCategories />
      <FeaturedProducts />
      <Avantages />
      <Testimonials />
      <Inspirations />
      <CTASection />
    </div>
  )
}

export default Home
