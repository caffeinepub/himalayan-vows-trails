import { Link } from "@tanstack/react-router";
import {
  Building2,
  ChevronRight,
  Heart,
  PawPrint,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import InquiryForm from "../components/InquiryForm";

const SERVICES = [
  {
    icon: Heart,
    title: "Destination Wedding Planning",
    desc: "Full-service wedding planning from venue selection to decor, catering, and day-of coordination. We handle every detail so you can enjoy your special day.",
    color: "text-rose-500",
  },
  {
    icon: Users,
    title: "Group Tours",
    desc: "Tailor-made group experiences for corporate teams, families, and school groups. Corbett safaris, Nainital sightseeing, white-water rafting, and more.",
    color: "text-blue-500",
  },
  {
    icon: Building2,
    title: "Resort Booking & Venue Selection",
    desc: "Exclusive partnerships with Uttarakhand's finest resorts and venues. We negotiate the best rates and ensure your property matches your vision perfectly.",
    color: "text-purple-500",
  },
  {
    icon: Sparkles,
    title: "Decor & Event Management",
    desc: "From floral installations to themed setups, our decor team transforms any venue into a breathtaking setting. LED walls, lighting design, and full stage management.",
    color: "text-yellow-500",
  },
  {
    icon: PawPrint,
    title: "Safari & Local Experiences",
    desc: "Jeep safaris in Corbett, boat rides on Naini Lake, trekking, bird watching, and curated local cultural experiences that create lifelong memories.",
    color: "text-green-600",
  },
  {
    icon: Truck,
    title: "Transportation & Logistics",
    desc: "Airport transfers, luxury coaches, tempo travellers — we manage all ground transport. Seamless logistics from metro cities to Uttarakhand and within.",
    color: "text-orange-500",
  },
];

export default function ServicesPage() {
  useEffect(() => {
    document.title = "Services — Himalayan Vows & Trails";
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-64 sm:h-80 flex items-center justify-center overflow-hidden">
        <img
          src="/assets/generated/wedding-mandap-setup.dim_800x600.jpg"
          alt="Wedding services"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 text-center">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
            What We Offer
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
            Our Services
          </h1>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">
              From first consultation to final farewell, Himalayan Vows & Trails
              provides a complete bouquet of services to make your Uttarakhand
              experience extraordinary.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{
                  y: -4,
                  boxShadow: "0 8px 32px rgba(22,58,46,0.18)",
                }}
                className="group rounded-2xl p-6 border border-border bg-white shadow-card hover:border-gold/40 transition-all duration-300 cursor-default"
                data-ocid="services.card"
              >
                <div className="w-12 h-12 rounded-xl bg-[oklch(0.97_0.005_160)] flex items-center justify-center mb-4 group-hover:bg-gold/10 transition-colors">
                  <svc.icon
                    className={`w-6 h-6 ${svc.color} group-hover:scale-110 transition-transform`}
                  />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                  {svc.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {svc.desc}
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 text-forest text-sm font-semibold hover:text-gold transition-colors"
                >
                  Inquire Now <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-12 bg-forest">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-4">
            Get Best Packages for Corbett & Nainital
          </h2>
          <p className="text-white/60 text-sm mb-6">
            Custom packages built around your budget and vision.
          </p>
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-white font-semibold hover:bg-gold-dark transition-colors shadow-gold"
            data-ocid="services.primary_button"
          >
            View Packages <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-16 sm:py-20 bg-[oklch(0.97_0.005_160)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Request a Service
            </h2>
            <p className="text-muted-foreground text-sm mt-2">
              Describe your needs and we&apos;ll get back to you within 24
              hours.
            </p>
          </div>
          <InquiryForm />
        </div>
      </section>
    </div>
  );
}
