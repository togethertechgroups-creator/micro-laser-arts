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
    <main className="bg-[#0a0a0a] text-[#FAF9F6] font-inter selection:bg-[#FFA71A]/30 selection:text-[#1F1C18]">
      <Navbar />
      
      <div className="sticky top-0 z-0 bg-[#0a0a0a]">
        <Hero />
      </div>
      
      <div className="relative z-10 bg-[#0a0a0a] shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <Products />
      </div>
      
      <div className="relative z-20 bg-[#0a0a0a] shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <WhyUs />
      </div>
      
      <div className="relative z-30 bg-[#0a0a0a] shadow-[0_-20px_50px_rgba(0,0,0,0.5)] text-[#FAF9F6]">
        <About />
      </div>
      
      <div className="relative z-40 bg-[#0a0a0a] shadow-[0_-20px_50px_rgba(0,0,0,0.5)] text-[#FAF9F6]">
        <Testimonials />
      </div>
      
      <div className="relative z-50 bg-[#0a0a0a] shadow-[0_-20px_50px_rgba(0,0,0,0.2)] text-[#FAF9F6]">
        <Contact />
      </div>
      
      <div className="relative z-[60] bg-[#1F1C18]">
        <Footer />
      </div>
      
      <WhatsAppFAB />
    </main>
  )
}
