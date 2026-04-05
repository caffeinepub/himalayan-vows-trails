import { Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  ChevronRight,
  DollarSign,
  Handshake,
  Phone,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import InquiryForm from "../components/InquiryForm";

const BENEFITS = [
  {
    icon: Handshake,
    title: "Local Execution Support",
    desc: "On-ground coordination, hotel relationships, vendor management, and 24/7 support. We are your boots on the ground in Uttarakhand so you don't have to be.",
  },
  {
    icon: DollarSign,
    title: "Best Wholesale Rates",
    desc: "Exclusive B2B pricing on resorts, transport, and experiences. Maximise your margins with rates your clients won't find online.",
  },
  {
    icon: TrendingUp,
    title: "Commission-Based Collaboration",
    desc: "Competitive commissions on every booking, transparent payouts, and a dedicated partner account manager to grow your business with us.",
  },
];

const USPS = [
  "200+ successful events executed in Uttarakhand",
  "Dedicated B2B account manager for each partner agency",
  "Real-time booking confirmations and status updates",
  "Custom co-branded itineraries and proposals",
  "Emergency on-ground support, 24/7",
  "Flexible payment terms for agency partners",
  "Verified vendor network — no surprises",
];

export default function AgenciesPage() {
  useEffect(() => {
    document.title = "For Travel Agencies — Himalayan Vows & Trails";
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-64 sm:h-80 flex items-center justify-center overflow-hidden">
        <img
          src="/assets/generated/corporate-group-travel.dim_800x600.jpg"
          alt="Travel agency partners"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 text-center px-4">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
            B2B Partnerships
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
            Partner With Local Experts in Uttarakhand
          </h1>
        </div>
      </section>

      {/* Partnership Model */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gold text-xs font-bold tracking-widest uppercase mb-3">
                How It Works
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Your Reliable Ground Partner in Uttarakhand
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                We work exclusively as a ground operations partner for travel
                agencies across India. Whether you're sending a group of 10 or a
                wedding party of 300, Himalayan Vows & Trails handles every
                aspect of execution in Uttarakhand.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                Your agency sells the vision. We deliver the experience. Our
                partnership model is built on trust, transparency, and a shared
                goal: making your clients absolutely love Uttarakhand.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gold text-white font-semibold hover:bg-gold-dark transition-colors shadow-gold"
                  data-ocid="agencies.primary_button"
                >
                  Partner With Us Today <ChevronRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+918630016133"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 border-forest text-forest font-semibold hover:bg-forest hover:text-white transition-colors"
                  data-ocid="agencies.secondary_button"
                >
                  <Phone className="w-4 h-4" /> Call Us Now
                </a>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-card-hover">
              <img
                src="/assets/generated/corporate-group-travel.dim_800x600.jpg"
                alt="Corporate group travel"
                className="w-full h-72 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 sm:py-20 bg-[oklch(0.97_0.005_160)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
              Partnership Benefits
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Why Choose Us as Your Ground Partner?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BENEFITS.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl p-8 bg-white border border-border shadow-card text-center hover:shadow-card-hover transition-all duration-300"
                data-ocid={`agencies.card.${i + 1}`}
              >
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5">
                  <b.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                  {b.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {b.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* USPs */}
      <section className="py-16 bg-forest">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-white">
              Why Partner With Us?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {USPS.map((usp) => (
              <div
                key={usp}
                className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10"
              >
                <CheckCircle2 className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-white/80 text-sm">{usp}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-white font-semibold hover:bg-gold-dark transition-colors shadow-gold text-base"
              data-ocid="agencies.primary_button"
            >
              Start Partnership Conversation{" "}
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Partnership Form */}
      <section className="py-16 sm:py-20 bg-[oklch(0.97_0.005_160)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Get in Touch as a Partner Agency
            </h2>
            <p className="text-muted-foreground text-sm mt-2">
              Fill in the form and our B2B team will respond within 4 hours
              during business hours.
            </p>
          </div>
          <InquiryForm
            title="Agency Partnership Inquiry"
            subtitle="Tell us about your agency and what you're looking for from a ground partner."
          />
        </div>
      </section>
    </div>
  );
}
