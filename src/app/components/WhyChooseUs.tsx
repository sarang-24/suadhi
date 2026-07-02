import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Leaf, Star, ShieldCheck, Recycle, Award, Sprout } from "lucide-react";
import { TranslationDict } from "../utils/translations";

interface WhyChooseUsProps {
  t: TranslationDict;
}

export function WhyChooseUs({ t }: WhyChooseUsProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const isEn = t.lang === "en";

  const iconMetadata = [
    { icon: Leaf, color: "#4F7D1B", bg: "rgba(79,125,27,0.06)", subtitle: isEn ? "Natural Ingredients" : "नैसर्गिक घटक" },
    { icon: Star, color: "#C8A96A", bg: "rgba(200,169,106,0.08)", subtitle: isEn ? "Premium Quality" : "प्रीमियम गुणवत्ता" },
    { icon: ShieldCheck, color: "#2E5B1C", bg: "rgba(46,91,28,0.06)", subtitle: isEn ? "Safe and Gentle" : "सुरक्षित आणि सौम्य" },
    { icon: Recycle, color: "#A9745B", bg: "rgba(169,116,91,0.08)", subtitle: isEn ? "Sustainable Packaging" : "शाश्वत पॅकेजिंग" },
    { icon: Award, color: "#2E5B1C", bg: "rgba(46,91,28,0.06)", subtitle: isEn ? "Ancient Wisdom" : "प्राचीन ज्ञान" },
    { icon: Sprout, color: "#4F7D1B", bg: "rgba(79,125,27,0.06)", subtitle: isEn ? "Suitable for Regular Use" : "नियमित वापरासाठी योग्य" },
  ];

  const mergedFeatures = t.whyUs.list.map((f: any, idx: number) => {
    const meta = iconMetadata[idx] || iconMetadata[0];
    return {
      ...f,
      ...meta,
    };
  });

  return (
    <section
      ref={ref}
      style={{
        background: "linear-gradient(180deg, #FFF8F0 0%, #f1f8eb 100%)",
        padding: "100px 0",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Decorative leaf backgrounds */}
      <div className="absolute top-10 left-[-5%] opacity-[0.03] text-[#4F7D1B] pointer-events-none rotate-[20deg] hidden md:block">
        <Leaf size={220} strokeWidth={0.5} />
      </div>
      <div className="absolute bottom-10 right-[-5%] opacity-[0.03] text-[#4F7D1B] pointer-events-none rotate-[-45deg] hidden md:block">
        <Leaf size={240} strokeWidth={0.5} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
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
            {t.whyUs.tagline}
          </p>
          <h2
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 4vw, 44px)",
              color: "#2E5B1C",
              marginBottom: "8px",
            }}
          >
            {t.whyUs.title}
          </h2>
          <div className="flex items-center justify-center gap-1.5 mb-6 text-[#4F7D1B]/30">
            <div className="h-[1px] w-12 bg-current" />
            <Leaf size={16} className="text-[#C8A96A]" />
            <div className="h-[1px] w-12 bg-current" />
          </div>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "16px",
              color: "#666",
              maxWidth: "500px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            {isEn
              ? "We blend the best of Ayurvedic tradition with modern quality standards to give you nature's finest care."
              : "निसर्गाची सर्वोत्तम काळजी देण्यासाठी आम्ही आयुर्वेदिक परंपरेचे आधुनिक दर्जाच्या मानकांशी उत्तम मिश्रण करतो."}
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mergedFeatures.map((f: any, i: number) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.1 }}
            >
              <div
                style={{
                  background: "#fff",
                  border: "1px solid rgba(79,125,27,0.08)",
                  borderRadius: "24px",
                  padding: "32px 28px",
                  height: "100%",
                  boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
                  transition: "all 0.3s ease",
                  cursor: "default",
                }}
                className="hover:scale-[1.03] hover:shadow-lg"
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.transform = "translateY(-8px)";
                  el.style.boxShadow = `0 16px 48px rgba(79,125,27,0.10)`;
                  el.style.borderColor = f.color + "40";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)";
                  el.style.borderColor = "rgba(79,125,27,0.08)";
                }}
              >
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "18px",
                    background: f.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: f.color,
                    marginBottom: "20px",
                  }}
                >
                  {(() => {
                    const IconComponent = f.icon;
                    return <IconComponent size={28} strokeWidth={1.8} />;
                  })()}
                </div>
                <h3
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 700,
                    fontSize: "18px",
                    color: f.color,
                    marginBottom: "4px",
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "#C8A96A",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    marginBottom: "12px",
                  }}
                >
                  {f.subtitle}
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "14px",
                    color: "#666",
                    lineHeight: 1.7,
                  }}
                >
                  {f.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
