import { Star } from "lucide-react"
import { Card } from "@/components/ui/card"

interface Testimonial {
  id: number
  name: string
  review: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Mitchell",
    review: "The quality exceeded my expectations. Best purchase I've made all year!",
    rating: 5,
  },
  {
    id: 2,
    name: "James Chen",
    review: "Incredible customer service and fast shipping. Highly recommend to everyone.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    review: "Worth every penny. The craftsmanship and attention to detail is outstanding.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Loved by Thousands
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Join our satisfied customers who have transformed their experience with our products
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="p-6 md:p-8 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 bg-card border border-border"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-sm md:text-base text-card-foreground mb-6 leading-relaxed flex-grow">
                "{testimonial.review}"
              </p>

              {/* Customer Name */}
              <p className="font-semibold text-foreground">{testimonial.name}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
