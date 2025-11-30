import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"

export function Pricing() {
  const benefits = ["Free shipping on all orders", "30-day money-back guarantee", "24/7 customer support"]

  return (
    <section className="w-full py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground">Get started with our premium offering today</p>
        </div>

        {/* Pricing Card */}
        <div className="flex justify-center">
          <Card className="w-full max-w-md border-2 border-primary bg-card p-8 shadow-lg">
            <div className="space-y-8">
              {/* Price */}
              <div className="text-center">
                <p className="mb-2 text-sm font-semibold text-muted-foreground uppercase tracking-wide">Premium Plan</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-bold text-foreground">₹999</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </div>

              {/* Benefits List */}
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-base font-semibold"
                size="lg"
              >
                Buy Now
              </Button>

              {/* Additional Info */}
              <p className="text-center text-sm text-muted-foreground">No credit card required. Cancel anytime.</p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
