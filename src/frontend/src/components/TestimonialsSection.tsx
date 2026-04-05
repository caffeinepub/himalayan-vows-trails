import { Star } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  name: string;
  event: string;
  city: string;
  rating: number;
}

export function TestimonialCard({
  quote,
  name,
  event,
  city,
  rating,
}: TestimonialCardProps) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="bg-white rounded-2xl p-6 shadow-card flex flex-col gap-4 border border-border hover:shadow-card-hover transition-shadow duration-300">
      <div className="flex gap-1">
        {stars.map((s) => (
          <Star
            key={s}
            className={`w-4 h-4 ${
              s <= rating ? "text-gold fill-gold" : "text-border"
            }`}
          />
        ))}
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed italic">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="mt-auto">
        <div className="font-semibold text-foreground text-sm">{name}</div>
        <div className="text-xs text-muted-foreground">
          {event} &bull; {city}
        </div>
      </div>
    </div>
  );
}

const TESTIMONIALS = [
  {
    id: "t1",
    quote:
      "Himalayan Vows & Trails made our dream wedding in Jim Corbett a reality. Every detail was perfect — from the jungle lawn setup to the photography. Absolutely magical!",
    name: "Priya & Rohan Sharma",
    event: "Destination Wedding",
    city: "Delhi",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "We organised a corporate retreat for 80 people in Nainital. The team handled everything seamlessly — accommodation, activities, and meals. Highly recommend!",
    name: "Aditya Mehta",
    event: "Corporate Retreat",
    city: "Mumbai",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "The Corbett safari + Nainital combo package was outstanding value. Local guides, fantastic resorts, and stress-free logistics. Our family group of 35 had a blast!",
    name: "Sunita Patel",
    event: "Family Group Tour",
    city: "Ahmedabad",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-20 bg-[oklch(0.97_0.005_160)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
            What Clients Say
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            Trusted by Hundreds
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.id} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
