import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, Sprout, Droplet, Sparkles, Hexagon, Shield, Sparkle, Flower } from "lucide-react";
import { TranslationDict } from "../utils/translations";

interface IngredientsSectionProps {
  t: TranslationDict;
}

type GardenCategory = "all" | "flowers" | "leaves" | "seeds" | "roots" | "dew";

export function IngredientsSection({ t }: IngredientsSectionProps) {
  const [visible, setVisible] = useState(false);
  const [viewMode, setViewMode] = useState<"garden" | "grid">("garden");
  const [selectedCategory, setSelectedCategory] = useState<GardenCategory>("flowers");
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const isEn = t.lang === "en";

  const visualMetadata = [
    { icon: Droplet, color: "#1B7D5A", bg: "rgba(27,125,90,0.07)", category: "dew" }, // Aloe Vera
    { icon: Shield, color: "#8B1C3F", bg: "rgba(139,28,63,0.07)", category: "seeds" }, // Ratanjyot
    { icon: Sparkles, color: "#C8A96A", bg: "rgba(200,169,106,0.07)", category: "dew" }, // Vitamin E
    { icon: Sprout, color: "#2E5B1C", bg: "rgba(46,91,28,0.07)", category: "leaves" }, // Tulsi
    { icon: Hexagon, color: "#8C7A5C", bg: "rgba(140,122,92,0.07)", category: "roots" }, // Arjun
    { icon: Flower, color: "#1C4E5B", bg: "rgba(28,78,91,0.07)", category: "leaves" }, // Bhringraj
    { icon: Leaf, color: "#4F7D1B", bg: "rgba(79,125,27,0.07)", category: "leaves" }, // Curry Leaves
    { icon: Sparkle, color: "#6B8E23", bg: "rgba(107,142,35,0.07)", category: "seeds" }, // Amla
    { icon: Flower, color: "#C71585", bg: "rgba(199,21,133,0.07)", category: "flowers" }, // Hibiscus
  ];

  const mergedIngredients = t.ingredients.list.map((ing: any, idx: number) => {
    const meta = visualMetadata[idx] || visualMetadata[0];
    return {
      ...ing,
      ...meta,
    };
  });

  // Category Translation Mapping
  const categories = {
    all: { labelEn: "All Ingredients", labelMr: "सर्व घटक", icon: Leaf, color: "#2E5B1C" },
    flowers: { labelEn: "Flowers & Blooms", labelMr: "फुले आणि कळ्या", icon: Flower, color: "#C71585" },
    leaves: { labelEn: "Leaves & Herbs", labelMr: "पाने आणि वनस्पती", icon: Leaf, color: "#4F7D1B" },
    seeds: { labelEn: "Seeds & Fruits", labelMr: "बिया आणि फळे", icon: Sprout, color: "#6B8E23" },
    roots: { labelEn: "Bark & Roots", labelMr: "साल आणि मुळे", icon: Hexagon, color: "#8C7A5C" },
    dew: { labelEn: "Nourishing Dew", labelMr: "पोषक दव (तेल/जीवनसत्त्वे)", icon: Droplet, color: "#1B7D5A" },
  };

  const filteredIngredients = selectedCategory === "all" 
    ? mergedIngredients 
    : mergedIngredients.filter(ing => ing.category === selectedCategory);

  return (
    <section
      ref={ref}
      style={{
        background: "linear-gradient(180deg, #f1f8eb 0%, #FFF8F0 100%)",
        padding: "100px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative background text */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "200px",
          opacity: 0.02,
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 800,
          color: "#2E5B1C",
          whiteSpace: "nowrap",
          pointerEvents: "none",
        }}
      >
        {isEn ? "HERBAL" : "हर्बल"}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-8">
          <p
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              color: "#C8A96A",
              letterSpacing: "3px",
              textTransform: "uppercase",
              marginBottom: "12px",
            }}
          >
            {t.ingredients.tagline}
          </p>
          <h2
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 4vw, 44px)",
              color: "#2E5B1C",
              marginBottom: "16px",
            }}
          >
            {t.ingredients.title}
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "16px",
              color: "#666",
              maxWidth: "500px",
              margin: "0 auto 24px",
              lineHeight: 1.7,
            }}
          >
            {t.ingredients.desc}
          </p>

          {/* View Toggle */}
          <div className="inline-flex p-1 bg-[#2E5B1C]/5 rounded-2xl border border-[#2E5B1C]/10 mb-12">
            <button
              onClick={() => setViewMode("garden")}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewMode === "garden"
                  ? "bg-[#2E5B1C] text-white shadow-md"
                  : "text-[#2E5B1C] hover:bg-[#2E5B1C]/5"
              }`}
            >
              {isEn ? "🌿 Interactive Garden" : "🌿 परस्परसंवादी बाग"}
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-[#2E5B1C] text-white shadow-md"
                  : "text-[#2E5B1C] hover:bg-[#2E5B1C]/5"
              }`}
            >
              {isEn ? "📋 Classic Grid" : "📋 क्लासिक ग्रिड"}
            </button>
          </div>
        </div>

        {/* View Layouts */}
        <AnimatePresence mode="wait">
          {viewMode === "grid" ? (
            /* Classic Grid View */
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-6"
            >
              {mergedIngredients.map((ing: any, i: number) => (
                <div
                  key={ing.name}
                  style={{
                    background: "#fff",
                    borderRadius: "20px",
                    padding: "24px 20px",
                    border: "1px solid rgba(79,125,27,0.08)",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                    textAlign: "center",
                    transition: "all 0.3s ease",
                    cursor: "default",
                    height: "100%",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.transform = "translateY(-6px) scale(1.02)";
                    el.style.boxShadow = `0 16px 40px ${ing.color}22`;
                    el.style.borderColor = ing.color + "40";
                    el.style.background = ing.bg;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.transform = "translateY(0) scale(1)";
                    el.style.boxShadow = "0 2px 12px rgba(0,0,0,0.04)";
                    el.style.borderColor = "rgba(79,125,27,0.08)";
                    el.style.background = "#fff";
                  }}
                >
                  <div
                    style={{
                      width: "64px",
                      height: "64px",
                      borderRadius: "50%",
                      background: ing.bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: ing.color,
                      margin: "0 auto 14px",
                    }}
                  >
                    {(() => {
                      const IconComponent = ing.icon;
                      return <IconComponent size={28} strokeWidth={1.8} />;
                    })()}
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 700,
                      fontSize: "16px",
                      color: ing.color,
                      marginBottom: "8px",
                    }}
                  >
                    {ing.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "12px",
                      color: "#777",
                      lineHeight: 1.6,
                    }}
                  >
                    {ing.benefit}
                  </p>
                </div>
              ))}
            </motion.div>
          ) : (
            /* Interactive Herbal Garden Map View */
            <motion.div
              key="garden-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col lg:flex-row gap-10 items-center justify-center bg-white/80 backdrop-blur-md rounded-[32px] p-6 md:p-10 border border-[#2E5B1C]/10 shadow-xl"
            >
              {/* Left Side: Botanical Plant Diagram */}
              <div className="w-full lg:w-1/2 flex items-center justify-center py-6">
                <div className="relative w-full max-w-[290px] sm:max-w-[340px] h-[310px] sm:h-[360px] flex items-center justify-center select-none">
                  
                  {/* Stem Line */}
                  <div className="absolute bottom-0 w-[4px] h-[85%] bg-[#2E5B1C]/20 rounded-full" />
                  
                  {/* Roots lines (Base) */}
                  <div className="absolute bottom-0 w-24 h-[4px] bg-[#8C7A5C]/20 rounded-full" />
                  <div className="absolute bottom-1 w-16 h-[2px] bg-[#8C7A5C]/15 rounded-full" />

                  {/* Hotspot: Flowers & Blooms (Top) */}
                  <div 
                    onClick={() => setSelectedCategory("flowers")}
                    style={{ top: "10%", left: "50%", transform: "translate(-50%, -50%)" }}
                    className="absolute cursor-pointer group flex flex-col items-center z-10"
                  >
                    <div 
                      style={{ 
                        borderColor: selectedCategory === "flowers" ? "#C71585" : "transparent",
                        boxShadow: selectedCategory === "flowers" ? "0 0 15px rgba(199,21,133,0.3)" : "none" 
                      }}
                      className="w-12 h-12 rounded-full bg-white border-2 flex items-center justify-center text-[#C71585] transition-all hover:scale-110 shadow-sm"
                    >
                      <Flower size={20} className={selectedCategory === "flowers" ? "animate-pulse" : ""} />
                    </div>
                    <span className="text-[10px] font-bold text-[#C71585] mt-1.5 bg-white/90 px-2.5 py-0.5 rounded-full border border-[#C71585]/10 shadow-3xs">
                      {isEn ? categories.flowers.labelEn : categories.flowers.labelMr}
                    </span>
                  </div>

                  {/* Hotspot: Leaves & Herbs (Left-Middle) */}
                  <div 
                    onClick={() => setSelectedCategory("leaves")}
                    style={{ top: "32%", left: "18%", transform: "translate(-50%, -50%)" }}
                    className="absolute cursor-pointer group flex flex-col items-center z-10"
                  >
                    {/* Branch line */}
                    <div className="absolute top-6 left-6 w-12 h-[2px] bg-[#2E5B1C]/25 -rotate-[30deg] origin-top-left pointer-events-none" />
                    <div 
                      style={{ 
                        borderColor: selectedCategory === "leaves" ? "#4F7D1B" : "transparent",
                        boxShadow: selectedCategory === "leaves" ? "0 0 15px rgba(79,125,27,0.3)" : "none" 
                      }}
                      className="w-12 h-12 rounded-full bg-white border-2 flex items-center justify-center text-[#4F7D1B] transition-all hover:scale-110 shadow-sm"
                    >
                      <Leaf size={20} className={selectedCategory === "leaves" ? "animate-pulse" : ""} />
                    </div>
                    <span className="text-[10px] font-bold text-[#4F7D1B] mt-1.5 bg-white/90 px-2.5 py-0.5 rounded-full border border-[#4F7D1B]/10 shadow-3xs">
                      {isEn ? categories.leaves.labelEn : categories.leaves.labelMr}
                    </span>
                  </div>

                  {/* Hotspot: Seeds & Fruits (Right-Middle) */}
                  <div 
                    onClick={() => setSelectedCategory("seeds")}
                    style={{ top: "32%", left: "82%", transform: "translate(-50%, -50%)" }}
                    className="absolute cursor-pointer group flex flex-col items-center z-10"
                  >
                    {/* Branch line */}
                    <div className="absolute top-6 right-6 w-12 h-[2px] bg-[#2E5B1C]/25 rotate-[30deg] origin-top-right pointer-events-none" />
                    <div 
                      style={{ 
                        borderColor: selectedCategory === "seeds" ? "#6B8E23" : "transparent",
                        boxShadow: selectedCategory === "seeds" ? "0 0 15px rgba(107,142,35,0.3)" : "none" 
                      }}
                      className="w-12 h-12 rounded-full bg-white border-2 flex items-center justify-center text-[#6B8E23] transition-all hover:scale-110 shadow-sm"
                    >
                      <Sprout size={20} className={selectedCategory === "seeds" ? "animate-pulse" : ""} />
                    </div>
                    <span className="text-[10px] font-bold text-[#6B8E23] mt-1.5 bg-white/90 px-2.5 py-0.5 rounded-full border border-[#6B8E23]/10 shadow-3xs">
                      {isEn ? categories.seeds.labelEn : categories.seeds.labelMr}
                    </span>
                  </div>

                  {/* Hotspot: Nourishing Dew (Left-Lower) */}
                  <div 
                    onClick={() => setSelectedCategory("dew")}
                    style={{ top: "60%", left: "24%", transform: "translate(-50%, -50%)" }}
                    className="absolute cursor-pointer group flex flex-col items-center z-10"
                  >
                    {/* Branch line */}
                    <div className="absolute top-6 left-6 w-10 h-[2px] bg-[#2E5B1C]/25 -rotate-[15deg] origin-top-left pointer-events-none" />
                    <div 
                      style={{ 
                        borderColor: selectedCategory === "dew" ? "#1B7D5A" : "transparent",
                        boxShadow: selectedCategory === "dew" ? "0 0 15px rgba(27,125,90,0.3)" : "none" 
                      }}
                      className="w-12 h-12 rounded-full bg-white border-2 flex items-center justify-center text-[#1B7D5A] transition-all hover:scale-110 shadow-sm"
                    >
                      <Droplet size={20} className={selectedCategory === "dew" ? "animate-pulse" : ""} />
                    </div>
                    <span className="text-[10px] font-bold text-[#1B7D5A] mt-1.5 bg-white/90 px-2.5 py-0.5 rounded-full border border-[#1B7D5A]/10 shadow-3xs">
                      {isEn ? categories.dew.labelEn : categories.dew.labelMr}
                    </span>
                  </div>

                  {/* Hotspot: Bark & Roots (Bottom) */}
                  <div 
                    onClick={() => setSelectedCategory("roots")}
                    style={{ top: "78%", left: "70%", transform: "translate(-50%, -50%)" }}
                    className="absolute cursor-pointer group flex flex-col items-center z-10"
                  >
                    {/* Branch line */}
                    <div className="absolute top-6 left-0 w-8 h-[2px] bg-[#2E5B1C]/25 rotate-[15deg] origin-top-left pointer-events-none" />
                    <div 
                      style={{ 
                        borderColor: selectedCategory === "roots" ? "#8C7A5C" : "transparent",
                        boxShadow: selectedCategory === "roots" ? "0 0 15px rgba(140,122,92,0.3)" : "none" 
                      }}
                      className="w-12 h-12 rounded-full bg-white border-2 flex items-center justify-center text-[#8C7A5C] transition-all hover:scale-110 shadow-sm"
                    >
                      <Hexagon size={20} className={selectedCategory === "roots" ? "animate-pulse" : ""} />
                    </div>
                    <span className="text-[10px] font-bold text-[#8C7A5C] mt-1.5 bg-white/90 px-2.5 py-0.5 rounded-full border border-[#8C7A5C]/10 shadow-3xs">
                      {isEn ? categories.roots.labelEn : categories.roots.labelMr}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Side: Category Detail Panel */}
              <div className="w-full lg:w-1/2 min-h-[340px] flex flex-col justify-between">
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div 
                      style={{ backgroundColor: categories[selectedCategory].color + "12", color: categories[selectedCategory].color }}
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                    >
                      {(() => {
                        const Icon = categories[selectedCategory].icon;
                        return <Icon size={20} />;
                      })()}
                    </div>
                    <h3 
                      style={{ color: categories[selectedCategory].color }}
                      className="font-serif font-bold text-xl"
                    >
                      {isEn ? categories[selectedCategory].labelEn : categories[selectedCategory].labelMr}
                    </h3>
                  </div>

                  {/* Ingredients Cards in Category */}
                  <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                      {filteredIngredients.map((ing) => (
                        <motion.div
                          key={ing.name}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ type: "spring", duration: 0.4 }}
                          style={{
                            background: "linear-gradient(135deg, #ffffff 0%, " + ing.bg + " 100%)",
                            borderLeft: `4px solid ${ing.color}`,
                          }}
                          className="p-4 rounded-2xl border border-stone-100 shadow-3xs flex items-start gap-3.5"
                        >
                          <div 
                            style={{ color: ing.color, backgroundColor: "#fff" }}
                            className="w-8 h-8 rounded-full flex items-center justify-center shadow-3xs flex-shrink-0 mt-0.5"
                          >
                            {(() => {
                              const Icon = ing.icon;
                              return <Icon size={16} />;
                            })()}
                          </div>
                          <div className="min-w-0">
                            <h4 style={{ color: ing.color }} className="font-bold text-sm mb-1">{ing.name}</h4>
                            <p className="text-xs text-stone-600 leading-relaxed">{ing.benefit}</p>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-8 text-[11px] text-stone-400 italic bg-[#FFF8F0] p-3 rounded-xl border border-stone-200/40">
                  {isEn 
                    ? "* Click on different parts of the plant diagram to explore other botanical ingredients."
                    : "* इतर वनस्पतीजन्य घटकांचा शोध घेण्यासाठी वनस्पतीच्या विविध भागांवर क्लिक करा."}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
