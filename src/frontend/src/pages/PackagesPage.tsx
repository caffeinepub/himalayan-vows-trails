import { Link } from "@tanstack/react-router";
import { Calendar, Check, ChevronRight, Star, Users } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import InquiryForm from "../components/InquiryForm";

interface WeddingPackageProps {
  tier: string;
  title: string;
  guests: string;
  duration: string;
  price: string;
  includes: string[];
  image: string;
  highlighted?: boolean;
  index: number;
}

function WeddingPackageCard({
  tier,
  title,
  guests,
  duration,
  price,
  includes,
  image,
  highlighted = false,
  index,
}: WeddingPackageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`relative rounded-2xl overflow-hidden flex flex-col border shadow-card hover:shadow-card-hover transition-all duration-300 ${
        highlighted
          ? "border-gold ring-2 ring-gold/30 bg-white"
          : "border-border bg-white"
      }`}
      data-ocid={`packages.item.${index + 1}`}
    >
      {highlighted && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <span className="px-4 py-1 rounded-full bg-gold text-white text-xs font-bold tracking-wide">
            ⭐ Most Popular
          </span>
        </div>
      )}
      <div className="relative h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/60 to-transparent" />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-gold text-white text-xs font-bold">
          {tier}
        </span>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-serif text-2xl font-bold text-foreground mb-1">
          {title}
        </h3>
        <div className="text-gold font-bold text-xl mb-3">{price}</div>
        <div className="flex gap-4 text-xs text-muted-foreground mb-4">
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" /> {guests}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" /> {duration}
          </span>
        </div>
        <ul className="space-y-2 mb-6 flex-1">
          {includes.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-sm text-muted-foreground"
            >
              <Check className="w-4 h-4 text-forest mt-0.5 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
        <Link
          to="/contact"
          className={`w-full py-3 rounded-xl text-sm font-semibold text-center transition-colors ${
            highlighted
              ? "bg-gold text-white hover:bg-gold-dark shadow-gold"
              : "bg-forest text-white hover:bg-forest-light"
          }`}
          data-ocid={`packages.button.${index + 1}`}
        >
          Book This Package
        </Link>
      </div>
    </motion.div>
  );
}

interface TravelPackageProps {
  title: string;
  image: string;
  duration: string;
  highlights: string[];
  price: string;
  index: number;
}

function TravelPackageCard({
  title,
  image,
  duration,
  highlights,
  price,
  index,
}: TravelPackageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="rounded-2xl overflow-hidden bg-white border border-border shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col"
      data-ocid={`packages.travel.item.${index + 1}`}
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/50 to-transparent" />
        <span className="absolute bottom-3 left-4 text-white text-xs font-bold bg-forest/80 px-2 py-1 rounded">
          {duration}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h4 className="font-serif text-xl font-bold text-foreground mb-3">
          {title}
        </h4>
        <ul className="space-y-1.5 mb-4 flex-1">
          {highlights.map((h) => (
            <li
              key={h}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <Star className="w-3.5 h-3.5 text-gold fill-gold flex-shrink-0" />
              {h}
            </li>
          ))}
        </ul>
        <div className="text-gold font-bold text-lg mb-3">
          From {price}
          <span className="text-muted-foreground font-normal text-xs">
            /person
          </span>
        </div>
        <Link
          to="/contact"
          className="w-full py-2.5 rounded-xl bg-forest text-white text-sm font-semibold text-center hover:bg-forest-light transition-colors"
          data-ocid={`packages.travel.button.${index + 1}`}
        >
          Get Quote
        </Link>
      </div>
    </motion.div>
  );
}

