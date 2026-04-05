import { Link } from "@tanstack/react-router";
import { ChevronRight, ClipboardList, MapPin, Tag } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import InquiryForm from "../components/InquiryForm";
import TestimonialsSection from "../components/TestimonialsSection";

export default function HomePage() {
  useEffect(() => {
    document.title =
      "Himalayan Vows & Trails — Destination Weddings & Travel in Uttarakhand";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Your trusted destination wedding and group travel partner in Nainital and Jim Corbett, Uttarakhand.",
      );
  }, []);

  const scrollToForm = () => {
    document
      .getElementById("inquiry-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Hero */}
      <section
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
        data-ocid="home.section"
      >
        <img
          src="/assets/generated/hero-nainital-wedding.dim_1600x900.jpg"
          alt="Nainital destination wedding"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold text-xs sm:text-sm font-bold tracking-widest uppercase mb-4">
              Nainital &bull; Jim Corbett &bull; Uttarakhand
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Your Trusted Destination Wedding & Travel Partner in{" "}
              <span className="text-gold">Nainital & Jim Corbett</span>
            </h1>
            <p className="text-white/80 text-base sm:text-xl mb-8 max-w-2xl mx-auto">
              We create unforgettable weddings and group travel experiences in
              Uttarakhand
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                type="button"
                onClick={scrollToForm}
                data-ocid="home.primary_button"
                className="px-8 py-4 rounded-full bg-gold text-white font-semibold text-base hover:bg-gold-dark transition-all duration-200 shadow-gold hover:shadow-lg"
              >
                Get Quote
              </button>
              <Link
                to="/agencies"
                data-ocid="home.secondary_button"
                className="px-8 py-4 rounded-full bg-transparent border-2 border-white text-white font-semibold text-base hover:bg-white hover:text-forest transition-all duration-200"
              >
                Partner With Us
              </Link>
            </div>
          </motion.div>
        </div>
        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center pt-2">
            <div className="w-1 h-2.5 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Highlight strip */}
      <section className="bg-forest py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: MapPin,
                label: "Local Expertise",
                desc: "Deep-rooted presence in Nainital & Ramnagar",
              },
              {
                icon: Tag,
                label: "Best Price Guarantee",
                desc: "Competitive rates, no hidden charges",
              },
              {
                icon: ClipboardList,
                label: "End-to-End Planning",
                desc: "From concept to execution, we handle it all",
              },
            ].map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10"
              >
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <div className="font-serif text-white font-semibold text-base">
                    {label}
                  </div>
                  <div className="text-white/60 text-xs mt-0.5">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
              Explore
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
              Featured Destinations
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Nainital",
                desc: "The jewel of Uttarakhand — set around a serene lake with colonial charm, Nainital offers breathtaking lake-view venues perfect for intimate weddings and group getaways.",
                img: "/assets/generated/nainital-lake-view.dim_800x600.jpg",
                href: "/properties" as const,
              },
              {
                title: "Jim Corbett (Ramnagar)",
                desc: "India\u2019s oldest national park provides a dramatic, wild backdrop for destination weddings. Luxury jungle resorts, open lawns under the stars — an experience unlike any other.",
                img: "/assets/generated/hero-corbett-resort.dim_1600x900.jpg",
                href: "/properties" as const,
              },
            ].map((dest) => (
              <motion.div
                key={dest.title}
                whileHover={{ y: -4 }}
                className="group rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
                data-ocid="home.card"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={dest.img}
                    alt={dest.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/70 to-transparent" />
                  <h3 className="absolute bottom-4 left-6 font-serif text-2xl font-bold text-white">
                    {dest.title}
                  </h3>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {dest.desc}
                  </p>
                  <Link
                    to={dest.href}
                    className="inline-flex items-center gap-1 text-forest font-semibold text-sm hover:text-gold transition-colors"
                  >
                    Explore Venues <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Inquiry Form */}
      <section
        id="inquiry-section"
        className="py-16 sm:py-20 bg-forest"
        data-ocid="home.section"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
              Get In Touch
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Plan Your Dream Wedding in the Hills
            </h2>
            <p className="text-white/60 mt-2 text-sm">
              Share your vision and we&apos;ll craft the perfect experience for
              you.
            </p>
          </div>
          <InquiryForm darkBg />
        </div>
      </section>
    </div>
  );
}
