"use client"

import { useState } from "react"
import { Menu, X, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className="sticky bg-[#ededf7] top-0 z-50 bg-background/95 backdrop-blur-md border-b border-primary/20 shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-primary via-accent to-primary p-0.5 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
              <div className="w-full h-full bg-background rounded-xl flex items-center justify-center">
                <span className="text-xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Y
                </span>
              </div>
            </div>
            <span className="text-xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent hidden sm:inline">
              YourBrand
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="font-bold text-foreground hover:text-primary transition-colors duration-300 hover:scale-105"
            >
              Features
            </a>
            <a
              href="#testimonials"
              className="font-bold text-foreground hover:text-primary transition-colors duration-300 hover:scale-105"
            >
              Reviews
            </a>
            <a
              href="#pricing"
              className="font-bold text-foreground hover:text-primary transition-colors duration-300 hover:scale-105"
            >
              Pricing
            </a>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-primary/10 rounded-lg transition-all duration-300 hover:scale-110">
              <ShoppingCart className="w-5 h-5 text-primary font-bold" />
            </button>

            <Button
              size="sm"
              className="hidden md:inline-flex font-bold text-base bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Buy Now
            </Button>

            <button onClick={toggleMenu} className="md:hidden p-2 hover:bg-primary/10 rounded-lg transition-colors">
              {isOpen ? <X className="w-5 h-5 text-primary" /> : <Menu className="w-5 h-5 text-primary" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 border-t border-primary/20 bg-background/95">
            <a
              href="#features"
              className="block px-2 py-3 font-bold text-foreground hover:text-primary hover:bg-primary/10 rounded transition-all duration-300"
            >
              Features
            </a>
            <a
              href="#testimonials"
              className="block px-2 py-3 font-bold text-foreground hover:text-primary hover:bg-primary/10 rounded transition-all duration-300"
            >
              Reviews
            </a>
            <a
              href="#pricing"
              className="block px-2 py-3 font-bold text-foreground hover:text-primary hover:bg-primary/10 rounded transition-all duration-300"
            >
              Pricing
            </a>
            <Button className="w-full mt-4 font-bold text-base bg-primary hover:bg-primary/90">Buy Now</Button>
          </div>
        )}
      </div>
    </nav>
  )
}
