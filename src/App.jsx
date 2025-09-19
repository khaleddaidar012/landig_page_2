import React from 'react'
import Navbar from '../components/navbar'
import Hero from '../components/Hero'
import Services from '../components/services'
import Portfolio from '../components/portfolio'
import About from '../components/about'
import Reviews from '../components/review'
import ContactUs from '../components/ContactUs'
import Footer from '../components/Footer'

const App = () => {

  return (
    <main className='overflow-x-hidden antialiased text-neutral-800'>
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <About />
      <Reviews />
      <ContactUs />
      <Footer />

    </main>

  )
}

export default App
