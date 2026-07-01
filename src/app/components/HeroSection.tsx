import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, MessageCircle, ShoppingBag, Leaf, Droplet, Sparkles, Hexagon } from "lucide-react";

interface HeroSectionProps {
  t: any;
  onPageChange?: (page: string) => void;
}

export function HeroSection({ t, onPageChange }: HeroSectionProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id: string) => {
    const page = id.replace("#", "");
    if (onPageChange) {
      onPageChange(page);
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const bullets = [
    t.benefits.items[0], // Helps Reduce Hair Fall & Strengthens Roots
    t.benefits.items[1], // Enriched with Natural & Ayurvedic Herbs
    t.benefits.items[3], // Suitable for Daily Use
  ];

  const floatingItems = [
    { label: t.ingredients.list[0].name, icon: Leaf, x: "8%", y: "15%", delay: 0 },
    { label: t.ingredients.list[1].name, icon: Leaf, x: "85%", y: "10%", delay: 0.4 },
    { label: t.ingredients.list[2].name, icon: Droplet, x: "5%", y: "75%", delay: 0.8 },
    { label: t.ingredients.list[3].name, icon: Sparkles, x: "88%", y: "70%", delay: 0.2 },
    { label: t.ingredients.list[4].name, icon: Hexagon, x: "18%", y: "3%", delay: 0.6 },
  ];

  return (
    <section
      id="home"
      ref={ref}
      style={{
        background: "linear-gradient(160deg, #FFF8F0 0%, #f1f8eb 50%, #FFF8F0 100%)",
        minHeight: "100vh",
        paddingTop: "90px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Video */}
      <motion.video
        autoPlay
        loop
        muted
        playsInline
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.08 }}
        transition={{ duration: 2.5, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <source src="/videos/about_shampoo_oil_body_wash.mp4" type="video/mp4" />
      </motion.video>

      {/* Decorative botanical background */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "55%",
          height: "100%",
          background: "radial-gradient(ellipse at 70% 50%, rgba(79,125,27,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      {/* Leaf decorations */}
      {["top-12 left-12", "bottom-24 left-24", "top-1/3 right-12"].map((pos, i) => (
        <div
          key={i}
          className={`absolute ${pos} opacity-[0.08] pointer-events-none select-none text-[#4F7D1B]`}
          style={{ transform: `rotate(${i * 35}deg)` }}
        >
          <Leaf size={80} strokeWidth={1} />
        </div>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24" style={{ position: "relative", zIndex: 10 }}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                background: "rgba(79,125,27,0.08)",
                border: "1px solid rgba(79,125,27,0.2)",
                borderRadius: "50px",
                padding: "6px 16px",
                marginBottom: "24px",
                color: "#4F7D1B",
              }}
            >
              <Leaf size={12} strokeWidth={2.5} />
              <span
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#4F7D1B",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                {t.hero.tagline}
              </span>
            </div>

            {/* Heading */}
            <h1
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(32px, 4.5vw, 54px)",
                lineHeight: 1.15,
                color: "#2E5B1C",
                marginBottom: "20px",
              }}
            >
              {t.hero.title}
            </h1>

            {/* Subheading */}
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "16px",
                color: "#555",
                lineHeight: 1.75,
                marginBottom: "32px",
                maxWidth: "520px",
              }}
            >
              {t.hero.subtitle}
            </p>

            {/* Bullets */}
            <div className="grid grid-cols-1 gap-3.5 mb-10">
              {bullets.map((b, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div
                    style={{
                      width: "22px",
                      height: "22px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #4F7D1B, #C8A96A)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <span style={{ color: "#fff", fontSize: "11px", fontWeight: "bold" }}>✓</span>
                  </div>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "14px",
                      color: "#333",
                      fontWeight: 500,
                    }}
                  >
                    {b}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo("#products")}
                style={{
                  background: "linear-gradient(135deg, #4F7D1B, #2E5B1C)",
                  color: "#fff",
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  padding: "14px 28px",
                  borderRadius: "50px",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  boxShadow: "0 4px 20px rgba(79,125,27,0.35)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 28px rgba(79,125,27,0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(79,125,27,0.35)";
                }}
              >
                <ShoppingBag size={18} />
                {t.hero.shopNow}
              </button>
              
              <button
                onClick={() => {
                  if (onPageChange) {
                    onPageChange("quiz");
                  }
                }}
                style={{
                  background: "linear-gradient(135deg, #C8A96A, #A9745B)",
                  color: "#fff",
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  padding: "14px 28px",
                  borderRadius: "50px",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  boxShadow: "0 4px 20px rgba(200,169,106,0.3)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 28px rgba(200,169,106,0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(200,169,106,0.3)";
                }}
              >
                <Sparkles size={18} className="text-white animate-pulse" />
                {t.nav.quiz}
              </button>

              <button
                onClick={() => scrollTo("#contact")}
                style={{
                  background: "transparent",
                  color: "#2E5B1C",
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  padding: "14px 28px",
                  borderRadius: "50px",
                  border: "2px solid #4F7D1B",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#4F7D1B";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#2E5B1C";
                }}
              >
                <MessageCircle size={18} />
                {t.hero.contactUs}
              </button>
            </div>
          </motion.div>

          {/* Right — Product Composition */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            style={{ position: "relative", minHeight: "500px" }}
          >
            {/* Background circle */}
            <div
              style={{
                position: "absolute",
                inset: "5%",
                borderRadius: "50%",
                background: "radial-gradient(ellipse, rgba(79,125,27,0.2) 0%, rgba(46,125,50,0.05) 70%)",
                filter: "blur(20px)",
              }}
            />

            {/* Main product image */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "relative",
                zIndex: 2,
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow: "0 30px 80px rgba(79,125,27,0.2), 0 10px 30px rgba(0,0,0,0.08)",
                maxWidth: "420px",
                margin: "0 auto",
                border: "1px solid rgba(79,125,27,0.1)",
                willChange: "transform",
              }}
            >
              <img
                src="/images/all_products.jpg"
                alt="SuAadi Herbal products composition"
                style={{ width: "100%", height: "460px", objectFit: "cover", display: "block" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(79,125,27,0.25) 0%, transparent 60%)",
                }}
              />
            </motion.div>

            {/* Floating herb badges */}
            {floatingItems.map((item, i) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.label}
                  animate={{ y: [0, -8, 0], rotate: [0, 3, -3, 0] }}
                  transition={{
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: item.delay,
                  }}
                  className="hidden md:flex"
                  style={{
                    position: "absolute",
                    left: item.x,
                    top: item.y,
                    zIndex: 3,
                    background: "#ffffff",
                    border: "1px solid rgba(79,125,27,0.25)",
                    borderRadius: "50px",
                    padding: "6px 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    boxShadow: "0 6px 20px rgba(79,125,27,0.1)",
                    willChange: "transform",
                  }}
                >
                  <IconComponent size={12} className="text-[#4F7D1B]" />
                <span
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "#2E5B1C",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.label}
                </span>
              </motion.div>
            ); })}

            {/* Premium badge */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                position: "absolute",
                bottom: "10%",
                right: "-2%",
                zIndex: 4,
                background: "linear-gradient(135deg, #C8A96A, #A9745B)",
                borderRadius: "18px",
                padding: "12px 20px",
                boxShadow: "0 8px 24px rgba(200,169,106,0.35)",
              }}
            >
              <div style={{ color: "#fff", fontSize: "9px", fontFamily: "'Poppins',sans-serif", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px" }}>
                Ayurvedic
              </div>
              <div style={{ color: "#fff", fontSize: "16px", fontFamily: "'Poppins',sans-serif", fontWeight: 700 }}>
                100% Organic
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="flex justify-center pb-8" style={{ position: "relative", zIndex: 10 }}>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ color: "#4F7D1B", cursor: "pointer" }}
          onClick={() => scrollTo("#products")}
        >
          <ChevronDown size={28} />
        </motion.div>
      </div>
    </section>
  );
}
