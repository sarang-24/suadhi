import { useState, useEffect } from "react";
import { MessageCircle, Phone, ChevronUp, X, Leaf, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FloatingButtonsProps {
  lang: "en" | "mr";
}

export function FloatingButtons({ lang }: FloatingButtonsProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [tooltip, setTooltip] = useState<string | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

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
    boxShadow: "0 4px 16px rgba(0,0,0,0.18)",
    transition: "transform 0.2s, box-shadow 0.2s",
    position: "relative",
  };

  const handleQuickAction = (action: string) => {
    setIsChatOpen(false);
    if (action === "quiz") {
      window.dispatchEvent(new CustomEvent("suaadi_go_to_quiz"));
      return;
    }

    let message = "";
    if (action === "oil") {
      message = lang === "mr" 
        ? "नमस्ते! मला सुआदि हर्बल हेअर ऑइल (केसांच्या तेला) बद्दल अधिक माहिती हवी आहे."
        : "Hi! I want to know more about the Suaadi Herbal Hair Oil.";
    } else if (action === "range") {
      message = lang === "mr"
        ? "नमस्ते! मला आपल्या हर्बल हेअर सोप, शॅम्पू आणि बॉडी वॉश बद्दल अधिक माहिती हवी आहे."
        : "Hi! I want to know more about your Hair Soap, Shampoo and Body Wash.";
    } else if (action === "hello") {
      message = lang === "mr"
        ? "नमस्ते सुआदि टीम! फक्त संपर्क साधण्यासाठी संदेश पाठवला आहे."
        : "Hi Suaadi team! Just dropping a message to say hello.";
    }

    const whatsappUrl = `https://wa.me/918108005539?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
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
      {/* WhatsApp Chat Popup */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            style={{
              position: "absolute",
              bottom: "76px",
              right: "0",
              width: "320px",
              borderRadius: "20px",
              background: "#ffffff",
              boxShadow: "0 12px 40px rgba(46, 91, 28, 0.18)",
              border: "1px solid rgba(79, 125, 27, 0.12)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              zIndex: 1000,
            }}
          >
            {/* Header */}
            <div
              style={{
                background: "linear-gradient(135deg, #2E5B1C, #4F7D1B)",
                padding: "16px",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                  }}
                >
                  <Leaf size={16} className="text-[#C8A96A]" />
                  <span
                    style={{
                      position: "absolute",
                      bottom: "0",
                      right: "0",
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      background: "#25D366",
                      border: "2px solid #fff",
                    }}
                  />
                </div>
                <div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: 600 }}>
                    {lang === "mr" ? "सुआदि हर्बल सपोर्ट" : "Suaadi Support"}
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", opacity: 0.8 }}>
                    {lang === "mr" ? "काही मिनिटांत प्रतिसाद" : "Typically replies in minutes"}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#fff",
                  cursor: "pointer",
                  padding: "4px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                className="hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Body */}
            <div
              style={{
                padding: "16px",
                background: "#f4f7f2",
                maxHeight: "300px",
                overflowY: "auto",
              }}
            >
              {/* Bot Message */}
              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "0 16px 16px 16px",
                  padding: "12px 14px",
                  fontSize: "13px",
                  fontFamily: "'Inter', sans-serif",
                  color: "#333",
                  lineHeight: "1.5",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                  marginBottom: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <span style={{ fontWeight: 600, color: "#2E5B1C", fontSize: "11px" }}>Suaadi Support</span>
                <span>
                  {lang === "mr"
                    ? "नमस्ते! 🙏 सुआदि हर्बल डिलाइट्समध्ये आपले स्वागत आहे. आज आम्ही आपल्याला कशी मदत करू शकतो?"
                    : "Namaste! 🙏 Welcome to Suaadi Herbal Delights. How can we help you today?"}
                </span>
              </div>

              {/* Action Prompts */}
              <div
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#777",
                  marginBottom: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                {lang === "mr" ? "चौकशीचा विषय निवडा:" : "Choose an option to chat:"}
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  {
                    id: "oil",
                    text: lang === "mr" ? "हर्बल हेअर ऑइल चौकशी" : "Herbal Hair Oil Inquiry",
                    icon: <Leaf size={14} style={{ color: "#4F7D1B" }} />,
                  },
                  {
                    id: "range",
                    text: lang === "mr" ? "हर्बल शॅम्पू आणि सोप विचारणा" : "Shampoo & Soaps Inquiry",
                    icon: <Leaf size={14} style={{ color: "#A9745B" }} />,
                  },
                  {
                    id: "quiz",
                    text: lang === "mr" ? "आयुर्वेदिक केस व त्वचा क्विझ" : "Take Hair & Skin Quiz",
                    icon: <Sparkles size={14} style={{ color: "#C8A96A" }} />,
                  },
                  {
                    id: "hello",
                    text: lang === "mr" ? "फक्त संपर्क साधण्यासाठी" : "Just want to say Hello",
                    icon: <MessageCircle size={14} style={{ color: "#2E5B1C" }} />,
                  },
                ].map((act) => (
                  <button
                    key={act.id}
                    onClick={() => handleQuickAction(act.id)}
                    style={{
                      background: "#ffffff",
                      border: "1px solid rgba(79, 125, 27, 0.15)",
                      borderRadius: "12px",
                      padding: "10px 14px",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "13px",
                      color: "#2E5B1C",
                      fontWeight: 500,
                      cursor: "pointer",
                      textAlign: "left",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.02)",
                      width: "100%",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.background = "#2E5B1C";
                      el.style.color = "#ffffff";
                      el.style.borderColor = "#2E5B1C";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.background = "#ffffff";
                      el.style.color = "#2E5B1C";
                      el.style.borderColor = "rgba(79, 125, 27, 0.15)";
                    }}
                  >
                    {act.icon}
                    <span>{act.text}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
              {lang === "mr" ? "वर जा" : "Back to Top"}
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
            {lang === "mr" ? "कॉल करा" : "Call Us"}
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

      {/* WhatsApp Button */}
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
            {lang === "mr" ? "व्हाट्सएपवर चॅट करा" : "Chat on WhatsApp"}
          </div>
        )}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          onMouseEnter={() => setTooltip("wa")}
          onMouseLeave={() => setTooltip(null)}
          style={{
            ...btnBase,
            width: "60px",
            height: "60px",
            background: "#25D366",
            color: "#fff",
            boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
          }}
        >
          {isChatOpen ? <X size={26} /> : <MessageCircle size={26} />}
          {/* Pulse ring (only when closed) */}
          {!isChatOpen && (
            <span
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                border: "2px solid #25D366",
                animation: "pulse 2s infinite",
              }}
            />
          )}
        </button>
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
