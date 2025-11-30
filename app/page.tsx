import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { Testimonials } from "@/components/Testimonials"
import { Pricing } from "@/components/Pricing"
import { Footer } from "@/components/Footer"
import { Navbar } from "@/components/Navbar"

export default function Home() {
  return (
    <main >
      <Navbar/>
      <Hero/>
      <Features/>
      <Testimonials/>
      <Pricing/>
      <Footer/>
    </main>
  )
}