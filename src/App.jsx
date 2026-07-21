import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'
import HeroSlider from './Components/HeroSlider/HeroSlider'
import ClientSection from './Components/ClientSection/ClientSection'
import Community from './Components/Community/Community'
import PixelGrade from './Components/Pixelgrade/PixelGrade'
import StatsSection from './Components/StatsSection/StatsSection'
import Design from './Components/Design/Design'
import TestimonialSection from './Components/TestimonialSection/TestimonialSection'
import BlogSection from './Components/blogsection/BlogSection'
import CtaSection from './Components/CtaSection/CtaSection'

import Blog from './pages/Blog/Blog'
import Pricing from './pages/Pricing/Pricing'
import Features from './pages/Features/Features'
import CommunityPage from './pages/Community/CommunityPage'

const Home = () => {
  return (
    <>
      <HeroSlider />
      <ClientSection />
      <Community />
      <PixelGrade />
      <StatsSection />
      <Design />
      <TestimonialSection />
      <BlogSection />
      <CtaSection />
    </>
  )
}

const App = () => {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/pricing" element={<Pricing />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App