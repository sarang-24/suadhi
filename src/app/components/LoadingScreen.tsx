import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Leaf } from "lucide-react";

interface LoadingScreenProps {
  lang: "en" | "mr";
}

export function LoadingScreen({ lang }: LoadingScreenProps) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            background: "#FFF8F0",
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          {/* Decorative background gradients */}
          <div
            style={{
              position: "absolute",
              top: "-10%",
              left: "-10%",
              width: "50%",
              height: "50%",
              background: "radial-gradient(circle, rgba(79,125,27,0.05) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-10%",
              right: "-10%",
              width: "50%",
              height: "50%",
              background: "radial-gradient(circle, rgba(200,169,106,0.05) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          {/* Centered Logo & Loader */}
          <div className="flex flex-col items-center text-center px-6 relative">
            {/* Pulsing Leaf Icon */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: "rgba(79,125,27,0.08)",
                border: "1px solid rgba(79,125,27,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#4F7D1B",
                marginBottom: "24px",
                boxShadow: "0 8px 32px rgba(79,125,27,0.05)",
              }}
            >
              <Leaf size={38} strokeWidth={1.5} />
            </motion.div>

            {/* Brand Typography */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              style={{
                color: "#2E5B1C",
                fontSize: "32px",
                fontWeight: 700,
                letterSpacing: "-0.5px",
                lineHeight: 1.2,
              }}
            >
              SuAadi
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              style={{
                color: "#C8A96A",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "3px",
                textTransform: "uppercase",
                marginTop: "4px",
                marginBottom: "32px",
              }}
            >
              {lang === "mr" ? "हर्बल डिलाइट्स" : "Herbal Delights"}
            </motion.p>

            {/* Premium Progress Bar */}
            <div
              style={{
                width: "160px",
                height: "3px",
                background: "rgba(79,125,27,0.1)",
                borderRadius: "10px",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <motion.div
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  width: "50%",
                  background: "linear-gradient(90deg, transparent, #4F7D1B, transparent)",
                  borderRadius: "10px",
                }}
              />
            </div>

            {/* Loader Text */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                color: "#555",
                marginTop: "16px",
                letterSpacing: "1px",
              }}
            >
              {lang === "mr" ? "आयुर्वेदाचे सार लोड होत आहे..." : "Nourishing your experience..."}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
