import { Zap, Shield, Truck } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance that loads in milliseconds",
    },
    {
      icon: Shield,
      title: "Secure & Safe",
      description: "Enterprise-grade security for your peace of mind",
    },
    {
      icon: Truck,
      title: "Free Shipping",
      description: "Complimentary delivery on all orders worldwide",
    },
  ]

  return (
    <section className="w-full py-16 md:py-24 px-4 md:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 text-balance">Why Choose Us?</h2>
          <p className="text-lg md:text-xl text-muted-foreground">Made for performance & comfort</p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="flex flex-col items-start p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-shadow duration-300"
              >
                {/* Icon */}
                <div className="mb-4 p-3 rounded-md bg-primary/10">
                  <Icon className="w-6 h-6 text-primary" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
