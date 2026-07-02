import { useState } from "react";
import { motion } from "motion/react";
import { Leaf, Play, Check } from "lucide-react";
import { TranslationDict } from "../utils/translations";

interface VideoShowcaseProps {
  lang: "en" | "mr";
  t: TranslationDict;
}

export function VideoShowcase({ lang, t }: VideoShowcaseProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const oilBullets = lang === "mr"
    ? ["भृंगराज आणि आवळा मिश्रण", "केस गळती नैसर्गिकरित्या कमी करते", "मुळे खोलवर मजबूत करते"]
    : ["Bhringraj & Amla Infusion", "Reduces hair fall naturally", "Deeply strengthens roots"];

  const rangeBullets = lang === "mr"
    ? ["३-चरण काळजी प्रणाली", "केस आणि त्वचा सेंद्रिय निगा", "केमिकल-मुक्त फॉर्म्युलेशन"]
    : ["3-Step Complete Care System", "Hair & Skin Organic Care", "Chemical-Free Formulations"];

  return (
    <section
      id="videos"
      style={{
        background: "#FFF8F0",
        padding: "100px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative Background Elements */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "-5%",
          opacity: 0.05,
          color: "#4F7D1B",
          pointerEvents: "none",
          transform: "rotate(-15deg)",
        }}
      >
        <Leaf size={200} strokeWidth={1} />
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "-5%",
          opacity: 0.05,
          color: "#C8A96A",
          pointerEvents: "none",
          transform: "rotate(30deg)",
        }}
      >
        <Leaf size={180} strokeWidth={1} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              color: "#C8A96A",
              letterSpacing: "3px",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            {t.videos.tagline}
          </p>
          <h2
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 4vw, 42px)",
              color: "#2E5B1C",
              lineHeight: 1.2,
              marginBottom: "8px",
            }}
          >
            {t.videos.title}
          </h2>
          <div className="flex items-center justify-center gap-1.5 mb-6 text-[#4F7D1B]/30">
            <div className="h-[1px] w-12 bg-current" />
            <Leaf size={16} className="text-[#C8A96A]" />
            <div className="h-[1px] w-12 bg-current" />
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Card 1: SuAadi Herbal Hair Oil (Language Dynamic) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
              background: "rgba(255, 255, 255, 0.7)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(79, 125, 27, 0.12)",
              borderRadius: "24px",
              padding: "24px",
              boxShadow: hoveredCard === 1 
                ? "0 20px 45px rgba(79, 125, 27, 0.14)" 
                : "0 10px 30px rgba(79, 125, 27, 0.06)",
              transform: hoveredCard === 1 ? "translateY(-6px)" : "translateY(0)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={() => setHoveredCard(1)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Video Container */}
            <div
              style={{
                position: "relative",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
                marginBottom: "24px",
                background: "#000",
              }}
            >
              {/* Badge */}
              <div
                style={{
                  position: "absolute",
                  top: "16px",
                  left: "16px",
                  zIndex: 10,
                  background: "linear-gradient(135deg, #4F7D1B, #2E5B1C)",
                  color: "#fff",
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  padding: "4px 12px",
                  borderRadius: "20px",
                  letterSpacing: "0.5px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                }}
              >
                {t.videos.oilBadge}
              </div>

              {/* Video Player */}
              <video
                key={lang === "mr" ? "oil-mr" : "oil-en"}
                controls
                playsInline
                preload="metadata"
                style={{
                  width: "100%",
                  aspectRatio: "16/9",
                  display: "block",
                  objectFit: "cover",
                }}
              >
                <source
                  src={lang === "mr" ? "/videos/herbal_oil_marathi.mp4" : "/videos/herbal_oil_english.mp4"}
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Info details */}
            <h3
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: "22px",
                color: "#2E5B1C",
                marginBottom: "10px",
              }}
            >
              {t.videos.oilTitle}
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                color: "#555",
                lineHeight: 1.6,
                marginBottom: "20px",
                minHeight: "70px",
              }}
            >
              {t.videos.oilDesc}
            </p>

            {/* Bullets */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {oilBullets.map((bullet, idx) => (
                <div key={idx} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div
                    style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: "rgba(79, 125, 27, 0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#4F7D1B",
                      flexShrink: 0,
                    }}
                  >
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "14px",
                      color: "#444",
                      fontWeight: 500,
                    }}
                  >
                    {bullet}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: 3 Products Showcase (Shampoo, Oil, Body wash) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            style={{
              background: "rgba(255, 255, 255, 0.7)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(79, 125, 27, 0.12)",
              borderRadius: "24px",
              padding: "24px",
              boxShadow: hoveredCard === 2 
                ? "0 20px 45px rgba(79, 125, 27, 0.14)" 
                : "0 10px 30px rgba(79, 125, 27, 0.06)",
              transform: hoveredCard === 2 ? "translateY(-6px)" : "translateY(0)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={() => setHoveredCard(2)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Video Container */}
            <div
              style={{
                position: "relative",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
                marginBottom: "24px",
                background: "#000",
              }}
            >
              {/* Badge */}
              <div
                style={{
                  position: "absolute",
                  top: "16px",
                  left: "16px",
                  zIndex: 10,
                  background: "linear-gradient(135deg, #C8A96A, #A9745B)",
                  color: "#fff",
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  padding: "4px 12px",
                  borderRadius: "20px",
                  letterSpacing: "0.5px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                }}
              >
                {t.videos.rangeBadge}
              </div>

              {/* Video Player */}
              <video
                controls
                playsInline
                preload="metadata"
                style={{
                  width: "100%",
                  aspectRatio: "16/9",
                  display: "block",
                  objectFit: "cover",
                }}
              >
                <source src="/videos/about_shampoo_oil_body_wash.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Info details */}
            <h3
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: "22px",
                color: "#2E5B1C",
                marginBottom: "10px",
              }}
            >
              {t.videos.rangeTitle}
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                color: "#555",
                lineHeight: 1.6,
                marginBottom: "20px",
                minHeight: "70px",
              }}
            >
              {t.videos.rangeDesc}
            </p>

            {/* Bullets */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {rangeBullets.map((bullet, idx) => (
                <div key={idx} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div
                    style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: "rgba(200, 169, 106, 0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#A9745B",
                      flexShrink: 0,
                    }}
                  >
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "14px",
                      color: "#444",
                      fontWeight: 500,
                    }}
                  >
                    {bullet}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
