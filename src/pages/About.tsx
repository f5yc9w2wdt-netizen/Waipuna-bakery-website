import { useRouter } from "../components/Router";
import { motion } from "motion/react";
import { Heart, Coffee, ShieldCheck } from "lucide-react";

export default function About() {
  const { navigate } = useRouter();

  const values = [
    {
      title: "Honest Ingredients",
      description: "We focus on traditional recipes, fresh preparations, and reliable options to serve classic Kiwi baked items.",
      icon: <ShieldCheck className="w-5 h-5 text-wheat-brown" />
    },
    {
      title: "Warm Connection",
      description: "Our team is here with a smile, warm service, and a welcoming atmosphere.",
      icon: <Heart className="w-5 h-5 text-wheat-brown" />
    },
    {
      title: "Barista Standards",
      description: "We serve mochas and barista coffee using freshly prepared coffee and fresh milk.",
      icon: <Coffee className="w-5 h-5 text-wheat-brown" />
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* Editorial Title */}
      <section className="max-w-4xl mx-auto px-6 md:px-12 pt-16 text-center space-y-4">
        <p className="label-caps text-wheat-brown font-bold">
          Serving Mount Wellington
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-espresso-brown leading-[1.1]">
          A warm local sanctuary for freshly baked items.
        </h1>
        <div className="w-20 h-[2px] bg-espresso-brown mx-auto mt-4" />
      </section>

      {/* Main Philosophy & Photo Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Story Text */}
        <div className="lg:col-span-6 space-y-6">
          <p className="label-caps text-wheat-brown font-bold">
            Our Everyday Philosophy
          </p>
          <h2 className="text-2xl md:text-3xl font-serif font-bold tracking-tight text-espresso-brown leading-tight">
            Traditional food, warm hospitality, and community spirit.
          </h2>
          <div className="w-16 h-[2px] bg-espresso-brown" />
          <p className="text-sm text-espresso-brown/80 leading-relaxed font-light">
            At Waipuna Bakery, we focus on creating a friendly, comfortable neighborhood atmosphere where everyone feels welcome. Located on Penrose Road, we are proud to serve the Mount Wellington community.
          </p>
          <p className="text-sm text-espresso-brown/80 leading-relaxed font-light">
            Our cabinets are stocked with a traditional lineup of New Zealand bakery items: steak and cheese pies, filled rolls, sweet slices, cream doughnuts, and barista coffee.
          </p>
          <p className="text-sm text-espresso-brown/80 leading-relaxed font-light">
            We focus on fresh baking, generous fillings, and a friendly face at the counter. Every morning, we prepare a selection of savoury and sweet options, ready for breakfast or a bakery lunch.
          </p>
        </div>

        {/* Big Editorial Image */}
        <div className="lg:col-span-6 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="rounded-none overflow-hidden border-2 border-espresso-brown p-3 bg-cream-light shadow-[8px_8px_0px_rgba(44,30,20,0.06)]"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-none bg-cream-beige/20 border border-espresso-brown/10">
              <img
                src="/images/french-stick.webp"
                alt="Traditional freshly baked French sticks, crisp and golden"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.01]"
              />
            </div>
            <p className="label-caps text-[0.55rem] text-espresso-brown/50 mt-4 text-center tracking-[0.2em]">
              Traditional Crusty Breads Baked Fresh Daily
            </p>
          </motion.div>
        </div>

      </section>

      {/* Highlights Bento */}
      <section className="bg-[#F2ECE4]/30 py-20 border-y-2 border-espresso-brown flour-dusted">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-4">
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-espresso-brown">
              Our Values
            </h3>
            <p className="text-sm text-espresso-brown/70 font-light font-serif italic">
              We focus on simple standards to serve hot pies and coffee to the community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val) => (
              <div
                key={val.title}
                className="bg-white p-8 rounded-none border-2 border-espresso-brown space-y-4 shadow-[4px_4px_0px_rgba(44,30,20,0.06)]"
              >
                <div className="w-10 h-10 rounded-none border border-espresso-brown bg-[#F2ECE4]/50 flex items-center justify-center">
                  {val.icon}
                </div>
                <h4 className="font-serif text-lg text-espresso-brown font-bold">
                  {val.title}
                </h4>
                <p className="text-xs sm:text-sm text-espresso-brown/70 leading-relaxed font-light">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Visit with Display Image */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Display Image */}
        <div className="lg:col-span-6 lg:order-last">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="rounded-none overflow-hidden border-2 border-espresso-brown p-3 bg-cream-light shadow-[8px_8px_0px_rgba(44,30,20,0.06)]"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-none bg-cream-beige/20 border border-espresso-brown/10">
              <img
                src="/images/custard-doughnut.webp"
                alt="Traditional custard sweet treats and sweet bakes prepared fresh daily"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="label-caps text-[0.55rem] text-espresso-brown/50 mt-4 text-center tracking-[0.2em]">
              Traditional Cabinet Treats & Sweet Delights
            </p>
          </motion.div>
        </div>

        {/* Text */}
        <div className="lg:col-span-6 space-y-6">
          <p className="label-caps text-wheat-brown font-bold">
            Everyday Convenience
          </p>
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-espresso-brown leading-tight">
            Stop by for breakfast or lunch.
          </h3>
          <p className="text-sm text-espresso-brown/80 leading-relaxed font-light">
            We are situated right at 262 Penrose Road, making it convenient to stop by, grab a hot pie and barista coffee, and be on your way.
          </p>
          <div className="text-sm text-espresso-brown/80 leading-relaxed font-light space-y-1 bg-[#F2ECE4]/20 p-4 border border-espresso-brown/10">
            <p className="font-semibold text-espresso-brown label-caps text-[0.62rem] mb-2">Our Opening Hours:</p>
            <div className="grid grid-cols-2 gap-x-4 max-w-xs text-xs">
              <span>Monday:</span> <span className="font-medium">7:00 AM – 4:30 PM</span>
              <span>Tuesday:</span> <span className="font-medium">7:00 AM – 4:30 PM</span>
              <span>Wednesday:</span> <span className="font-medium">7:00 AM – 4:30 PM</span>
              <span>Thursday:</span> <span className="font-medium">7:00 AM – 4:30 PM</span>
              <span>Friday:</span> <span className="font-medium">7:00 AM – 4:30 PM</span>
              <span>Saturday:</span> <span className="font-medium">7:00 AM – 3:00 PM</span>
              <span>Sunday:</span> <span className="text-wheat-brown font-medium">Closed</span>
            </div>
          </div>
          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={() => navigate("/visit")}
              className="px-6 py-4 bg-espresso-brown text-cream-light hover:bg-wheat-brown transition-colors font-bold label-caps text-[0.65rem] tracking-[0.2em] rounded-none border border-espresso-brown"
            >
              Get Directions
            </button>
            <button
              onClick={() => navigate("/menu")}
              className="px-6 py-4 border-2 border-espresso-brown text-espresso-brown hover:bg-espresso-brown hover:text-cream-light transition-colors font-bold label-caps text-[0.65rem] tracking-[0.2em] rounded-none"
            >
              Browse Cabinet Menu
            </button>
          </div>
        </div>

      </section>

    </div>
  );
}
