import { Link } from "@tanstack/react-router";
import { Award, Heart, MapPin, Network } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import InquiryForm from "../components/InquiryForm";
import TestimonialsSection from "../components/TestimonialsSection";

const TRUST_PILLARS = [
  {
    icon: MapPin,
    title: "Local Presence",
    desc: "With offices in both Nainital and Ramnagar, we are truly embedded in the communities we serve. Our team includes local experts, guides, and coordinators who know every nook of Uttarakhand.",
    stat: "2 Offices",
    statLabel: "in Uttarakhand",
  },
  {
    icon: Network,
    title: "Vendor Network",
    desc: "50+ verified vendors across resorts, catering, decor, photography, transport, and entertainment. Every vendor is personally vetted and regularly reviewed to maintain quality standards.",
    stat: "50+ Vendors",
    statLabel: "verified & trusted",
  },
  {
    icon: Award,
    title: "Experience",
    desc: "Over 200 events successfully executed including grand destination weddings, corporate retreats, school trips, and family holiday packages. 5000+ happy travelers and counting.",
    stat: "200+ Events",
    statLabel: "& 5000+ travelers",
  },
];

export default function AboutPage() {
  useEffect(() => {
    document.title = "About Us — Himalayan Vows & Trails";
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-64 sm:h-80 flex items-center justify-center overflow-hidden">
        <img
          src="/assets/generated/hero-nainital-wedding.dim_1600x900.jpg"
          alt="About us"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 text-center">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
            Our Story
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
            About Himalayan Vows & Trails
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gold text-xs font-bold tracking-widest uppercase mb-3">
                Founded with Passion
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Bringing Uttarakhand&apos;s Magic to Your Milestones
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Himalayan Vows & Trails was born from a deep love of Uttarakhand
                and a belief that every couple deserves a wedding as
                extraordinary as the mountains themselves. Founded by local
                residents of Nainital and Ramnagar, we set out to bridge the gap
                between big-city travelers and the unmatched natural beauty of
                our homeland.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                What began as a small destination wedding service grew into a
                full-service travel and events company, trusted by travel
                agencies across Delhi, Mumbai, Bangalore, and Ahmedabad to
                deliver exceptional ground-level execution for their clients.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Today, we are proud to have curated over 200 events and welcomed
                5,000+ travelers to the Himalayan foothills — every single one
                leaving with memories that last a lifetime.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src="/assets/generated/nainital-lake-view.dim_800x600.jpg"
                alt="Nainital"
                className="rounded-2xl h-44 w-full object-cover shadow-card"
              />
              <img
                src="/assets/generated/corbett-wedding-venue.dim_800x600.jpg"
                alt="Corbett venue"
                className="rounded-2xl h-44 w-full object-cover shadow-card mt-6"
              />
              <img
                src="/assets/generated/wedding-mandap-setup.dim_800x600.jpg"
                alt="Wedding mandap"
                className="rounded-2xl h-44 w-full object-cover shadow-card -mt-6"
              />
              <img
                src="/assets/generated/group-safari-corbett.dim_800x600.jpg"
                alt="Group safari"
                className="rounded-2xl h-44 w-full object-cover shadow-card"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="py-16 sm:py-20 bg-[oklch(0.97_0.005_160)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
              Why Trust Us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
              Built on Trust & Local Expertise
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TRUST_PILLARS.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl p-8 bg-white border border-border shadow-card text-center hover:shadow-card-hover transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <pillar.icon className="w-7 h-7 text-gold" />
                </div>
                <div className="text-3xl font-serif font-bold text-forest mb-1">
                  {pillar.stat}
                </div>
                <div className="text-xs text-gold font-semibold mb-4 uppercase tracking-wide">
                  {pillar.statLabel}
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-forest">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-14 h-14 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-6">
            <Heart className="w-7 h-7 text-gold" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-white mb-6">
            Our Promise to You
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                value: "Transparency",
                desc: "Clear pricing, no hidden fees, and honest communication at every step.",
              },
              {
                value: "Excellence",
                desc: "We don't just meet expectations — we exceed them, every single time.",
              },
              {
                value: "Care",
                desc: "Your event is treated with the same love as if it were our own family celebration.",
              },
            ].map((v) => (
              <div
                key={v.value}
                className="p-6 rounded-xl bg-white/5 border border-white/10"
              >
                <div className="font-serif text-gold text-xl font-bold mb-2">
                  {v.value}
                </div>
                <p className="text-white/60 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Inquiry */}
      <section className="py-16 sm:py-20 bg-[oklch(0.97_0.005_160)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <InquiryForm
            title="Work With Us"
            subtitle="Ready to start planning? Get in touch and let's make it happen."
          />
        </div>
      </section>
    </div>
  );
}

// Required for the unused Link import not to be removed
export { Link };
