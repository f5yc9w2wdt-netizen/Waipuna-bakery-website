import { useRouter, Route } from "./Router";
import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const { navigate } = useRouter();

  const handleDirections = () => {
    window.open(
      "https://www.google.com/maps/dir/?api=1&destination=Waipuna+Bakery+262+Penrose+Road+Mount+Wellington+Auckland",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <footer className="bg-espresso-brown text-cream-light pt-16 pb-12 px-6 md:px-12 border-t border-espresso-brown/20 flour-dusted relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 pb-12 border-b border-cream-light/10">
          
          {/* Brand/Column 1 */}
          <div className="md:col-span-5 space-y-5">
            <h3 className="font-serif text-3xl italic tracking-wide text-caramel">
              Waipuna <span className="font-light text-cream-light tracking-widest not-italic">Bakery</span>
            </h3>
            <p className="text-sm text-cream-light/70 leading-relaxed font-light max-w-sm">
              A Mount Wellington bakery serving freshly baked pies, breads, sweet treats, filled rolls, and barista coffee.
            </p>
            <div className="pt-2">
              <button
                onClick={handleDirections}
                id="footer-directions-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-caramel text-espresso-brown hover:bg-cream-beige transition-colors duration-300 font-bold text-xs tracking-widest uppercase rounded-xs"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Contact Details / Column 2 */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-caramel">
              VISIT THE BAKERY
            </h4>
            <div className="space-y-3.5 text-sm font-light text-cream-light/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-caramel shrink-0 mt-0.5" />
                <span>
                  262 Penrose Road,<br />
                  Mount Wellington,<br />
                  Auckland 1060, New Zealand
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-caramel shrink-0" />
                <a href="tel:095704107" className="hover:text-caramel transition-colors font-medium">
                  09 570 4107
                </a>
              </div>
            </div>
          </div>

          {/* Hours / Column 3 */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-caramel">
              OPENING HOURS
            </h4>
            <div className="space-y-1.5 text-xs font-light text-cream-light/80">
              {[
                { day: "Monday", hours: "7:00 AM – 4:30 PM" },
                { day: "Tuesday", hours: "7:00 AM – 4:30 PM" },
                { day: "Wednesday", hours: "7:00 AM – 4:30 PM" },
                { day: "Thursday", hours: "7:00 AM – 4:30 PM" },
                { day: "Friday", hours: "7:00 AM – 4:30 PM" },
                { day: "Saturday", hours: "7:00 AM – 3:00 PM" },
                { day: "Sunday", hours: "Closed", isClosed: true },
              ].map(({ day, hours, isClosed }) => (
                <div key={day} className="flex justify-between border-b border-cream-light/5 pb-1">
                  <span className={isClosed ? "text-caramel font-semibold" : "text-cream-light/60"}>{day}</span>
                  <span className={isClosed ? "text-caramel font-semibold" : "text-cream-light font-medium"}>{hours}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-cream-light/40">
          <p>© {new Date().getFullYear()} Waipuna Bakery. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>262 Penrose Road, Mount Wellington</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