export default function PackagesPage() {
  useEffect(() => {
    document.title = "Packages — Himalayan Vows & Trails";
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-64 sm:h-80 flex items-center justify-center overflow-hidden">
        <img
          src="/assets/generated/wedding-mandap-setup.dim_800x600.jpg"
          alt="Wedding packages"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 text-center">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
            Curated for Every Dream
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
            Our Packages
          </h1>
        </div>
      </section>

      {/* Wedding Packages */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
              Destination Weddings
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
              Wedding Packages
            </h2>
            <p className="text-muted-foreground text-sm mt-3 max-w-xl mx-auto">
              Choose the perfect package for your dream wedding in Uttarakhand.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <WeddingPackageCard
              index={0}
              tier="Budget"
              title="Budget Wedding"
              guests="50–100 guests"
              duration="2 Nights / 3 Days"
              price="₹5 – 10 Lakhs"
              image="/assets/generated/wedding-mandap-setup.dim_800x600.jpg"
              includes={[
                "Resort stay (50 rooms)",
                "Basic floral decor & mandap",
                "Catering (veg + non-veg menu)",
                "Sound system & DJ night",
                "Ground transportation",
                "On-site coordinator",
              ]}
            />
            <WeddingPackageCard
              index={1}
              tier="Premium"
              title="Premium Wedding"
              guests="100–150 guests"
              duration="3 Days / 2 Nights"
              price="₹10 – 20 Lakhs"
              image="/assets/generated/corbett-wedding-venue.dim_800x600.jpg"
              includes={[
                "Premium resort venue",
                "Designer floral & thematic decor",
                "Multi-cuisine catering",
                "Entertainment & live music",
                "Photography assistance",
                "Bridal suite & grooming services",
                "Dedicated event manager",
              ]}
              highlighted
            />
            <WeddingPackageCard
              index={2}
              tier="Luxury"
              title="Luxury Experience"
              guests="150–250 guests"
              duration="3–4 Days"
              price="₹20 Lakhs+"
              image="/assets/generated/hero-nainital-wedding.dim_1600x900.jpg"
              includes={[
                "5-star luxury resort buyout",
                "Designer & themed decor by experts",
                "Full-service wedding planning",
                "Celebrity entertainment options",
                "Pre-wedding shoot & photography",
                "Curated safari & experience",
                "Welcome hampers & custom gifting",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Group Travel Packages */}
      <section className="py-16 sm:py-20 bg-[oklch(0.97_0.005_160)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
              Explore Uttarakhand
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
              Group Travel Packages
            </h2>
            <p className="text-muted-foreground text-sm mt-3 max-w-xl mx-auto">
              Curated group experiences for families, corporates, and adventure
              seekers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TravelPackageCard
              index={0}
              title="Corbett Safari Weekend"
              image="/assets/generated/group-safari-corbett.dim_800x600.jpg"
              duration="2N / 3D"
              highlights={[
                "Jeep safari in Corbett NP",
                "Resort stay with all meals",
                "Bird watching session",
                "Bonfire evening",
              ]}
              price="₹8,999"
            />
            <TravelPackageCard
              index={1}
              title="Nainital Discovery Tour"
              image="/assets/generated/nainital-lake-view.dim_800x600.jpg"
              duration="3N / 4D"
              highlights={[
                "Lake boat cruise",
                "Mall Road & local markets",
                "Eco Cave Gardens visit",
                "Mountain resort stay",
              ]}
              price="₹6,999"
            />
            <TravelPackageCard
              index={2}
              title="Corbett + Nainital Combo"
              image="/assets/generated/hero-corbett-resort.dim_1600x900.jpg"
              duration="4N / 5D"
              highlights={[
                "Corbett jeep safari",
                "Nainital lake cruise",
                "2 premium resort stays",
                "All transfers included",
              ]}
              price="₹12,999"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-forest">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold text-white mb-3">
            Need a Custom Package?
          </h2>
          <p className="text-white/60 text-sm mb-6">
            We build tailor-made itineraries to match your exact budget, group
            size, and preferences.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-white font-semibold hover:bg-gold-dark transition-colors shadow-gold"
            data-ocid="packages.primary_button"
          >
            Get Custom Quote <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Inquiry */}
      <section className="py-16 sm:py-20 bg-[oklch(0.97_0.005_160)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <InquiryForm
            title="Book a Package"
            subtitle="Fill in your details and our team will prepare a customized quote."
          />
        </div>
      </section>
    </div>
  );
}
