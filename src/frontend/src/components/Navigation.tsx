import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Mountain, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Properties", href: "/properties" },
  { label: "Packages", href: "/packages" },
  { label: "For Agencies", href: "/agencies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  return (
    <header className="sticky top-0 z-50 nav-gradient shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
            data-ocid="nav.link"
          >
            <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center flex-shrink-0">
              <Mountain className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <div>
              <div className="font-serif text-gold text-lg font-bold leading-tight">
                Himalayan Vows & Trails
              </div>
              <div className="text-white/60 text-xs leading-none hidden sm:block">
                Premium Travel & Weddings
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                data-ocid="nav.link"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                  pathname === link.href
                    ? "text-gold bg-white/10"
                    : "text-gold/80 hover:text-gold hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Book Now + Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              data-ocid="nav.primary_button"
              className="hidden sm:inline-flex items-center px-5 py-2 rounded-full bg-gold text-white text-sm font-semibold hover:bg-gold-dark transition-colors duration-200 shadow-md"
            >
              Book Now
            </Link>
            <button
              type="button"
              className="lg:hidden p-2 text-gold/90 hover:text-gold transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-forest-dark border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  data-ocid="nav.link"
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? "text-gold bg-white/10"
                      : "text-gold/80 hover:text-gold hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                data-ocid="nav.primary_button"
                onClick={() => setMobileOpen(false)}
                className="mt-2 px-4 py-3 rounded-full bg-gold text-white text-sm font-semibold text-center hover:bg-gold-dark transition-colors"
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
