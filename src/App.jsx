import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import HeroSlider from './Components/HeroSlider/HeroSlider'
import ClientSection from './Components/ClientSection/ClientSection'
import Community from './Components/Community/Community'
import PixelGrade from './Components/Pixelgrade/PixelGrade'
import StatsSection from './Components/StatsSection/StatsSection '
import Design from './Components/Design/Design'
import TestimonialSection from './Components/TestimonialSection/TestimonialSection'
import BlogSection from './Components/blogsection/BlogSection'
import CtaSection from './Components/CtaSection/CtaSection'

const App = () => {
  return (
    <div>
      <Navbar />
      <HeroSlider />
      <ClientSection />
      <Community />
      <PixelGrade />
      <StatsSection />
      <Design />
      <TestimonialSection />
      <BlogSection />
      <CtaSection />
    </div>
  )
}

export default App
