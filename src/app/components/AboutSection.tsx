import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Leaf, Heart, Award, Trees, Sprout } from "lucide-react";

interface AboutSectionProps {
  t: any;
  isTeaser?: boolean;
  onCtaClick?: () => void;
}

export function AboutSection({ t, isTeaser, onCtaClick }: AboutSectionProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const isEn = t.nav.home === "Home";

  const highlights = [
    { icon: <Leaf size={18} />, text: isEn ? "Handcrafted with care" : "काळजीपूर्वक हस्तनिर्मित" },
    { icon: <Heart size={18} />, text: isEn ? "Made with love & tradition" : "प्रेम आणि परंपरेने बनवलेले" },
    { icon: <Award size={18} />, text: isEn ? "Quality assured & tested" : "गुणवत्ता हमी आणि चाचणी केली" },
  ];

  return (
    <section
      id="about"
      ref={ref}
      style={{ background: "#EAF2E5", padding: "100px 0", position: "relative", overflow: "hidden" }}
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ position: "relative" }}
          >
            <div
              style={{
                position: "absolute",
                top: "-20px",
                left: "-20px",
                width: "80%",
                height: "80%",
                borderRadius: "24px",
                background: "linear-gradient(135deg, rgba(79,125,27,0.12), rgba(200,169,106,0.08))",
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "relative",
                zIndex: 1,
                borderRadius: "24px",
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(79,125,27,0.15)",
              }}
            >
              <img
                src="/images/ayurveda_composition.png"
                alt="Suaadi Herbal natural skincare products"
                style={{ width: "100%", height: "500px", objectFit: "cover", display: "block" }}
              />
            </div>
            {/* Floating experience card */}
            <div
              style={{
                position: "absolute",
                bottom: "30px",
                right: "-20px",
                zIndex: 2,
                background: "linear-gradient(135deg, #4F7D1B, #2E5B1C)",
                borderRadius: "16px",
                padding: "20px 24px",
                boxShadow: "0 8px 32px rgba(79,125,27,0.3)",
                color: "#fff",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "36px" }}>3+</div>
              <div style={{ fontFamily: "'Inter',sans-serif", fontSize: "12px", opacity: 0.9 }}>
                {isEn ? "Years of Excellence" : "उत्कृष्टतेची वर्षे"}
              </div>
            </div>
            {/* Floating leaves decoration */}
            <div style={{ position: "absolute", top: "10px", right: "10px", color: "#4F7D1B", opacity: 0.15 }}>
              <Leaf size={40} strokeWidth={1} />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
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
              {t.about.tagline}
            </p>
            <h2
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(28px, 4vw, 44px)",
                color: "#2E5B1C",
                lineHeight: 1.2,
                marginBottom: "20px",
              }}
            >
              {t.about.title}
            </h2>
            <div
              style={{
                width: "60px",
                height: "4px",
                background: "linear-gradient(135deg, #C8A96A, #A9745B)",
                borderRadius: "2px",
                marginBottom: "24px",
              }}
            />
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "16px",
                color: "#555",
                lineHeight: 1.8,
                marginBottom: "16px",
              }}
            >
              {t.about.desc}
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "15px",
                color: "#777",
                lineHeight: 1.8,
                marginBottom: "32px",
              }}
            >
              {isEn
                ? "Rooted in ancient Ayurvedic wisdom and modern understanding of herbal science, every product we craft is a promise of purity, efficacy, and respect for nature."
                : "प्राचीन आयुर्वेदिक शहाणपण आणि हर्बल विज्ञानाच्या आधुनिक समज मध्ये रुजलेले, आम्ही तयार केलेले प्रत्येक उत्पादन शुद्धता, कार्यक्षमता आणि निसर्गाबद्दल आदर देणारे आहे."}
            </p>

            {/* Highlights */}
            <div className="flex flex-col gap-3 mb-10">
              {highlights.map((h, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      background: "rgba(79,125,27,0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#4F7D1B",
                      flexShrink: 0,
                    }}
                  >
                    {h.icon}
                  </div>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "15px",
                      color: "#333",
                      fontWeight: 500,
                    }}
                  >
                    {h.text}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                if (onCtaClick) {
                  onCtaClick();
                }
              }}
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
                boxShadow: "0 4px 20px rgba(79,125,27,0.3)",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              {isTeaser 
                ? (t.lang === "mr" ? "आमची कथा वाचा" : "Read Our Story") 
                : t.about.readMore} <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
