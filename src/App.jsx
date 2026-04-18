import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import WhyUs from './components/WhyUs'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFAB from './components/WhatsAppFAB'

export default function App() {
  return (
    <main className="bg-[#FAF9F6] text-[#1F1C18] font-inter selection:bg-[#C4A45D]/30 selection:text-[#1F1C18]">
      <Navbar />
      <Hero />
      <Products />
      <WhyUs />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppFAB />
    </main>
  )
}
