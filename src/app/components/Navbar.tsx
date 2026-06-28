import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, MessageCircle, Leaf, Settings } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  lang: "en" | "mr";
  onLangChange: (lang: "en" | "mr") => void;
  t: any;
  currentPage: string;
  onPageChange: (page: string) => void;
  onAdminClick?: () => void;
}

export function Navbar({ cartCount, onCartClick, lang, onLangChange, t, currentPage, onPageChange, onAdminClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [badgeBounce, setBadgeBounce] = useState(false);

  const isDarkHeaderPage = ["about", "products", "events", "reviews", "contact"].includes(currentPage);
  const useDarkTheme = isDarkHeaderPage && !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (cartCount > 0) {
      setBadgeBounce(true);
      const timer = setTimeout(() => setBadgeBounce(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  // Listen to custom manual bounce events
  useEffect(() => {
    const handleManualBounce = () => {
      setBadgeBounce(true);
      setTimeout(() => setBadgeBounce(false), 500);
    };
    window.addEventListener("suaadi_cart_badge_bounce", handleManualBounce);
    return () => window.removeEventListener("suaadi_cart_badge_bounce", handleManualBounce);
  }, []);

  const handleNavClick = (page: string) => {
    onPageChange(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const links = [
    { label: t.nav.home, page: "home" },
    { label: t.nav.about, page: "about" },
    { label: t.nav.products, page: "products" },
    { label: t.nav.quiz, page: "quiz" },
    { label: t.nav.events, page: "events" },
    { label: t.nav.reviews, page: "reviews" },
    { label: t.nav.contact, page: "contact" },
  ];

  return (
    <nav
      style={{
        fontFamily: "'Poppins', sans-serif",
        backgroundColor: scrolled ? "rgba(255,248,240,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        boxShadow: scrolled ? "0 2px 24px rgba(79,125,27,0.08)" : "none",
        transition: "all 0.3s ease",
      }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div
              style={{ background: "linear-gradient(135deg, #4F7D1B, #C8A96A)" }}
              className="w-10 h-10 rounded-full flex items-center justify-center shadow-md text-white"
            >
              <Leaf size={18} strokeWidth={2.5} />
            </div>
            <div className="leading-tight text-left">
              <div style={{ color: useDarkTheme ? "#FFF8F0" : "#2E5B1C", fontSize: "16px", fontWeight: 700, letterSpacing: "-0.3px", transition: "color 0.3s" }}>
                SuAadi
              </div>
              <div style={{ color: "#C8A96A", fontSize: "9px", fontWeight: 500, letterSpacing: "2px", textTransform: "uppercase" }}>
                {lang === "en" ? "Herbal Delights" : "हर्बल डिलाइट्स"}
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <button
                key={link.page}
                onClick={() => handleNavClick(link.page)}
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  color: currentPage === link.page 
                    ? (useDarkTheme ? "#C8A96A" : "#4F7D1B") 
                    : (useDarkTheme ? "rgba(255,248,240,0.75)" : "#444"),
                  fontWeight: currentPage === link.page ? 600 : 450,
                  fontSize: "14px",
                  borderBottom: currentPage === link.page 
                    ? (useDarkTheme ? "2px solid #C8A96A" : "2px solid #4F7D1B") 
                    : "2px solid transparent",
                  transition: "all 0.2s",
                  padding: "4px 12px",
                  background: "none",
                  cursor: "pointer",
                }}
                className={useDarkTheme ? "hover:text-[#FFF8F0]" : "hover:text-[#4F7D1B]"}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => onLangChange(lang === "en" ? "mr" : "en")}
              style={{
                fontFamily: "'Poppins', sans-serif",
                background: useDarkTheme ? "rgba(255,248,240,0.12)" : "rgba(79,125,27,0.08)",
                border: useDarkTheme ? "1px solid rgba(255,248,240,0.25)" : "1px solid rgba(79,125,27,0.2)",
                color: useDarkTheme ? "#FFF8F0" : "#4F7D1B",
                cursor: "pointer",
                padding: "6px 14px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: 600,
                transition: "all 0.2s",
              }}
              className={useDarkTheme ? "hover:bg-white hover:text-[#152F0D] cursor-pointer transition-all" : "hover:bg-[#4F7D1B] hover:text-white cursor-pointer"}
            >
              {lang === "en" ? "मराठी" : "English"}
            </button>

            {/* Desktop Cart Button */}
            <button
              onClick={onCartClick}
              style={{
                position: "relative",
                background: useDarkTheme ? "rgba(255,248,240,0.08)" : "rgba(79,125,27,0.06)",
                border: useDarkTheme ? "1px solid rgba(255,248,240,0.18)" : "1px solid rgba(79,125,27,0.12)",
                color: useDarkTheme ? "#FFF8F0" : "#2E5B1C",
                cursor: "pointer",
                padding: "8px",
                borderRadius: "12px",
                width: "40px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s",
              }}
              className={useDarkTheme ? "hover:scale-105 hover:bg-white/10 cursor-pointer" : "hover:scale-105 hover:bg-emerald-850/10 cursor-pointer"}
              title="Open Shopping Cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-5px",
                    right: "-5px",
                    background: "#C8A96A",
                    color: "#fff",
                    fontSize: "9px",
                    fontWeight: 700,
                    borderRadius: "50%",
                    width: "18px",
                    height: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 2px 6px rgba(200,169,106,0.4)",
                    animation: badgeBounce ? "badge-bounce 0.5s ease-in-out" : "none",
                  }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Desktop Admin Settings Button */}
            {onAdminClick && (
              <button
                onClick={onAdminClick}
                style={{
                  background: useDarkTheme ? "rgba(255,248,240,0.08)" : "rgba(79,125,27,0.06)",
                  border: useDarkTheme ? "1px solid rgba(255,248,240,0.18)" : "1px solid rgba(79,125,27,0.12)",
                  color: useDarkTheme ? "#FFF8F0" : "#2E5B1C",
                  cursor: "pointer",
                  padding: "8px",
                  borderRadius: "12px",
                  width: "40px",
                  height: "40px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s",
                }}
                className={useDarkTheme ? "hover:scale-105 hover:bg-white/10 cursor-pointer text-white" : "hover:scale-105 hover:bg-emerald-850/10 cursor-pointer text-[#4F7D1B]"}
                title="Open Store Manager Panel"
              >
                <Settings size={20} />
              </button>
            )}

            <a
              href="https://wa.me/918108005539"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#25D366",
                color: "#fff",
                fontFamily: "'Poppins', sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                padding: "8px 16px",
                borderRadius: "50px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                textDecoration: "none",
                boxShadow: "0 2px 12px rgba(37,211,102,0.3)",
              }}
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
            <button
              onClick={() => handleNavClick("products")}
              style={{
                background: "linear-gradient(135deg, #4F7D1B, #2E5B1C)",
                color: "#fff",
                fontFamily: "'Poppins', sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                padding: "8px 20px",
                borderRadius: "50px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 2px 12px rgba(79,125,27,0.3)",
              }}
            >
              {t.nav.shopNow}
            </button>
          </div>

          {/* Mobile Menu Toggle, Cart & Language */}
          <div className="flex items-center gap-1.5 md:hidden">
            {/* Mobile Language Button */}
            <button
              onClick={() => onLangChange(lang === "en" ? "mr" : "en")}
              style={{
                background: useDarkTheme ? "rgba(255,248,240,0.08)" : "rgba(79,125,27,0.06)",
                border: useDarkTheme ? "1px solid rgba(255,248,240,0.18)" : "1px solid rgba(79,125,27,0.15)",
                color: useDarkTheme ? "#FFF8F0" : "#4F7D1B",
                fontSize: "10px",
                fontWeight: 600,
                padding: "4px 8px",
                borderRadius: "12px",
                transition: "all 0.2s",
              }}
              className="cursor-pointer"
            >
              {lang === "en" ? "मराठी" : "EN"}
            </button>

            {/* Mobile Cart Button */}
            <button
              onClick={onCartClick}
              style={{ color: useDarkTheme ? "#FFF8F0" : "#4F7D1B", transition: "color 0.2s" }}
              className="relative p-2 cursor-pointer"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "2px",
                    right: "2px",
                    background: "#C8A96A",
                    color: "#fff",
                    fontSize: "8px",
                    fontWeight: 700,
                    borderRadius: "50%",
                    width: "15px",
                    height: "15px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 2px 4px rgba(200,169,106,0.3)",
                    animation: badgeBounce ? "badge-bounce 0.5s ease-in-out" : "none",
                  }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Admin Settings Button */}
            {onAdminClick && (
              <button
                onClick={onAdminClick}
                style={{ color: useDarkTheme ? "#FFF8F0" : "#4F7D1B", transition: "color 0.2s" }}
                className="p-2 cursor-pointer"
                title="Open Store Manager Panel"
              >
                <Settings size={22} />
              </button>
            )}

            <button
              className="p-2 rounded-lg cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{ color: useDarkTheme ? "#FFF8F0" : "#4F7D1B", transition: "color 0.2s" }}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(255,248,240,0.98)",
            backdropFilter: "blur(20px)",
            borderTop: "1px solid rgba(79,125,27,0.1)",
          }}
          className="md:hidden px-4 pb-4"
        >
          {links.map((link) => (
            <button
              key={link.page}
              onClick={() => handleNavClick(link.page)}
              style={{
                fontFamily: "'Poppins', sans-serif",
                color: currentPage === link.page ? "#4F7D1B" : "#444",
                fontWeight: currentPage === link.page ? 600 : 450,
                fontSize: "15px",
                display: "block",
                width: "100%",
                textAlign: "left",
                padding: "12px 0",
                borderBottom: "1px solid rgba(79,125,27,0.08)",
                background: "none",
                cursor: "pointer",
              }}
            >
              {link.label}
            </button>
          ))}
          <div className="flex gap-3 mt-4">
            <a
              href="https://wa.me/918108005539"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#25D366",
                color: "#fff",
                fontFamily: "'Poppins', sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                padding: "10px 16px",
                borderRadius: "50px",
                flex: 1,
                textAlign: "center",
                textDecoration: "none",
              }}
            >
              WhatsApp
            </a>
            <button
              onClick={() => {
                setMenuOpen(false);
                onCartClick();
              }}
              style={{
                background: "linear-gradient(135deg, #4F7D1B, #2E5B1C)",
                color: "#fff",
                fontFamily: "'Poppins', sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                padding: "10px 16px",
                borderRadius: "50px",
                flex: 1,
                border: "none",
                cursor: "pointer",
              }}
            >
              {t.nav.cart} ({cartCount})
            </button>
          </div>
        </div>
      )}

      {/* Embedded badge bounce animation style */}
      <style>{`
        @keyframes badge-bounce {
          0%, 100% { transform: scale(1); }
          30% { transform: scale(1.4); }
          50% { transform: scale(0.85); }
          70% { transform: scale(1.15); }
        }
      `}</style>
    </nav>
  );
}
