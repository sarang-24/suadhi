import { useState } from "react";
import { Send, Instagram, Facebook, Youtube, Twitter, Leaf, Phone, Mail, MapPin } from "lucide-react";
import { TranslationDict } from "../utils/translations";

interface FooterProps {
  t: TranslationDict;
  onPageChange?: (page: string) => void;
}

export function Footer({ t, onPageChange }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleLinkClick = (page: string) => {
    if (onPageChange) {
      onPageChange(page);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const footerLinks = [
    { label: t.nav.home, target: "home" },
    { label: t.nav.about, target: "about" },
    { label: t.nav.products, target: "products" },
    { label: t.nav.quiz, target: "quiz" },
    { label: t.lang === "mr" ? "ऑर्डर ट्रॅकिंग" : "Track Order", target: "tracking" },
    { label: t.nav.events, target: "events" },
    { label: t.nav.reviews, target: "reviews" },
    { label: t.nav.contact, target: "contact" },
  ];

  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #2E5B1C 0%, #152F0D 100%)",
        color: "#fff",
        paddingTop: "80px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-16">
          {/* About column */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#C8A96A",
                }}
              >
                <Leaf size={18} strokeWidth={2.5} />
              </div>
              <div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "16px" }}>
                  {t.lang === "mr" ? "सुआदि" : "SuAadi"}
                </div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: "9px", color: "#C8A96A", letterSpacing: "2px", textTransform: "uppercase" }}>
                  Herbal Delights
                </div>
              </div>
            </div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                color: "rgba(255,255,255,0.65)",
                lineHeight: 1.8,
                marginBottom: "20px",
              }}
            >
              {t.lang === "mr" 
                ? "निरोगी त्वचा आणि सुंदर केसांसाठी निसर्गाच्या सर्वोत्तम औषधी वनस्पतींपासून बनवलेली प्रीमियम आयुर्वेदिक त्वचा आणि केसांची काळजी घेणारी उत्पादने."
                : "Premium Ayurvedic skincare and haircare crafted with nature's finest herbs for healthy skin and beautiful hair."}
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {[Instagram, Facebook, Youtube, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    background: "rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    transition: "background 0.2s",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#C8A96A")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)")}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: "14px",
                color: "#C8A96A",
                letterSpacing: "1px",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              {t.lang === "mr" ? "जलद लिंक्स" : "Quick Links"}
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.target)}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "13px",
                      color: "rgba(255,255,255,0.65)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                      transition: "color 0.2s",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#fff")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)")}
                  >
                    <span style={{ color: "#C8A96A", fontSize: "10px" }}>›</span> {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: "14px",
                color: "#C8A96A",
                letterSpacing: "1px",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              {t.lang === "mr" ? "उत्पादने" : "Products"}
            </h4>
            <ul className="space-y-2">
              {t.products.list.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => handleLinkClick("products")}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "13px",
                      color: "rgba(255,255,255,0.65)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                      transition: "color 0.2s",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      textAlign: "left",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#fff")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)")}
                  >
                    <Leaf size={10} className="text-[#81C784]" /> {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: "14px",
                color: "#C8A96A",
                letterSpacing: "1px",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              {t.lang === "mr" ? "वृत्तपत्र" : "Newsletter"}
            </h4>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                color: "rgba(255,255,255,0.65)",
                lineHeight: 1.7,
                marginBottom: "16px",
              }}
            >
              {t.lang === "mr"
                ? "हर्बल टिप्स, नवीन उत्पादने आणि विशेष ऑफर्ससाठी सबस्क्राईब करा."
                : "Subscribe for herbal tips, new product launches, and exclusive offers."}
            </p>
            {subscribed ? (
              <div
                style={{
                  background: "rgba(129,199,132,0.2)",
                  border: "1px solid #81C784",
                  borderRadius: "12px",
                  padding: "12px 16px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "13px",
                  color: "#81C784",
                  textAlign: "center",
                }}
              >
                {t.lang === "mr" ? "✓ सबस्क्राईब केल्याबद्दल धन्यवाद!" : "✓ Thank you for subscribing!"}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: "flex", gap: "0" }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.lang === "mr" ? "तुमचा ईमेल पत्ता" : "Your email address"}
                  required
                  style={{
                    flex: 1,
                    background: "rgba(255,255,255,0.1)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRight: "none",
                    borderRadius: "12px 0 0 12px",
                    padding: "10px 14px",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    color: "#fff",
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  style={{
                    background: "#C8A96A",
                    border: "none",
                    borderRadius: "0 12px 12px 0",
                    padding: "10px 14px",
                    cursor: "pointer",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <Send size={16} />
                </button>
              </form>
            )}

            {/* Contact info */}
            <div className="mt-6 space-y-3">
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "rgba(255,255,255,0.65)" }}>
                <Phone size={14} className="text-[#C8A96A]" />
                <a
                  href="tel:+918108005539"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.65)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  className="hover:underline hover:text-white"
                >
                  +91 81080 05539
                </a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "rgba(255,255,255,0.65)" }}>
                <Mail size={14} className="text-[#C8A96A]" />
                <a
                  href="mailto:adityaherbaldelights@gmail.com"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.65)",
                    textDecoration: "none",
                    wordBreak: "break-all",
                    transition: "color 0.2s",
                  }}
                  className="hover:underline hover:text-white"
                >
                  adityaherbaldelights@gmail.com
                </a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "rgba(255,255,255,0.65)" }}>
                <MapPin size={14} className="text-[#C8A96A]" />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px" }}>
                  {t.contact.addressLines.join(", ")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            padding: "20px 0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.45)", textAlign: "center" }}>
            {t.lang === "mr"
              ? `© ${new Date().getFullYear()} सुआदि हर्बल डिलाइट्स. सर्व हक्क सुरक्षित. निसर्गप्रेमींसाठी काळजीपूर्वक निर्मित.`
              : `© ${new Date().getFullYear()} SuAadi Herbal Delights. All rights reserved. Crafted with care for nature lovers.`}
          </p>
          <div style={{ display: "flex", gap: "16px" }}>
            {[
              { en: "Privacy Policy", mr: "गोपनीयता धोरण" },
              { en: "Terms of Use", mr: "वापराच्या अटी" },
              { en: "Refund Policy", mr: "परतावा धोरण" },
            ].map((item, idx) => (
              <a
                key={idx}
                href="#"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.35)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.7)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.35)")}
              >
                {t.lang === "mr" ? item.mr : item.en}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
