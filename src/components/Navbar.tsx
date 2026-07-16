import { useState } from "react";
import { Link, useRouter, Route } from "./Router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Coffee } from "lucide-react";

export default function Navbar() {
  const { currentRoute, navigate } = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/" as Route },
    { label: "Our Menu", path: "/menu" as Route },
    { label: "Our Story", path: "/about" as Route },
    { label: "Reviews", path: "/reviews" as Route },
    { label: "Find Us", path: "/visit" as Route },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-cream-light/95 backdrop-blur-md border-b-2 border-espresso-brown py-6 px-6 md:px-12 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-end justify-between">
          {/* Logo - Editorial Style */}
          <Link
            to="/"
            className="group flex flex-col text-left"
            id="nav-logo"
          >
            <span className="label-caps text-wheat-brown group-hover:text-espresso-brown transition-colors">
              Mount Wellington, Auckland
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-2xl md:text-3xl font-bold tracking-tight text-espresso-brown font-serif uppercase">
                Waipuna
              </span>
              <span className="text-2xl md:text-3xl font-light italic tracking-wide text-wheat-brown font-serif lowercase ml-1">
                Bakery
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Label Caps */}
          <nav className="hidden md:flex items-center gap-8 mb-1">
            {navItems.map((item) => {
              const isActive = currentRoute === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  id={`nav-link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`label-caps text-[0.72rem] transition-all duration-300 relative py-1 border-b-2 ${
                    isActive
                      ? "text-espresso-brown border-espresso-brown"
                      : "text-espresso-brown/50 border-transparent hover:text-espresso-brown hover:border-espresso-brown/40"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Call to Action - Editorial Frame */}
          <div className="hidden md:block mb-0.5">
            <button
              onClick={() => navigate("/visit")}
              id="nav-cta-desktop"
              className="px-6 py-3 bg-espresso-brown text-cream-light label-caps text-[0.65rem] tracking-[0.2em] hover:bg-wheat-brown hover:text-cream-light transition-all duration-300 rounded-none"
            >
              VISIT BAKERY
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            id="nav-mobile-trigger"
            aria-label="Open menu"
            className="md:hidden p-1.5 text-espresso-brown hover:text-wheat-brown transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-espresso-brown/40 backdrop-blur-sm md:hidden flex justify-end"
          >
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full max-w-[320px] h-full bg-cream-parchment p-8 flex flex-col justify-between shadow-2xl relative flour-dusted"
            >
               {/* Close Button */}
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                id="nav-mobile-close"
                aria-label="Close menu"
                className="absolute top-6 right-6 p-1.5 text-espresso-brown hover:text-wheat-brown transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="mt-12">
                {/* Logo in Drawer */}
                <div className="flex flex-col text-left mb-12">
                  <span className="label-caps text-wheat-brown">Mount Wellington, Auckland</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-xl font-bold tracking-tight text-espresso-brown font-serif uppercase">Waipuna</span>
                    <span className="text-xl font-light italic tracking-wide text-wheat-brown font-serif lowercase ml-1">Bakery</span>
                  </div>
                </div>

                {/* Navigation Links */}
                <nav className="flex flex-col gap-4">
                  {navItems.map((item, index) => {
                    const isActive = currentRoute === item.path;
                    return (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        key={item.path}
                      >
                        <Link
                          to={item.path}
                          id={`nav-mobile-link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`block py-2 label-caps text-[0.8rem] transition-colors border-l-2 pl-3 ${
                            isActive
                              ? "text-espresso-brown border-espresso-brown font-bold"
                              : "text-espresso-brown/60 border-transparent hover:text-espresso-brown"
                          }`}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              {/* Bottom Details in Drawer */}
              <div className="border-t-2 border-espresso-brown pt-6 mt-auto">
                <p className="label-caps text-espresso-brown/60 mb-2">
                  LOCATION
                </p>
                <p className="text-xs text-espresso-brown/80 leading-relaxed font-medium mb-6">
                  262 Penrose Road,<br />
                  Mount Wellington, Auckland
                </p>

                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigate("/visit");
                  }}
                  id="nav-cta-mobile"
                  className="w-full py-3 bg-espresso-brown text-cream-light text-center label-caps text-[0.65rem] tracking-[0.2em] hover:bg-wheat-brown transition-colors duration-300 rounded-none"
                >
                  VISIT WAIPUNA BAKERY
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
