"use client"

import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 lg:items-center">
          {/* Left Column - Content */}
          <div className="flex flex-col space-y-8">
            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
              <span className="text-pretty">Premium Quality Meets</span>
              <span className="block text-accent"> Exceptional Value</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Discover our signature collection of handcrafted products designed for modern living. Experience luxury
              without compromise.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg"
              >
                Shop Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary/10 font-semibold px-8 py-6 text-lg bg-transparent"
              >
                Learn More
              </Button>
            </div>

            {/* Trust Indicator */}
            <div className="pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">Trusted by thousands</p>
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-foreground">50K+</span>
                  <span className="text-sm text-muted-foreground">Happy Customers</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-foreground">4.9★</span>
                  <span className="text-sm text-muted-foreground">Average Rating</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative h-full min-h-96 lg:min-h-full flex items-center justify-center">
            <div className="relative w-full h-96 lg:h-full rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-accent/20 to-primary/20">
              <img src="/premium-product-showcase.png" alt="Premium Product" className="w-full h-full object-cover" />
              <div className="absolute top-6 right-6 bg-primary/90 backdrop-blur-sm text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                Bestseller
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
