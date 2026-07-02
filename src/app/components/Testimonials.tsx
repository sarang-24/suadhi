import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Star, Quote, Leaf } from "lucide-react";
import { TranslationDict } from "../utils/translations";

interface TestimonialsProps {
  t: TranslationDict;
  isTeaser?: boolean;
  onViewAllClick?: () => void;
}

const getInitials = (name: string) => {
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

export function Testimonials({ t, isTeaser, onViewAllClick }: TestimonialsProps) {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  const list = t.testimonials.list;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % list.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [list.length]);

  const prev = () => setCurrent((c) => (c - 1 + list.length) % list.length);
  const next = () => setCurrent((c) => (c + 1) % list.length);

  return (
    <section
      id="reviews"
      ref={ref}
      style={{ background: "#FFF8F0", padding: "100px 0", position: "relative", overflow: "hidden" }}
    >
      {/* Decorative leaf backgrounds */}
      <div className="absolute top-10 left-[-5%] opacity-[0.03] text-[#4F7D1B] pointer-events-none rotate-[45deg] hidden md:block">
        <Leaf size={220} strokeWidth={0.5} />
      </div>
      <div className="absolute bottom-10 right-[-5%] opacity-[0.03] text-[#4F7D1B] pointer-events-none rotate-[-15deg] hidden md:block">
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
            {t.testimonials.tagline}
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
            {t.testimonials.title}
          </h2>
          <div className="flex items-center justify-center gap-1.5 mb-6 text-[#4F7D1B]/30">
            <div className="h-[1px] w-12 bg-current" />
            <Leaf size={16} className="text-[#C8A96A]" />
            <div className="h-[1px] w-12 bg-current" />
          </div>
        </div>

        {/* Testimonial Slider */}
        <div style={{ position: "relative", maxWidth: "800px", margin: "0 auto" }}>
          <AnimatePresence mode="wait">
            {list.length > 0 && (
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                {(() => {
                  const reviewItem = list[current];
                  return (
                    <div
                      style={{
                        background: "rgba(255,255,255,0.85)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(79,125,27,0.12)",
                        borderRadius: "28px",
                        padding: "48px 40px",
                        boxShadow: "0 8px 40px rgba(79,125,27,0.06), 0 2px 12px rgba(0,0,0,0.04)",
                        position: "relative",
                        textAlign: "center",
                      }}
                    >
                      {/* Quote icon */}
                      <div
                        style={{
                          position: "absolute",
                          top: "24px",
                          left: "32px",
                          color: "#C8A96A",
                          opacity: 0.3,
                        }}
                      >
                        <Quote size={48} />
                      </div>

                      {/* Stars */}
                      <div className="flex justify-center gap-1 mb-6">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={20} fill="#C8A96A" color="#C8A96A" />
                        ))}
                      </div>

                      {/* Review */}
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "17px",
                          color: "#444",
                          lineHeight: 1.8,
                          fontStyle: "italic",
                          marginBottom: "32px",
                        }}
                      >
                        "{reviewItem.comment}"
                      </p>

                      {/* Customer info */}
                      <div className="flex items-center justify-center gap-4">
                        <div
                          style={{
                            width: "56px",
                            height: "56px",
                            borderRadius: "50%",
                            background: "linear-gradient(135deg, #4F7D1B, #2E5B1C)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#fff",
                            fontFamily: "'Poppins', sans-serif",
                            fontWeight: 700,
                            fontSize: "18px",
                            border: "3px solid #C8A96A",
                            boxShadow: "0 4px 12px rgba(79,125,27,0.15)",
                            flexShrink: 0,
                          }}
                        >
                          {getInitials(reviewItem.name)}
                        </div>
                        <div style={{ textAlign: "left" }}>
                          <div
                            style={{
                              fontFamily: "'Poppins', sans-serif",
                              fontWeight: 700,
                              fontSize: "16px",
                              color: "#2E5B1C",
                            }}
                          >
                            {reviewItem.name}
                          </div>
                          <div
                            style={{
                              fontFamily: "'Inter', sans-serif",
                              fontSize: "13px",
                              color: "#888",
                            }}
                          >
                            {`${reviewItem.role} · ${reviewItem.location} · ${reviewItem.date}`}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={prev}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "#fff",
                border: "1px solid rgba(79,125,27,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "#4F7D1B",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#4F7D1B";
                (e.currentTarget as HTMLElement).style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#fff";
                (e.currentTarget as HTMLElement).style.color = "#4F7D1B";
              }}
            >
              <ChevronLeft size={20} />
            </button>

            {/* Modern Progress Line & Page Counter */}
            <div className="flex items-center gap-4 px-2">
              {/* Progress Line */}
              <div 
                style={{ 
                  width: "80px", 
                  height: "3px", 
                  backgroundColor: "rgba(79, 125, 27, 0.1)", 
                  borderRadius: "2px", 
                  overflow: "hidden", 
                  position: "relative" 
                }}
              >
                <div 
                  style={{ 
                    position: "absolute", 
                    left: 0, 
                    top: 0, 
                    height: "100%", 
                    width: `${((current + 1) / list.length) * 100}%`, 
                    backgroundColor: "#4F7D1B",
                    transition: "width 0.3s ease" 
                  }} 
                />
              </div>
              
              {/* Page Fraction Counter */}
              <div 
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#2E5B1C",
                  letterSpacing: "1.5px",
                  minWidth: "50px",
                  textAlign: "center",
                }}
              >
                {String(current + 1).padStart(2, '0')} <span style={{ color: '#C8A96A', fontWeight: 300 }}>/</span> {String(list.length).padStart(2, '0')}
              </div>
            </div>

            <button
              onClick={next}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "#4F7D1B",
                border: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "#fff",
                boxShadow: "0 4px 16px rgba(79,125,27,0.3)",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(1.1)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {isTeaser && (
          <div className="text-center mt-12">
            <button
              onClick={onViewAllClick}
              style={{
                background: "transparent",
                color: "#4F7D1B",
                fontFamily: "'Poppins', sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                padding: "12px 30px",
                borderRadius: "50px",
                border: "2px solid #4F7D1B",
                cursor: "pointer",
                transition: "all 0.2s",
                boxShadow: "0 2px 10px rgba(79,125,27,0.05)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#4F7D1B";
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.boxShadow = "0 4px 16px rgba(79,125,27,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#4F7D1B";
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(79,125,27,0.05)";
              }}
              className="hover:scale-102 cursor-pointer"
            >
              {t.lang === "mr" ? "सर्व २९ अभिप्राय वाचा" : "Read All 29 Reviews"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
