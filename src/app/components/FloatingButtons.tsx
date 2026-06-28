import { useState, useEffect } from "react";
import { MessageCircle, Phone, ChevronUp } from "lucide-react";

export function FloatingButtons() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [tooltip, setTooltip] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const btnBase: React.CSSProperties = {
    width: "52px",
    height: "52px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    border: "none",
    boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
    transition: "transform 0.2s, box-shadow 0.2s",
    position: "relative",
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "28px",
        right: "24px",
        zIndex: 999,
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        alignItems: "center",
      }}
    >
      {/* Back to Top */}
      {showBackToTop && (
        <div style={{ position: "relative" }}>
          {tooltip === "top" && (
            <div
              style={{
                position: "absolute",
                right: "60px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "#222",
                color: "#fff",
                fontFamily: "'Inter',sans-serif",
                fontSize: "11px",
                padding: "4px 10px",
                borderRadius: "6px",
                whiteSpace: "nowrap",
              }}
            >
              Back to Top
            </div>
          )}
          <button
            onClick={scrollToTop}
            onMouseEnter={(e) => {
              setTooltip("top");
              (e.currentTarget as HTMLElement).style.transform = "scale(1.1)";
            }}
            onMouseLeave={(e) => {
              setTooltip(null);
              (e.currentTarget as HTMLElement).style.transform = "scale(1)";
            }}
            style={{
              ...btnBase,
              background: "linear-gradient(135deg, #C8A96A, #C98A73)",
              color: "#fff",
            }}
          >
            <ChevronUp size={22} />
          </button>
        </div>
      )}

      {/* Call */}
      <div style={{ position: "relative" }}>
        {tooltip === "call" && (
          <div
            style={{
              position: "absolute",
              right: "60px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "#222",
              color: "#fff",
              fontFamily: "'Inter',sans-serif",
              fontSize: "11px",
              padding: "4px 10px",
              borderRadius: "6px",
              whiteSpace: "nowrap",
            }}
          >
            Call Us
          </div>
        )}
        <a
          href="tel:+918108005539"
          onMouseEnter={() => setTooltip("call")}
          onMouseLeave={() => setTooltip(null)}
          style={{
            ...btnBase,
            background: "linear-gradient(135deg, #4F7D1B, #2E5B1C)",
            color: "#fff",
            textDecoration: "none",
          }}
        >
          <Phone size={22} />
        </a>
      </div>

      {/* WhatsApp */}
      <div style={{ position: "relative" }}>
        {tooltip === "wa" && (
          <div
            style={{
              position: "absolute",
              right: "60px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "#222",
              color: "#fff",
              fontFamily: "'Inter',sans-serif",
              fontSize: "11px",
              padding: "4px 10px",
              borderRadius: "6px",
              whiteSpace: "nowrap",
            }}
          >
            Chat on WhatsApp
          </div>
        )}
        <a
          href="https://wa.me/918108005539"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setTooltip("wa")}
          onMouseLeave={() => setTooltip(null)}
          style={{
            ...btnBase,
            width: "60px",
            height: "60px",
            background: "#25D366",
            color: "#fff",
            textDecoration: "none",
            boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
          }}
        >
          <MessageCircle size={26} />
          {/* Pulse ring */}
          <span
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "2px solid #25D366",
              animation: "pulse 2s infinite",
            }}
          />
        </a>
      </div>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(1.6); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
