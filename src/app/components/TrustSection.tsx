import { useEffect, useRef, useState } from "react";
import { Trophy, Smile, Leaf, Sparkles } from "lucide-react";
import { TranslationDict } from "../utils/translations";

interface TrustSectionProps {
  t: TranslationDict;
  lang: "en" | "mr";
}

function useCountUp(target: number, duration: number, started: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, started]);
  return count;
}

function StatCard({ stat, started }: { stat: { value: number; suffix: string; label: string; icon: any }; started: boolean }) {
  const count = useCountUp(stat.value, 1800, started);
  const IconComponent = stat.icon;
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.7)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(79,125,27,0.12)",
        borderRadius: "20px",
        padding: "32px 24px",
        textAlign: "center",
        boxShadow: "0 4px 24px rgba(79,125,27,0.08)",
        transition: "transform 0.3s, box-shadow 0.3s",
      }}
      className="hover:scale-[1.03] hover:shadow-xl"
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform = "translateY(-6px)";
        el.style.boxShadow = "0 12px 40px rgba(79,125,27,0.16)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "0 4px 24px rgba(79,125,27,0.08)";
      }}
    >
      <div style={{ display: "flex", justifyContent: "center", color: "#C8A96A", marginBottom: "14px" }}>
        <IconComponent size={38} strokeWidth={1.5} />
      </div>
      <div
        style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 800,
          fontSize: "48px",
          color: "#4F7D1B",
          lineHeight: 1,
          marginBottom: "8px",
        }}
      >
        {count}{stat.suffix}
      </div>
      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "14px",
          color: "#444",
          fontWeight: 500,
          letterSpacing: "0.5px",
        }}
      >
        {stat.label}
      </div>
    </div>
  );
}

export function TrustSection({ t, lang }: TrustSectionProps) {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: 3, suffix: "+", label: lang === "mr" ? "वर्षांचा अनुभव" : "Years Experience", icon: Trophy },
    { value: 600, suffix: "+", label: lang === "mr" ? "आनंदी ग्राहक" : "Happy Customers", icon: Smile },
    { value: 5, suffix: "", label: lang === "mr" ? "उत्कृष्ट उत्पादने" : "Premium Products", icon: Leaf },
    { value: 100, suffix: "%", label: lang === "mr" ? "नैसर्गिक घटक" : "Natural Ingredients", icon: Sparkles },
  ];

  return (
    <section
      id="stats"
      ref={ref}
      style={{
        background: "linear-gradient(135deg, rgba(21,47,13,0.91) 0%, rgba(46,91,28,0.85) 100%), url('/images/herbal_bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "80px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative circles */}
      {["-top-20 -left-20", "-bottom-20 -right-20"].map((pos, i) => (
        <div
          key={i}
          className={`absolute ${pos} w-64 h-64 rounded-full opacity-10`}
          style={{ background: "#C8A96A" }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              color: "#FFF8F0",
              letterSpacing: "3px",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            {lang === "mr" ? "आमची कामगिरी" : "Our Achievements"}
          </p>
          <h2
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 4vw, 42px)",
              color: "#fff",
            }}
          >
            {lang === "mr" ? "हजारोंचा विश्वास" : "Trusted by Thousands"}
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} started={started} />
          ))}
        </div>
      </div>
    </section>
  );
}
