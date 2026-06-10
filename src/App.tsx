import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import WhyChoose from './components/WhyChoose'
import Testimonials from './components/Testimonials'
import TrustedBy from './components/TrustedBy'
import CTA from './components/CTA'
import Support from './components/Support'
import Footer from './components/Footer'
import './index.css'

export default function App() {
  return (
    <div className="bg-[#060a16] min-h-screen w-full overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <WhyChoose />
      <Testimonials />
      <TrustedBy />
      <CTA />
      <Support />
      <Footer />
    </div>
  )
}
