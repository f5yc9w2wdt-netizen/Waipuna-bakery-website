import { useRouter } from "../components/Router";
import { motion } from "motion/react";
import { Star, MessageCircle, Heart, ArrowRight } from "lucide-react";

export default function Reviews() {
  const { navigate } = useRouter();

  const reviews = [
    {
      text: "OMG. Had the steak and cheese pie and it is incredible. The pastry melts in your mouth with that perfect crisp on top. The steak just falls apart and the gravy and cheese are perfect and blend together beautifully.",
      label: "Traditional Savoury Pie Review",
      focus: "Steak & Cheese Pie"
    },
    {
      text: "I love the food here and coffee. My go to is the chicken filled roll with mocha. The mocha is so good as well as the food.",
      label: "Cabinet & Coffee Combos",
      focus: "Chicken Filled Roll & Barista Mocha"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-12 py-12 space-y-16">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <p className="label-caps text-wheat-brown font-bold">
          Words from Our Community
        </p>
        <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-espresso-brown leading-tight">
          What Mount Wellington Thinks
        </h1>
        <div className="w-20 h-[2px] bg-espresso-brown mx-auto" />
        <p className="text-sm text-espresso-brown/70 leading-relaxed font-light">
          We pride ourselves on offering reliable, freshly baked items every day. Here is the verified feedback shared by customers about their visits to Waipuna Bakery.
        </p>
      </div>

      {/* Main Reviews Column */}
      <div className="space-y-12">
        {reviews.map((rev, idx) => {
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative p-8 md:p-12 rounded-none bg-white border-2 border-espresso-brown hover:shadow-[6px_6px_0px_rgba(44,30,20,0.06)] transition-all duration-300 overflow-hidden group"
              id={`review-card-${idx}`}
            >
              {/* Giant quote mark background */}
              <span className="absolute -top-6 -left-2 text-[180px] font-serif text-espresso-brown/4 pointer-events-none select-none italic font-bold">
                “
              </span>

              <div className="relative space-y-6">
                
                {/* Meta details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div>
                      <span className="px-2.5 py-0.5 border border-wheat-brown/25 bg-[#F2ECE4]/40 text-wheat-brown label-caps text-[0.55rem] font-bold rounded-none">
                        {rev.label}
                      </span>
                    </div>
                    <h3 className="label-caps text-[0.6rem] text-espresso-brown/60">
                      Focus: <span className="text-wheat-brown font-bold">{rev.focus}</span>
                    </h3>
                  </div>
                  
                  {/* Stars */}
                  <div className="flex gap-1 text-wheat-brown shrink-0">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-wheat-brown text-wheat-brown" />
                    ))}
                  </div>
                </div>

                {/* Quote Text */}
                <p className="text-xl md:text-2xl font-serif text-espresso-brown leading-relaxed font-light italic">
                  "{rev.text}"
                </p>

                {/* Divider Line */}
                <div className="w-16 h-[2px] bg-espresso-brown" />

                {/* Verified label */}
                <div className="flex items-center gap-2.5 label-caps text-[0.58rem] text-espresso-brown/50 font-bold">
                  <Heart className="w-3.5 h-3.5 text-wheat-brown fill-wheat-brown/15" />
                  <span>Verified Customer Review</span>
                </div>

              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Our Commitment */}
      <div className="p-8 md:p-12 bg-white border-2 border-espresso-brown rounded-none relative overflow-hidden flour-dusted text-center space-y-6 max-w-4xl mx-auto shadow-[4px_4px_0px_rgba(44,30,20,0.06)]">
        <div className="w-10 h-10 rounded-none border border-espresso-brown bg-[#F2ECE4]/50 flex items-center justify-center mx-auto">
          <MessageCircle className="w-5 h-5 text-wheat-brown" />
        </div>
        <div className="space-y-3">
          <h3 className="text-xl md:text-2xl font-serif font-bold text-espresso-brown">
            Our Commitment
          </h3>
          <p className="text-xs sm:text-sm text-espresso-brown/70 leading-relaxed font-light max-w-2xl mx-auto">
            We understand that a bakery is built on consistency. That is why we make sure our hot pies have flaky pastry, our chicken filled rolls are prepared with fresh ingredients, and our coffee is brewed with care.
          </p>
          <p className="text-xs sm:text-sm text-espresso-brown/70 leading-relaxed font-light max-w-2xl mx-auto">
            Thank you to everyone who visits our Penrose Road storefront. We are happy to serve you.
          </p>
        </div>

        <div className="pt-2">
          <button
            onClick={() => navigate("/visit")}
            className="inline-flex items-center gap-1.5 px-6 py-4 bg-espresso-brown text-cream-light hover:bg-wheat-brown transition-colors font-bold label-caps text-[0.65rem] tracking-[0.2em] rounded-none border border-espresso-brown"
          >
            <span>Visit the Bakery</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
}
