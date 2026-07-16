import { motion } from "motion/react";
import { MapPin, Phone, Clock, Compass, ArrowUpRight } from "lucide-react";

export default function Visit() {
  const handleDirections = () => {
    window.open(
      "https://www.google.com/maps/dir/?api=1&destination=Waipuna+Bakery+262+Penrose+Road+Mount+Wellington+Auckland",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-16">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <p className="label-caps text-wheat-brown font-bold">
          Find Us Today
        </p>
        <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-espresso-brown leading-tight">
          Visit Waipuna Bakery
        </h1>
        <div className="w-20 h-[2px] bg-espresso-brown mx-auto" />
        <p className="text-sm text-espresso-brown/70 leading-relaxed font-light">
          We are located at 262 Penrose Road in Mount Wellington, Auckland. Convenient for anyone looking for traditional baked items and barista coffee.
        </p>
      </div>

      {/* Main Info Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Contact details & Hours */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Card 1: Address & Phone */}
          <div className="bg-white border-2 border-espresso-brown p-8 rounded-none space-y-6 shadow-[4px_4px_0px_rgba(44,30,20,0.06)]">
            <h2 className="label-caps text-wheat-brown font-bold">
              CONTACT & ADDRESS
            </h2>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-wheat-brown shrink-0 mt-1" />
                <div className="space-y-1 text-sm md:text-base">
                  <p className="font-serif font-bold text-espresso-brown text-lg">
                    Waipuna Bakery
                  </p>
                  <p className="font-light text-espresso-brown/85 leading-relaxed">
                    262 Penrose Road,<br />
                    Mount Wellington,<br />
                    Auckland 1060,<br />
                    New Zealand
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-wheat-brown shrink-0" />
                <div className="space-y-1">
                  <p className="label-caps text-[0.55rem] text-espresso-brown/50 font-bold">
                    Phone Contact
                  </p>
                  <a
                    href="tel:095704107"
                    className="text-base font-serif font-bold text-espresso-brown hover:text-wheat-brown transition-colors"
                  >
                    09 570 4107
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t-2 border-dashed border-espresso-brown/15">
              <button
                onClick={handleDirections}
                id="visit-directions-btn"
                className="w-full py-4 bg-espresso-brown text-cream-light hover:bg-wheat-brown transition-colors duration-300 font-bold label-caps text-[0.65rem] tracking-[0.2em] rounded-none border border-espresso-brown flex items-center justify-center gap-2"
              >
                <span>Get Directions on Google Maps</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 2: Hours */}
          <div className="bg-white border-2 border-espresso-brown p-8 rounded-none space-y-6 shadow-[4px_4px_0px_rgba(44,30,20,0.06)]">
            <div className="flex items-center justify-between">
              <h2 className="label-caps text-wheat-brown font-bold">
                OPENING HOURS
              </h2>
              <Clock className="w-4 h-4 text-wheat-brown" />
            </div>

            <div className="space-y-2.5 text-xs font-light text-espresso-brown/90">
              {[
                { day: "Monday", hours: "7:00 AM – 4:30 PM" },
                { day: "Tuesday", hours: "7:00 AM – 4:30 PM" },
                { day: "Wednesday", hours: "7:00 AM – 4:30 PM" },
                { day: "Thursday", hours: "7:00 AM – 4:30 PM" },
                { day: "Friday", hours: "7:00 AM – 4:30 PM" },
                { day: "Saturday", hours: "7:00 AM – 3:00 PM" },
                { day: "Sunday", hours: "Closed", isClosed: true },
              ].map(({ day, hours, isClosed }) => (
                <div key={day} className="flex justify-between items-center border-b border-dashed border-espresso-brown/10 pb-1.5 last:border-b-0 last:pb-0">
                  <span className={`${isClosed ? "text-wheat-brown font-bold" : "text-espresso-brown/70"}`}>{day}</span>
                  <span className={`font-medium ${isClosed ? "text-wheat-brown font-bold" : "text-espresso-brown font-semibold"}`}>{hours}</span>
                </div>
              ))}
            </div>

            <p className="label-caps text-[0.52rem] text-espresso-brown/50 leading-relaxed font-bold">
              * Note: We close early on Saturdays and are closed on Sundays to prepare for the week.
            </p>
          </div>

        </div>

        {/* Custom Visual Map Frame */}
        <div className="lg:col-span-7 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="rounded-none overflow-hidden border-2 border-espresso-brown bg-white p-4 md:p-6 shadow-[8px_8px_0px_rgba(44,30,20,0.06)] relative flour-dusted"
          >
            <div className="flex items-center justify-between mb-4 border-b-2 border-espresso-brown pb-3">
              <div className="flex items-center gap-2 label-caps text-espresso-brown/70 font-bold">
                <Compass className="w-4 h-4 text-wheat-brown" />
                <span>Local Transit View · Penrose Road</span>
              </div>
              <span className="text-[10px] rounded-none border border-espresso-brown px-2 py-0.5 label-caps font-bold text-espresso-brown bg-[#F2ECE4]/40">
                Mt Wellington
              </span>
            </div>

            {/* Styled Vector Map Illustration */}
            <div className="w-full aspect-[4/3] rounded-none overflow-hidden border border-espresso-brown/20 bg-[#F9F7F2] p-1 relative">
              <svg
                viewBox="0 0 500 350"
                className="w-full h-full text-espresso-brown"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Parks / Green Areas */}
                <rect x="20" y="20" width="100" height="90" rx="0" fill="#606C38" fillOpacity="0.08" />
                <rect x="340" y="220" width="140" height="110" rx="0" fill="#606C38" fillOpacity="0.08" />
                
                {/* Grid Gridlines (Background styling) */}
                <path d="M 0,50 L 500,50" stroke="#2C1A11" strokeOpacity="0.04" strokeWidth="1" />
                <path d="M 0,150 L 500,150" stroke="#2C1A11" strokeOpacity="0.04" strokeWidth="1" />
                <path d="M 0,250 L 500,250" stroke="#2C1A11" strokeOpacity="0.04" strokeWidth="1" />
                <path d="M 100,0 L 100,350" stroke="#2C1A11" strokeOpacity="0.04" strokeWidth="1" />
                <path d="M 250,0 L 250,350" stroke="#2C1A11" strokeOpacity="0.04" strokeWidth="1" />
                <path d="M 400,0 L 400,350" stroke="#2C1A11" strokeOpacity="0.04" strokeWidth="1" />

                {/* Road System */}
                {/* Penrose Road (Main horizontal/angled road) */}
                <path
                  d="M -20,180 L 520,180"
                  stroke="#2C1A11"
                  strokeWidth="24"
                  strokeLinecap="square"
                  fill="none"
                  strokeOpacity="0.1"
                />
                <path
                  d="M -20,180 L 520,180"
                  stroke="#FFFFFF"
                  strokeWidth="20"
                  strokeLinecap="square"
                  fill="none"
                />
                {/* Penrose Road dashed center line */}
                <path
                  d="M -20,180 L 520,180"
                  stroke="#936639"
                  strokeWidth="1"
                  strokeDasharray="8 6"
                  strokeOpacity="0.3"
                  fill="none"
                />

                {/* Intersecting roads */}
                {/* Mt Wellington Highway (vertical road on the right) */}
                <path
                  d="M 380,-20 L 380,370"
                  stroke="#2C1A11"
                  strokeWidth="16"
                  strokeOpacity="0.1"
                  fill="none"
                />
                <path d="M 380,-20 L 380,370" stroke="#FFFFFF" strokeWidth="12" fill="none" />

                {/* Bailey Road (vertical on left) */}
                <path
                  d="M 120,-20 L 120,370"
                  stroke="#2C1A11"
                  strokeWidth="14"
                  strokeOpacity="0.08"
                  fill="none"
                />
                <path d="M 120,-20 L 120,370" stroke="#FFFFFF" strokeWidth="10" fill="none" />

                {/* Road Labels */}
                <text x="210" y="165" fill="#2C1E14" fillOpacity="0.8" fontFamily="Inter" fontSize="9" fontWeight="bold" letterSpacing="2">
                  PENROSE ROAD
                </text>
                <text x="392" y="80" transform="rotate(90 392 80)" fill="#2C1E14" fillOpacity="0.6" fontFamily="Inter" fontSize="7" fontWeight="bold" letterSpacing="1">
                  TO MT WELLINGTON HWY
                </text>
                <text x="132" y="300" transform="rotate(90 132 300)" fill="#2C1E14" fillOpacity="0.6" fontFamily="Inter" fontSize="7" fontWeight="bold">
                  BAILEY ROAD
                </text>

                {/* Bakery Storefront Location Dot */}
                <g transform="translate(262, 180)" className="cursor-pointer" onClick={handleDirections}>
                  {/* Glowing pulses */}
                  <circle r="20" fill="#936639" fillOpacity="0.15">
                    <animate attributeName="r" values="10;22;10" dur="3s" repeatCount="indefinite" />
                  </circle>
                  <circle r="12" fill="#936639" fillOpacity="0.25">
                    <animate attributeName="r" values="6;14;6" dur="3s" repeatCount="indefinite" />
                  </circle>
                  <circle r="6" fill="#2C1E14" />
                  <circle r="4" fill="#936639" />
                </g>

                {/* Text Indicator Box */}
                <g transform="translate(225, 105)">
                  {/* White card shadow */}
                  <rect width="135" height="42" rx="0" fill="#2C1E14" fillOpacity="0.1" />
                  <rect x="-1" y="-1" width="135" height="42" rx="0" fill="#FFFFFF" />
                  <rect x="-1" y="-1" width="135" height="42" rx="0" fill="none" stroke="#2C1E14" strokeWidth="2" />
                  
                  <text x="10" y="16" fill="#2C1E14" fontFamily="Cormorant Garamond" fontSize="11" fontWeight="bold">
                    Waipuna Bakery
                  </text>
                  <text x="10" y="27" fill="#2C1E14" fillOpacity="0.7" fontFamily="Inter" fontSize="8">
                    262 Penrose Road
                  </text>
                  <text x="10" y="36" fill="#936639" fontFamily="Inter" fontSize="7" fontWeight="bold" letterSpacing="0.5">
                    ● WE ARE HERE
                  </text>
                </g>
              </svg>
            </div>

            <p className="label-caps text-[0.52rem] text-espresso-brown/60 leading-relaxed mt-4 text-center font-bold">
              Our bakery sits directly on the Penrose Road corridor, with convenient short-term customer parking right outside our front counter.
            </p>
          </motion.div>
        </div>

      </div>

    </div>
  );
}
