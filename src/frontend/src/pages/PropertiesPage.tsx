import { Star, Users } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import InquiryForm from "../components/InquiryForm";

interface PropertyCardProps {
  name: string;
  image: string;
  capacity: number;
  idealFor: string;
  pricePerNight: string;
  features: string[];
  badge: string;
  index: number;
}

function PropertyCard({
  name,
  image,
  capacity,
  idealFor,
  pricePerNight,
  features,
  badge,
  index,
}: PropertyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="rounded-2xl overflow-hidden bg-white border border-border shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col"
      data-ocid={`properties.item.${index + 1}`}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-forest text-gold text-xs font-semibold">
          {badge}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-serif text-xl font-bold text-foreground mb-2">
          {name}
        </h3>
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" /> Up to {capacity} guests
          </span>
          <span className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-gold fill-gold" /> 5.0
          </span>
        </div>
        <div className="text-xs text-muted-foreground mb-2">
          Ideal for: <span className="text-forest font-medium">{idealFor}</span>
        </div>
        <div className="text-gold font-bold text-lg mb-3">
          ₹{pricePerNight}
          <span className="text-muted-foreground font-normal text-xs">
            /night
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {features.map((f) => (
            <span
              key={f}
              className="px-2 py-0.5 rounded-full bg-[oklch(0.97_0.005_160)] text-forest text-xs font-medium border border-border"
            >
              {f}
            </span>
          ))}
        </div>
        <a
          href="https://wa.me/918630016133"
          target="_blank"
          rel="noreferrer"
          className="mt-auto w-full py-2.5 rounded-xl bg-forest text-white text-sm font-semibold text-center hover:bg-forest-light transition-colors"
          data-ocid={`properties.button.${index + 1}`}
        >
          Inquire Now
        </a>
      </div>
    </motion.div>
  );
}

const CORBETT_PROPERTIES = [
  {
    name: "The Corbett Wilderness Resort",
    image: "/assets/generated/corbett-wedding-venue.dim_800x600.jpg",
    capacity: 200,
    idealFor: "Weddings & Groups",
    pricePerNight: "15,000",
    features: [
      "Jungle Lawn",
      "Banquet Hall",
      "48 Rooms",
      "Jungle View",
      "Safari Access",
    ],
    badge: "Wedding & Group",
  },
  {
    name: "Aahana Resort Corbett",
    image: "/assets/generated/hero-corbett-resort.dim_1600x900.jpg",
    capacity: 150,
    idealFor: "Groups",
    pricePerNight: "12,000",
    features: ["Pool", "Restaurant", "30 Rooms", "Nature Trails"],
    badge: "Group Retreat",
  },
  {
    name: "Jim's Jungle Retreat",
    image: "/assets/generated/group-safari-corbett.dim_800x600.jpg",
    capacity: 80,
    idealFor: "Groups & Small Weddings",
    pricePerNight: "18,000",
    features: ["Private Forest", "Luxury Tents", "Guided Safaris"],
    badge: "Luxury Jungle",
  },
];

const NAINITAL_PROPERTIES = [
  {
    name: "The Naini Retreat",
    image: "/assets/generated/nainital-hotel-room.dim_800x600.jpg",
    capacity: 120,
    idealFor: "Weddings",
    pricePerNight: "10,000",
    features: ["Lake View", "Banquet", "45 Rooms", "Garden"],
    badge: "Wedding Venue",
  },
  {
    name: "Manu Maharani Hotel",
    image: "/assets/generated/nainital-lake-view.dim_800x600.jpg",
    capacity: 100,
    idealFor: "Weddings & Groups",
    pricePerNight: "8,000",
    features: ["Colonial Heritage", "Lake View", "50 Rooms"],
    badge: "Heritage Property",
  },
  {
    name: "The Pavilion Hotel",
    image: "/assets/generated/nainital-lake-view.dim_800x600.jpg",
    capacity: 80,
    idealFor: "Groups",
    pricePerNight: "7,500",
    features: ["Central Location", "Mountain View", "Restaurant"],
    badge: "Group Friendly",
  },
];

export default function PropertiesPage() {
  useEffect(() => {
    document.title = "Properties & Venues — Himalayan Vows & Trails";
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-64 sm:h-80 flex items-center justify-center overflow-hidden">
        <img
          src="/assets/generated/corbett-wedding-venue.dim_800x600.jpg"
          alt="Wedding venues"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 text-center">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
            Our Venue Portfolio
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
            Properties & Venues
          </h1>
        </div>
      </section>

      {/* Jim Corbett Resorts */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-gold text-xs font-bold tracking-widest uppercase mb-1">
              Jim Corbett, Ramnagar
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Luxury Resorts in Jim Corbett
            </h2>
            <div className="section-divider w-16 mt-3" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORBETT_PROPERTIES.map((p, i) => (
              <PropertyCard key={p.name} {...p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Nainital Hotels */}
      <section className="py-16 sm:py-20 bg-[oklch(0.97_0.005_160)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-gold text-xs font-bold tracking-widest uppercase mb-1">
              Nainital
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Lake View Hotels in Nainital
            </h2>
            <div className="section-divider w-16 mt-3" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NAINITAL_PROPERTIES.map((p, i) => (
              <PropertyCard key={p.name} {...p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section className="py-16 sm:py-20 bg-forest">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl font-bold text-white">
              Book a Venue
            </h2>
            <p className="text-white/60 text-sm mt-2">
              Tell us your event details and we&apos;ll recommend the perfect
              venue.
            </p>
          </div>
          <InquiryForm darkBg />
        </div>
      </section>
    </div>
  );
}
