import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, Sprout, Droplet, Flame, Wind, Sparkles } from "lucide-react";

interface LoadingScreenProps {
  lang: "en" | "mr";
}

export function LoadingScreen({ lang }: LoadingScreenProps) {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Smoothly increment progress to 100% over 1300ms
    const intervalTime = 20; // ms
    const totalDuration = 1300; // ms
    const steps = totalDuration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + increment;
      });
    }, intervalTime);

    // Fade out loader after 1650ms (allowing buffer to see 100% and final message)
    const hideTimer = setTimeout(() => {
      setShow(false);
    }, 1650);

    return () => {
      clearInterval(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Dynamically change sub-texts based on loading milestones
  const getLoaderText = () => {
    if (progress < 25) {
      return lang === "mr" 
        ? "शुद्ध वनस्पती गोळा करत आहे..." 
        : "Sourcing hand-picked herbs...";
    } else if (progress < 50) {
      return lang === "mr" 
        ? "वात, पित्त, कफ संतुलित करत आहे..." 
        : "Balancing Vata, Pitta, Kapha...";
    } else if (progress < 75) {
      return lang === "mr" 
        ? "औषधी घटकांचे मिश्रण तयार करत आहे..." 
        : "Blending botanical extracts...";
    } else {
      return lang === "mr" 
        ? "तुमच्या आरोग्याचे पोषण करत आहे..." 
        : "Nourishing your wellness...";
    }
  };

  // Define floating elements representing Vata, Pitta, Kapha, and earth elements
  const floatingElements = [
    { icon: Wind, color: "#C8A96A", size: 36, x: "10%", y: "15%", delay: 0, label: lang === "mr" ? "वायु" : "Vata" },
    { icon: Flame, color: "#D32F2F", size: 32, x: "85%", y: "12%", delay: 0.3, label: lang === "mr" ? "अग्नि" : "Pitta" },
    { icon: Droplet, color: "#1B7D5A", size: 36, x: "8%", y: "75%", delay: 0.6, label: lang === "mr" ? "जल" : "Kapha" },
    { icon: Sprout, color: "#4F7D1B", size: 38, x: "88%", y: "72%", delay: 0.1, label: lang === "mr" ? "पृथ्वी" : "Earth" },
    { icon: Sparkles, color: "#C8A96A", size: 30, x: "78%", y: "42%", delay: 0.4, label: lang === "mr" ? "आकाश" : "Ether" },
  ];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 w-screen h-screen flex flex-col items-center justify-center z-[99999]"
          style={{
            background: "linear-gradient(135deg, #f4f8f0 0%, #FFF8F0 50%, #fcf7eb 100%)",
            fontFamily: "'Poppins', sans-serif"
          }}
        >
          {/* Subtle floating elemental scene in background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
            {floatingElements.map((el, i) => {
              const ElementIcon = el.icon;
              return (
                <motion.div
                  key={i}
                  animate={{ 
                    y: [0, -16, 0],
                    rotate: [0, 8, -8, 0],
                    opacity: [0.08, 0.15, 0.08]
                  }}
                  transition={{
                    duration: 4.5 + i * 0.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: el.delay,
                  }}
                  style={{
                    position: "absolute",
                    left: el.x,
                    top: el.y,
                    color: el.color,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <ElementIcon size={el.size} strokeWidth={0.8} />
                  <span style={{ fontSize: "9px", opacity: 0.6, fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase" }}>
                    {el.label}
                  </span>
                </motion.div>
              );
            })}

            {/* Custom glowing green/gold ambient aura orbs */}
            <motion.div
              animate={{ 
                scale: [1, 1.25, 0.95, 1.15, 1],
                x: [0, 40, -30, 20, 0],
                y: [0, -50, 30, -20, 0]
              }}
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                position: "absolute",
                top: "5%",
                left: "15%",
                width: "450px",
                height: "450px",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(79,125,27,0.18) 0%, rgba(46,91,28,0.04) 50%, transparent 75%)",
                filter: "blur(40px)",
              }}
            />
            <motion.div
              animate={{ 
                scale: [1, 0.9, 1.2, 1, 0.95],
                x: [0, -30, 40, -10, 0],
                y: [0, 40, -40, 20, 0]
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
              style={{
                position: "absolute",
                bottom: "5%",
                right: "10%",
                width: "500px",
                height: "500px",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(200,169,106,0.15) 0%, rgba(79,125,27,0.08) 50%, transparent 75%)",
                filter: "blur(55px)",
              }}
            />
          </div>

          {/* Centered Mandala & Brand Details */}
          <div className="flex flex-col items-center text-center px-6 relative z-10">
            
            {/* Spinning Mandala Ring Wrapper */}
            <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
              
              {/* Outer Mandala Dashed Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  border: "1.5px dashed rgba(79, 125, 27, 0.25)",
                }}
              />
              
              {/* Inner Mandala Solid Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                style={{
                  position: "absolute",
                  inset: "8px",
                  borderRadius: "50%",
                  border: "1px solid rgba(200, 169, 106, 0.2)",
                }}
              />

              {/* Pulsing Core Leaf Button */}
              <motion.div
                animate={{
                  scale: [1, 1.06, 1],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  background: "rgba(79,125,27,0.06)",
                  border: "1px solid rgba(79,125,27,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#4F7D1B",
                  boxShadow: "0 8px 24px rgba(79,125,27,0.04)",
                  zIndex: 2,
                }}
              >
                <Leaf size={32} strokeWidth={1.5} />
              </motion.div>
            </div>

            {/* Brand Logo */}
            <div className="flex flex-col items-center justify-center gap-1.5 mb-6">
              <motion.img
                src="/images/logo_cropped.png"
                alt="Suaadi"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                style={{
                  height: "44px",
                  width: "auto",
                  objectFit: "contain",
                }}
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.9 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                style={{
                  color: "#C8A96A",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  marginTop: "2px",
                }}
              >
                {lang === "mr" ? "हर्बल डिलाइट्स" : "Herbal Delights"}
              </motion.div>
            </div>

            {/* Ancient Sanskrit Mantra Accent */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.35 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              style={{
                fontSize: "14px",
                letterSpacing: "4px",
                color: "#2E5B1C",
                marginBottom: "28px",
                fontWeight: 600,
                fontStyle: "italic",
              }}
              className="font-serif select-none"
            >
              स्वस्थस्य स्वास्थ्य रक्षणम्
            </motion.div>

            {/* Progress Bar Container */}
            <div
              style={{
                width: "180px",
                height: "4px",
                background: "rgba(79,125,27,0.1)",
                borderRadius: "10px",
                overflow: "hidden",
                position: "relative",
                marginBottom: "10px",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  bottom: 0,
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #4F7D1B, #2E5B1C)",
                  borderRadius: "10px",
                  transition: "width 0.05s linear",
                }}
              />
            </div>

            {/* Percent Text */}
            <div 
              style={{ 
                fontFamily: "'Poppins', sans-serif",
                fontSize: "12px", 
                fontWeight: 600, 
                color: "#4F7D1B", 
                marginBottom: "20px" 
              }}
            >
              {Math.min(100, Math.round(progress))}%
            </div>

            {/* Dynamic Step Text */}
            <div style={{ minHeight: "20px" }}>
              <motion.span
                key={getLoaderText()}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 0.7, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "11.5px",
                  color: "#555",
                  letterSpacing: "0.5px",
                  fontWeight: 500,
                }}
              >
                {getLoaderText()}
              </motion.span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
