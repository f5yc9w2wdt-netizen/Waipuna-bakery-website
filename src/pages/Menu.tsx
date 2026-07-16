import React, { useState } from "react";
import { motion } from "motion/react";
import { Coffee, Cake, Flame, Disc } from "lucide-react";

interface MenuItem {
  name: string;
  description: string;
  image?: string;
  tags?: string[];
}

interface MenuSection {
  id: string;
  title: string;
  icon: React.ReactNode;
  subtitle: string;
  items: MenuItem[];
}

export default function Menu() {
  const [activeSection, setActiveSection] = useState<string>("all");

  const menuSections: MenuSection[] = [
    {
      id: "savoury",
      title: "Savoury",
      subtitle: "Savoury options available at Waipuna Bakery",
      icon: <Flame className="w-4 h-4 text-caramel" />,
      items: [
        {
          name: "Steak and cheese pies",
          description: "Steak and cheese pies with a savoury filling and golden pastry, available at Waipuna Bakery.",
          image: "/images/steak-cheese-pie.webp",
          tags: ["Savoury", "Waipuna Bakery"]
        },
        {
          name: "Hot pies",
          description: "Hot pies baked daily and served hot, available at Waipuna Bakery.",
          tags: ["Savoury", "Waipuna Bakery"]
        },
        {
          name: "Chicken filled rolls",
          description: "Chicken filled rolls prepared with fresh greens and ingredients, available at Waipuna Bakery.",
          image: "/images/chicken-filled-roll.webp",
          tags: ["Savoury", "Waipuna Bakery"]
        },
        {
          name: "Sandwiches",
          description: "Sandwiches prepared daily, available at Waipuna Bakery.",
          tags: ["Savoury", "Waipuna Bakery"]
        }
      ]
    },
    {
      id: "sweet",
      title: "Sweet",
      subtitle: "Sweet selection available at Waipuna Bakery",
      icon: <Cake className="w-4 h-4 text-caramel" />,
      items: [
        {
          name: "Cream doughnuts",
          description: "Traditional cream doughnuts with cream and a light dusting of sugar, available at Waipuna Bakery.",
          image: "/images/cream-doughnut.webp",
          tags: ["Sweet", "Waipuna Bakery"]
        },
        {
          name: "Custard cream doughnuts",
          description: "Custard cream doughnuts filled with smooth custard, available at Waipuna Bakery.",
          image: "/images/custard-doughnut.webp",
          tags: ["Sweet", "Waipuna Bakery"]
        },
        {
          name: "Cakes and slices",
          description: "A selection of traditional cakes and slices, available at Waipuna Bakery.",
          tags: ["Sweet", "Waipuna Bakery"]
        },
        {
          name: "Pastries",
          description: "Freshly prepared sweet pastries, available at Waipuna Bakery.",
          tags: ["Sweet", "Waipuna Bakery"]
        }
      ]
    },
    {
      id: "bread",
      title: "Bread",
      subtitle: "Fresh breads available at Waipuna Bakery",
      icon: <Disc className="w-4 h-4 text-caramel" />,
      items: [
        {
          name: "Tank loaves",
          description: "Traditional tank loaves prepared daily, available at Waipuna Bakery.",
          image: "/images/tank-loaf.webp",
          tags: ["Bread", "Waipuna Bakery"]
        },
        {
          name: "French sticks",
          description: "Traditional French sticks with a crisp crust, available at Waipuna Bakery.",
          image: "/images/french-stick.webp",
          tags: ["Bread", "Waipuna Bakery"]
        },
        {
          name: "Fresh breads",
          description: "Freshly prepared breads, available at Waipuna Bakery.",
          tags: ["Bread", "Waipuna Bakery"]
        }
      ]
    },
    {
      id: "drinks",
      title: "Drinks",
      subtitle: "Mocha and coffee available at Waipuna Bakery",
      icon: <Coffee className="w-4 h-4 text-caramel" />,
      items: [
        {
          name: "Mocha",
          description: "Mocha made with coffee and chocolate, available at Waipuna Bakery.",
          image: "/images/mocha-coffee.webp",
          tags: ["Drinks", "Waipuna Bakery"]
        },
        {
          name: "Barista coffee",
          description: "Barista coffee prepared daily, available at Waipuna Bakery.",
          tags: ["Drinks", "Waipuna Bakery"]
        }
      ]
    }
  ];

  const filteredSections = activeSection === "all" 
    ? menuSections 
    : menuSections.filter(sec => sec.id === activeSection);

  // Animation variants for menu item entries
  const slideVariants = (idx: number) => {
    const isEven = idx % 2 === 0;
    return {
      hidden: { 
        opacity: 0, 
        x: isEven ? -40 : 40,
        y: 10
      },
      visible: { 
        opacity: 1, 
        x: 0,
        y: 0,
        transition: {
          type: "spring",
          stiffness: 90,
          damping: 18,
          delay: (idx % 3) * 0.1
        }
      }
    };
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-16">
      
      {/* Page Title & Intro */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <p className="label-caps text-wheat-brown font-bold">
          Prepared Fresh Daily
        </p>
        <h1 className="text-4xl md:text-5xl font-serif tracking-tight text-espresso-brown font-bold">
          The Cabinet Menu
        </h1>
        <div className="w-20 h-[2px] bg-espresso-brown mx-auto" />
        <p className="text-sm text-espresso-brown/70 leading-relaxed font-light">
          Welcome to our selection. We serve traditional bakery items for the Mount Wellington community. Explore our offerings below.
        </p>
      </div>

      {/* Filter Tabs - Editorial Look */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b-2 border-espresso-brown pb-6 max-w-3xl mx-auto">
        <button
          onClick={() => setActiveSection("all")}
          id="menu-filter-all"
          className={`px-5 py-2.5 label-caps text-[0.65rem] tracking-[0.15em] transition-all rounded-none border-2 ${
            activeSection === "all"
              ? "bg-espresso-brown text-cream-light border-espresso-brown"
              : "border-espresso-brown/10 hover:border-espresso-brown text-espresso-brown/70 hover:text-espresso-brown"
          }`}
        >
          View All
        </button>
        {menuSections.map((sec) => (
          <button
            key={sec.id}
            onClick={() => setActiveSection(sec.id)}
            id={`menu-filter-${sec.id}`}
            className={`px-5 py-2.5 label-caps text-[0.65rem] tracking-[0.15em] transition-all rounded-none border-2 flex items-center gap-1.5 ${
              activeSection === sec.id
                ? "bg-espresso-brown text-cream-light border-espresso-brown"
                : "border-espresso-brown/10 hover:border-espresso-brown text-espresso-brown/70 hover:text-espresso-brown"
            }`}
          >
            <span>{sec.title.split(" ")[0]}</span>
          </button>
        ))}
      </div>

      {/* Menu Categories */}
      <div className="space-y-24">
        {filteredSections.map((section) => (
          <div key={section.id} className="space-y-10" id={`menu-section-${section.id}`}>
            
            {/* Category Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between border-b-2 border-espresso-brown pb-4 gap-4">
              <div className="flex items-center gap-3">
                <span className="p-2 border-2 border-espresso-brown bg-white text-wheat-brown rounded-none">
                  {section.icon}
                </span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold tracking-tight text-espresso-brown">
                  {section.title}
                </h2>
              </div>
              <p className="label-caps text-espresso-brown/60 text-center sm:text-right">
                {section.subtitle}
              </p>
            </div>

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
              {section.items.map((item, itemIdx) => {
                return (
                  <motion.div
                    key={item.name}
                    id={`menu-item-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                    variants={slideVariants(itemIdx)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    className="flex flex-col sm:flex-row gap-6 p-6 rounded-none bg-white border-2 border-espresso-brown hover:shadow-[4px_4px_0px_rgba(44,30,20,0.08)] transition-all duration-300 relative group overflow-hidden"
                  >
                    {/* Item Image */}
                    {item.image && (
                      <div className="w-full sm:w-28 h-28 sm:h-28 rounded-none overflow-hidden border border-espresso-brown/15 bg-[#F2ECE4]/10 shrink-0 relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}

                    {/* Item Details */}
                    <div className="flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="text-lg font-serif font-bold text-espresso-brown group-hover:text-wheat-brown transition-colors">
                            {item.name}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-espresso-brown/70 leading-relaxed font-light">
                          {item.description}
                        </p>
                      </div>

                      {/* Tags */}
                      {item.tags && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-0.5 rounded-none border border-wheat-brown/25 bg-[#F2ECE4]/40 text-wheat-brown label-caps text-[0.55rem] font-bold"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Decorative bottom corner touch */}
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-transparent border-r-2 border-b-2 border-espresso-brown" />
                  </motion.div>
                );
              })}
            </div>

          </div>
        ))}
      </div>

      {/* Daily Fresh Note */}
      <div className="p-8 md:p-12 text-center bg-white border-2 border-espresso-brown rounded-none max-w-4xl mx-auto space-y-4 relative overflow-hidden flour-dusted shadow-[4px_4px_0px_rgba(44,30,20,0.06)]">
        <p className="text-sm md:text-base text-espresso-brown/80 leading-relaxed font-serif italic max-w-2xl mx-auto">
          "Waipuna Bakery offers hot pies, fresh breads, cakes and slices, filled rolls, mocha and barista coffee for the Mount Wellington community."
        </p>
        <div className="label-caps text-[0.62rem] text-wheat-brown font-bold mt-2">
          Waipuna Bakery Selection
        </div>
      </div>

    </div>
  );
}
