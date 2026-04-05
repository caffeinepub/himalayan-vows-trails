import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useEffect } from "react";
import InquiryForm from "../components/InquiryForm";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      role="img"
      aria-label="WhatsApp"
    >
      <title>WhatsApp</title>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function ContactPage() {
  useEffect(() => {
    document.title = "Contact — Himalayan Vows & Trails";
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-56 sm:h-72 flex items-center justify-center overflow-hidden">
        <img
          src="/assets/generated/nainital-lake-view.dim_800x600.jpg"
          alt="Contact us"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 text-center">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
            Reach Out
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
            Get In Touch
          </h1>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div>
                <p className="text-gold text-xs font-bold tracking-widest uppercase mb-3">
                  Contact Information
                </p>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                  Let&apos;s Plan Something Beautiful
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our team is available Monday to Sunday, 9 AM to 8 PM IST.
                  WhatsApp is our fastest channel for quick queries.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href="tel:+918630016133"
                  className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-gold/50 hover:shadow-card transition-all group"
                  data-ocid="contact.link"
                >
                  <div className="w-11 h-11 rounded-full bg-forest/10 flex items-center justify-center group-hover:bg-forest group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5 text-forest group-hover:text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">
                      Phone / Click to Call
                    </div>
                    <div className="font-semibold text-foreground">
                      +91 86300 16133
                    </div>
                  </div>
                </a>

                <a
                  href="https://wa.me/918630016133"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-[#25D366]/50 hover:shadow-card transition-all group"
                  data-ocid="contact.link"
                >
                  <div className="w-11 h-11 rounded-full bg-[#25D366]/10 flex items-center justify-center group-hover:bg-[#25D366] transition-colors">
                    <MessageCircle className="w-5 h-5 text-[#25D366] group-hover:text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">
                      WhatsApp
                    </div>
                    <div className="font-semibold text-foreground">
                      +91 86300 16133
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:hello.pahadidreams@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-gold/50 hover:shadow-card transition-all group"
                  data-ocid="contact.link"
                >
                  <div className="w-11 h-11 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold transition-colors">
                    <Mail className="w-5 h-5 text-gold group-hover:text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">
                      Email
                    </div>
                    <div className="font-semibold text-foreground">
                      hello.pahadidreams@gmail.com
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl border border-border">
                  <div className="w-11 h-11 rounded-full bg-forest/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-forest" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">
                      Our Offices
                    </div>
                    <div className="font-semibold text-foreground text-sm">
                      Nainital & Ramnagar, Uttarakhand
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/918630016133"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 py-4 rounded-xl bg-[#25D366] text-white font-semibold hover:opacity-90 transition-opacity"
                data-ocid="contact.primary_button"
              >
                <WhatsAppIcon className="w-6 h-6" />
                Chat with Us on WhatsApp
              </a>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden border border-border bg-[oklch(0.97_0.005_160)] h-52 flex flex-col items-center justify-center gap-3">
                <MapPin className="w-10 h-10 text-forest" />
                <div className="text-center">
                  <div className="font-semibold text-foreground text-sm">
                    Nainital & Ramnagar
                  </div>
                  <div className="text-muted-foreground text-xs mt-1">
                    Uttarakhand, India
                  </div>
                  <a
                    href="https://maps.google.com/?q=Nainital,Uttarakhand,India"
                    target="_blank"
                    rel="noreferrer"
                    className="text-forest text-xs font-semibold hover:text-gold mt-2 block"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-3">
              <InquiryForm
                title="Send Us Your Inquiry"
                subtitle="Fill in the form below and we'll get back to you within 24 hours. WhatsApp is faster!"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
