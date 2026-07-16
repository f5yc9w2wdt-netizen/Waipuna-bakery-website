import { useRouter } from "../components/Router";
import { motion } from "motion/react";
import { ArrowRight, Star, Heart, MapPin, Phone, Clock, Coffee } from "lucide-react";

export default function Home() {
  const { navigate } = useRouter();

  const categories = [
    {
      title: "Savoury Pies",
      description: "Steak and cheese pies and hot pies, available at Waipuna Bakery.",
      image: "/images/steak-cheese-pie.webp",
      cta: "View Savouries"
    },
    {
      title: "Filled Rolls & Sandwiches",
      description: "Chicken filled rolls and sandwiches, available at Waipuna Bakery.",
      image: "/images/chicken-filled-roll.webp",
      cta: "View Rolls"
    },
    {
      title: "Sweet Selection",
      description: "Cream doughnuts, custard cream doughnuts, cakes, slices, and pastries, available at Waipuna Bakery.",
      image: "/images/cream-doughnut.webp",
      cta: "View Sweets"
    },
    {
      title: "Barista Coffee & Mocha",
      description: "Mocha and barista coffee, available at Waipuna Bakery.",
      image: "/images/mocha-coffee.webp",
      cta: "View Coffee"
    },
    {
      title: "Fresh Bread",
      description: "Tank loaves, French sticks, and fresh breads, available at Waipuna Bakery.",
      image: "/images/tank-loaf.webp",
      cta: "View Bread"
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[95vh] flex items-center justify-center bg-[#F9F7F2] overflow-hidden pt-12 md:pt-0">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full relative z-10">
          
          {/* Hero Content */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-espresso-brown/10 rounded-none shadow-[2px_2px_0px_rgba(44,30,20,0.1)]"
            >
              <span className="w-1.5 h-1.5 bg-wheat-brown" />
              <span className="label-caps text-[0.6rem] text-espresso-brown/80 tracking-widest uppercase">
                Mount Wellington Neighbourhood Bakery
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
              className="text-4xl sm:text-5xl md:text-6xl font-serif tracking-tight text-espresso-brown leading-[1.08]"
            >
              Freshly baked <br />
              <span className="serif-display text-wheat-brown font-normal">bakery selection</span> <br />
              for the community.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              className="text-sm sm:text-base text-espresso-brown/70 max-w-xl font-light leading-relaxed mx-auto lg:mx-0"
            >
              A welcoming bakery serving Mount Wellington with freshly baked traditional hot pies, breads, cakes, slices, filled rolls, and barista coffee.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
              className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => navigate("/visit")}
                id="hero-primary-cta"
                className="w-full sm:w-auto px-8 py-4 bg-espresso-brown text-cream-light label-caps tracking-[0.2em] text-[0.7rem] hover:bg-wheat-brown transition-all duration-300 rounded-none border border-espresso-brown"
              >
                Visit Waipuna Bakery
              </button>
              <button
                onClick={() => navigate("/menu")}
                id="hero-secondary-cta"
                className="w-full sm:w-auto px-8 py-4 border border-espresso-brown text-espresso-brown hover:bg-espresso-brown hover:text-cream-light label-caps tracking-[0.2em] text-[0.7rem] transition-all duration-300 rounded-none bg-transparent"
              >
                View Menu
              </button>
            </motion.div>
          </div>

          {/* Hero Image Frame */}
          <div className="lg:col-span-6 relative flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, rotate: 1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative w-full aspect-[4/3] sm:aspect-video lg:aspect-[4/5] rounded-none overflow-hidden border-2 border-espresso-brown p-2.5 bg-cream-light shadow-[8px_8px_0px_rgba(44,30,20,0.06)]"
            >
              <div className="relative w-full h-full overflow-hidden rounded-none bg-cream-beige/10">
                <img
                  src="/images/steak-cheese-pie.webp"
                  alt="Freshly baked traditional Kiwi steak and cheese pie with flaky golden pastry"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.01] hover:scale-105 transition-transform duration-[4000ms] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-brown/30 to-transparent pointer-events-none" />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 bg-[#F9F7F2] border-2 border-espresso-brown p-4 shadow-[4px_4px_0px_rgba(44,30,20,0.1)] rounded-none hidden sm:flex items-center gap-3 max-w-[200px]">
                <div className="w-10 h-10 rounded-none border border-espresso-brown bg-[#F2ECE4] flex items-center justify-center text-wheat-brown shrink-0">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <p className="label-caps text-[0.6rem] text-espresso-brown">Fresh Coffee</p>
                  <p className="text-[10px] text-espresso-brown/70 leading-tight font-serif italic mt-0.5">Freshly prepared</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
        {/* Abstract design curve background */}
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-cream-beige/20 blur-3xl pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-caramel/5 blur-3xl pointer-events-none" />
      </section>

      {/* 2. OUR DAILY BAKE */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <p className="label-caps text-wheat-brown font-bold">
            Fresh from the Cabinet
          </p>
          <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-espresso-brown font-bold">
            Our Daily Bake Selection
          </h2>
          <div className="w-20 h-[2px] bg-espresso-brown mx-auto" />
        <p className="text-sm text-espresso-brown/70 leading-relaxed font-light">
          Each item in our cabinet is prepared fresh daily, offering traditional bakery selections. From savoury pies to sweet treats.
        </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 pt-4">
          {categories.map((cat, idx) => {
            const isWide = idx === 0 || idx === 1;
            return (
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                key={cat.title}
                onClick={() => navigate("/menu")}
                className={`group cursor-pointer bg-white border bakery-border p-6 hover:border-espresso-brown hover:shadow-[4px_4px_0px_rgba(44,30,20,0.08)] transition-all duration-300 rounded-none flex flex-col justify-between ${
                  isWide ? "md:col-span-3" : "md:col-span-2"
                }`}
              >
                <div className="space-y-4">
                  <div className="aspect-[4/3] overflow-hidden rounded-none border bakery-border bg-[#F2ECE4]/10">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg md:text-xl font-serif font-bold text-espresso-brown group-hover:text-wheat-brown transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs md:text-sm text-espresso-brown/70 leading-relaxed font-light">
                      {cat.description}
                    </p>
                  </div>
                </div>
                
                <div className="pt-6 mt-6 border-t border-dashed border-espresso-brown/10 flex items-center gap-1.5 label-caps text-[0.62rem] text-wheat-brown group-hover:text-espresso-brown transition-colors">
                  <span>{cat.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. BRAND ATMOSPHERE SECTION (No Fictional History) */}
      <section className="bg-[#F2ECE4]/30 py-20 border-y-2 border-espresso-brown flour-dusted relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="rounded-none overflow-hidden border-2 border-espresso-brown aspect-[3/4]"
                >
                  <img
                    src="/images/cream-doughnut.webp"
                    alt="Traditional soft cream-filled doughnut dusted with icing sugar"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
              </div>
              <div className="space-y-4 pt-8">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="rounded-none overflow-hidden border-2 border-espresso-brown aspect-[3/4]"
                >
                  <img
                    src="/images/chicken-filled-roll.webp"
                    alt="Freshly prepared chicken filled roll with crisp greens"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="label-caps text-wheat-brown font-bold">
              The Local Bakery Feeling
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-espresso-brown leading-tight">
              An everyday community space in Mount Wellington.
            </h2>
            <div className="w-20 h-[2px] bg-espresso-brown" />
            <p className="text-sm text-espresso-brown/80 leading-relaxed font-light">
              Waipuna Bakery provides traditional bakery selections for the Mount Wellington community. We aim to offer a welcoming experience with freshly prepared items available every morning.
            </p>
            <p className="text-sm text-espresso-brown/80 leading-relaxed font-light">
              We serve hot pies, cream doughnuts, filled rolls, fresh bread, and barista coffee to anyone stopping by Penrose Road.
            </p>
            <div className="pt-2">
              <button
                onClick={() => navigate("/about")}
                className="inline-flex items-center gap-2 label-caps text-[0.65rem] tracking-[0.15em] text-espresso-brown hover:text-wheat-brown transition-colors border-b-2 border-espresso-brown hover:border-wheat-brown pb-1"
              >
                Our Story
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 4. REVIEWS SECTION */}
      <section className="max-w-5xl mx-auto px-6 md:px-12 space-y-12">
        <div className="text-center space-y-3">
          <p className="label-caps text-wheat-brown font-bold">
            What Our Locals Say
          </p>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-espresso-brown">
            Customer Feedback
          </h2>
          <div className="w-20 h-[2px] bg-espresso-brown mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Review 1 */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white border-2 border-espresso-brown p-8 rounded-none relative flex flex-col justify-between shadow-[4px_4px_0px_rgba(44,30,20,0.06)]"
          >
            <div className="space-y-5">
              <div className="flex gap-1 text-wheat-brown">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-wheat-brown text-wheat-brown" />
                ))}
              </div>
              <p className="text-base text-espresso-brown/90 font-serif italic leading-relaxed">
                "OMG. Had the steak and cheese pie and it is incredible. The pastry melts in your mouth with that perfect crisp on top. The steak just falls apart and the gravy and cheese are perfect and blend together beautifully."
              </p>
            </div>
            <div className="pt-6 border-t border-espresso-brown/10 mt-6 flex items-center justify-between">
              <span className="label-caps text-[0.55rem] text-espresso-brown/50">
                Verified Local Review
              </span>
              <Heart className="w-4 h-4 text-wheat-brown fill-wheat-brown/20" />
            </div>
          </motion.div>

          {/* Review 2 */}
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white border-2 border-espresso-brown p-8 rounded-none relative flex flex-col justify-between shadow-[4px_4px_0px_rgba(44,30,20,0.06)]"
          >
            <div className="space-y-5">
              <div className="flex gap-1 text-wheat-brown">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-wheat-brown text-wheat-brown" />
                ))}
              </div>
              <p className="text-base text-espresso-brown/90 font-serif italic leading-relaxed">
                "I love the food here and coffee. My go to is the chicken filled roll with mocha. The mocha is so good as well as the food."
              </p>
            </div>
            <div className="pt-6 border-t border-espresso-brown/10 mt-6 flex items-center justify-between">
              <span className="label-caps text-[0.55rem] text-espresso-brown/50">
                Verified Local Review
              </span>
              <Heart className="w-4 h-4 text-wheat-brown fill-wheat-brown/20" />
            </div>
          </motion.div>
        </div>

        <div className="text-center pt-2">
          <button
            onClick={() => navigate("/reviews")}
            className="inline-flex items-center gap-1.5 label-caps text-[0.65rem] tracking-[0.15em] text-wheat-brown hover:text-espresso-brown transition-colors border-b border-wheat-brown hover:border-espresso-brown pb-0.5"
          >
            <span>Read More Reviews</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* 5. QUICK VISIT OVERVIEW */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-8">
        <div className="bg-espresso-brown text-cream-light p-8 md:p-12 rounded-none border-2 border-espresso-brown relative overflow-hidden flex flex-col lg:flex-row justify-between items-center gap-10">
          
          <div className="space-y-5 text-center lg:text-left max-w-xl w-full">
            <h2 className="text-2xl sm:text-3xl font-serif italic text-wheat-brown leading-tight">
              Pop in and see us tomorrow morning
            </h2>
            <p className="text-sm text-cream-light/75 leading-relaxed font-light">
              We are open Monday to Saturday starting from 7:00 AM. Hot pies, sweet treats, fresh breads, and coffee are available daily.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-light text-cream-light/80 pt-2 text-left">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-wheat-brown shrink-0" />
                  <span>262 Penrose Road, Mt Wellington</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-wheat-brown shrink-0" />
                  <span>09 570 4107</span>
                </div>
              </div>
              
              <div className="border-t md:border-t-0 md:border-l border-cream-light/10 pt-4 md:pt-0 md:pl-6 space-y-2">
                <div className="flex items-center gap-2 text-wheat-brown font-semibold label-caps text-[0.62rem] tracking-wider mb-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>OPENING HOURS</span>
                </div>
                <div className="grid grid-cols-2 gap-x-2 gap-y-1 font-light text-cream-light/75 text-[0.7rem]">
                  <span>Monday:</span> <span className="font-medium text-cream-light">7:00 AM – 4:30 PM</span>
                  <span>Tuesday:</span> <span className="font-medium text-cream-light">7:00 AM – 4:30 PM</span>
                  <span>Wednesday:</span> <span className="font-medium text-cream-light">7:00 AM – 4:30 PM</span>
                  <span>Thursday:</span> <span className="font-medium text-cream-light">7:00 AM – 4:30 PM</span>
                  <span>Friday:</span> <span className="font-medium text-cream-light">7:00 AM – 4:30 PM</span>
                  <span>Saturday:</span> <span className="font-medium text-cream-light">7:00 AM – 3:00 PM</span>
                  <span>Sunday:</span> <span className="text-wheat-brown font-medium">Closed</span>
                </div>
              </div>
            </div>
          </div>

          <div className="shrink-0 w-full lg:w-auto">
            <button
              onClick={() => navigate("/visit")}
              id="home-visit-cta"
              className="w-full lg:w-auto px-8 py-4 bg-wheat-brown text-cream-light hover:bg-[#F2ECE4] hover:text-espresso-brown transition-colors duration-300 font-bold label-caps tracking-[0.2em] text-[0.7rem] rounded-none border border-wheat-brown"
            >
              Get Directions & Visit
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
