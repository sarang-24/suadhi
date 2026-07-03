import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Leaf, Star, ShieldCheck, Heart, Check } from "lucide-react";
import { TranslationDict } from "../utils/translations";

interface BenefitsSectionProps {
  t: TranslationDict;
}

// Localized copywriting for maximum safety, modularity and exact bilingual matching (completely emoji-free)
const localizedContent = {
  en: {
    tagline: "Best For You",
    title: "Why Choose Suaadi Herbal Delights?",
    subtitle: "Experience the Power of Nature for Healthy Hair & Skin",
    description1: "At Suaadi Herbal Delights, we believe true beauty begins with nature. Every product is handcrafted using carefully selected Ayurvedic herbs and botanical ingredients to deliver safe, effective, and chemical-free care for your hair and skin.",
    description2: "Our mission is simple—to provide natural solutions that nourish, repair, and protect while maintaining your body's natural balance. Whether you're dealing with hair fall, dandruff, dry skin, or simply want healthier skin and stronger hair, Suaadi Herbal Delights is your trusted herbal companion.",
    trustTitle: "Why Thousands Trust Us",
    trustItems: [
      {
        title: "100% Herbal & Natural Ingredients",
        desc: "Made with premium Ayurvedic herbs and plant extracts. No harsh chemicals, parabens, or sulfates."
      },
      {
        title: "Effective Hair & Skin Care",
        desc: "Helps reduce hair fall, controls dandruff, strengthens roots, and deeply nourishes skin."
      },
      {
        title: "Safe for Daily Use",
        desc: "Gentle formulas suitable for men, women, and all skin & hair types."
      },
      {
        title: "Handcrafted with Care",
        desc: "Every product is carefully prepared to ensure purity, freshness, and maximum effectiveness."
      },
      {
        title: "Chemical-Free Formula",
        desc: "Free from harmful chemicals, artificial colors, and unnecessary additives."
      },
      {
        title: "Trusted by Happy Customers",
        desc: "Loved by hundreds of satisfied customers for delivering visible, natural results."
      }
    ],
    featureCards: [
      {
        title: "100% Natural",
        desc: "Made using authentic Ayurvedic herbs and botanical extracts for safe, everyday care."
      },
      {
        title: "Premium Quality",
        desc: "Every product is crafted with strict quality standards to ensure purity and effectiveness."
      },
      {
        title: "Safe & Hygienic",
        desc: "Prepared in clean, hygienic conditions with carefully selected natural ingredients."
      },
      {
        title: "Complete Wellness",
        desc: "Supports healthy hair, nourished skin, and overall natural self-care through Ayurveda."
      }
    ]
  },
  mr: {
    tagline: "तुमच्यासाठी सर्वोत्तम",
    title: "सुआदि हर्बल डिलाइट्स का निवडावे?",
    subtitle: "निरोगी केस आणि त्वचेसाठी निसर्गाच्या शक्तीचा अनुभव घ्या",
    description1: "सुआदि हर्बल डिलाइट्समध्ये आमचा असा विश्वास आहे की खरे सौंदर्य निसर्गापासून सुरू होते. तुमचे केस आणि त्वचेची सुरक्षित, प्रभावी आणि रासायनिक-मुक्त काळजी घेण्यासाठी काळजीपूर्वक निवडलेल्या आयुर्वेदिक औषधी वनस्पती आणि वनस्पतींच्या घटकांचा वापर करून प्रत्येक उत्पादन हस्तनिर्मित केले जाते.",
    description2: "आमचे ध्येय सोपे आहे—तुमच्या शरीराचे नैसर्गिक संतुलन राखताना पोषण, दुरुस्ती आणि संरक्षण करणारे नैसर्गिक उपाय प्रदान करणे. तुम्ही केस गळणे, कोंडा, कोरडी त्वचा यांसारख्या समस्यांना तोंड देत असाल किंवा निरोगी त्वचा आणि मजबूत केस हवे असतील, सुआदि हर्बल डिलाइट्स हा तुमचा विश्वासू हर्बल सोबती आहे.",
    trustTitle: "हजारो ग्राहक आमच्यावर का विश्वास ठेवतात",
    trustItems: [
      {
        title: "१००% हर्बल आणि नैसर्गिक घटक",
        desc: "प्रीमियम आयुर्वेदिक औषधी वनस्पती आणि वनस्पतींच्या अर्कांपासून बनवलेले. कोणतेही हानिकारक रसायने, पॅराबेन्स किंवा सल्फेट्स नाहीत."
      },
      {
        title: "प्रभावी केस आणि त्वचेची काळजी",
        desc: "केस गळती कमी करण्यास मदत करते, कोंडा नियंत्रित करते, मुळे मजबूत करते आणि त्वचेला खोलवर पोषण देते."
      },
      {
        title: "रोजच्या वापरासाठी सुरक्षित",
        desc: "पुरुष, महिला आणि सर्व प्रकारच्या त्वचा आणि केसांसाठी योग्य सौम्य फॉर्म्युला."
      },
      {
        title: "काळजीपूर्वक हस्तनिर्मित",
        desc: "शुद्धता, ताजेपणा आणि जास्तीत जास्त कार्यक्षमता सुनिश्चित करण्यासाठी प्रत्येक उत्पादन काळजीपूर्वक तयार केले जाते."
      },
      {
        title: "केमिकल-मुक्त फॉर्म्युला",
        desc: "हानिकारक रसायने, कृत्रिम रंग आणि अनावश्यक घटकांपासून मुक्त."
      },
      {
        title: "आनंदी ग्राहकांचा विश्वास",
        desc: "दिसणारे, नैसर्गिक परिणाम देण्यासाठी शेकडो समाधानी ग्राहकांचे प्रेम लाभलेले."
      }
    ],
    featureCards: [
      {
        title: "१००% नैसर्गिक",
        desc: "सुरक्षित, रोजच्या काळजीसाठी अस्सल आयुर्वेदिक वनस्पती आणि वनस्पतींच्या अर्कांचा वापर करून बनवलेले."
      },
      {
        title: "प्रीमियम गुणवत्ता",
        desc: "शुद्धता आणि कार्यक्षमता सुनिश्चित करण्यासाठी प्रत्येक उत्पादन कठोर गुणवत्ता मानकांसह तयार केले जाते."
      },
      {
        title: "सुरक्षित आणि हायजीनिक",
        desc: "काळजीपूर्वक निवडलेल्या नैसर्गिक घटकांसह स्वच्छ आणि आरोग्यदायी परिस्थितीत तयार केलेले."
      },
      {
        title: "संपूर्ण वेलनेस",
        desc: "आयुर्वेदाच्या माध्यमातून निरोगी केस, पोषित त्वचा आणि एकूणच नैसर्गिक स्व-काळजीला समर्थन देते."
      }
    ]
  }
};

export function BenefitsSection({ t }: BenefitsSectionProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const lang = t.lang === "mr" ? "mr" : "en";
  const activeContent = localizedContent[lang];

  const getFeatureIcon = (index: number) => {
    const icons = [Leaf, Star, ShieldCheck, Heart];
    return icons[index] || Leaf;
  };

  return (
    <section
      id="benefits"
      ref={ref}
      style={{
        background: "linear-gradient(135deg, #2E5B1C 0%, #4F7D1B 60%, #5C8C24 100%)",
        padding: "100px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative leaf silhouettes */}
      {["top-0 right-0", "bottom-0 left-0"].map((pos, i) => (
        <div
          key={i}
          className={`absolute ${pos} opacity-5 pointer-events-none select-none text-white`}
          style={{ transform: i === 0 ? "rotate(45deg)" : "rotate(-135deg)" }}
        >
          <Leaf size={120} strokeWidth={1} />
        </div>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main split grid: Image Left, Content & Features Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Premium Brand Image */}
          <div className="lg:col-span-5 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={visible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/15 aspect-[4/5] lg:aspect-[3/4] group"
            >
              <img 
                src="/images/all_products.jpg" 
                alt="Suaadi Herbal Delights Collection" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Subtle dark overlay gradient for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
              
              {/* Glassmorphic Badge Overlay at the bottom */}
              <div className="absolute bottom-6 left-6 right-6 backdrop-blur-md bg-white/10 border border-white/15 p-5 rounded-2xl text-left">
                <span 
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                  className="text-[#C8A96A] text-xs font-bold uppercase tracking-wider block mb-1"
                >
                  {lang === "mr" ? "१००% शुद्ध आणि सेंद्रिय" : "100% Pure & Organic"}
                </span>
                <span 
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  className="text-white text-sm font-medium"
                >
                  {lang === "mr" ? "निसर्गाच्या आशीर्वादाने तयार केलेले" : "Handcrafted with Nature's Finest Ingredients"}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative Copy & 4 Feature Cards */}
          <div className="lg:col-span-7 text-left text-white">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <span
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#C8A96A",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  marginBottom: "12px",
                  display: "inline-block",
                }}
              >
                {activeContent.tagline}
              </span>
              
              <h2
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(28px, 4vw, 42px)",
                  color: "#fff",
                  marginBottom: "16px",
                  lineHeight: 1.2,
                }}
              >
                {activeContent.title}
              </h2>
              
              <p
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "clamp(16px, 2vw, 19px)",
                  fontWeight: 500,
                  color: "rgba(255, 255, 255, 0.95)",
                  marginBottom: "24px",
                  borderLeft: "4px solid #C8A96A",
                  paddingLeft: "16px",
                  lineHeight: 1.5,
                }}
              >
                {activeContent.subtitle}
              </p>

              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "15px",
                  color: "rgba(255, 255, 255, 0.8)",
                  lineHeight: 1.7,
                  marginBottom: "32px",
                }}
                className="space-y-4"
              >
                <p>{activeContent.description1}</p>
                <p>{activeContent.description2}</p>
              </div>

              {/* 4 Feature Cards in a 2x2 Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {activeContent.featureCards.map((card, i) => {
                  const IconComponent = getFeatureIcon(i);
                  return (
                    <div
                      key={i}
                      style={{
                        background: "rgba(255, 255, 255, 0.05)",
                        backdropFilter: "blur(12px)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "20px",
                        padding: "20px",
                        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                        cursor: "default",
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLDivElement;
                        el.style.background = "rgba(255, 255, 255, 0.1)";
                        el.style.transform = "translateY(-4px)";
                        el.style.borderColor = "rgba(200, 169, 106, 0.3)";
                        el.style.boxShadow = "0 12px 24px rgba(0, 0, 0, 0.2)";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLDivElement;
                        el.style.background = "rgba(255, 255, 255, 0.05)";
                        el.style.transform = "translateY(0)";
                        el.style.borderColor = "rgba(255, 255, 255, 0.1)";
                        el.style.boxShadow = "none";
                      }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "12px",
                            background: "rgba(255, 255, 255, 0.08)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#C8A96A",
                            border: "1px solid rgba(255, 255, 255, 0.05)",
                          }}
                        >
                          <IconComponent size={20} strokeWidth={2} />
                        </div>
                        <h3
                          style={{
                            fontFamily: "'Poppins', sans-serif",
                            fontWeight: 700,
                            fontSize: "16px",
                            color: "#fff",
                            margin: 0,
                          }}
                        >
                          {card.title}
                        </h3>
                      </div>
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "13.5px",
                          color: "rgba(255,255,255,0.65)",
                          lineHeight: "1.5",
                        }}
                      >
                        {card.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

            </motion.div>
          </div>

        </div>

        {/* Section 2: Trust Checklist (Why Thousands Trust Us) - Full Width Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.15)",
            marginTop: "64px",
            paddingTop: "48px",
          }}
        >
          <div className="text-center mb-12">
            <h4
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: "26px",
                color: "#fff",
                letterSpacing: "0.5px",
              }}
            >
              {activeContent.trustTitle}
            </h4>
            <div 
              style={{
                width: "60px",
                height: "3px",
                backgroundColor: "#C8A96A",
                margin: "12px auto 0",
                borderRadius: "2px"
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeContent.trustItems.map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: "rgba(255, 255, 255, 0.03)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255, 255, 255, 0.07)",
                  borderRadius: "20px",
                  padding: "24px",
                  transition: "all 0.3s ease",
                }}
                className="flex items-start gap-4 hover:border-[#C8A96A]/20"
              >
                <div
                  style={{
                    flexShrink: 0,
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: "rgba(200, 169, 106, 0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#C8A96A",
                    marginTop: "2px",
                    border: "1px solid rgba(200, 169, 106, 0.1)"
                  }}
                >
                  <Check size={14} strokeWidth={3} />
                </div>
                <div>
                  <h5
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 600,
                      fontSize: "16px",
                      color: "#fff",
                      marginBottom: "6px",
                    }}
                  >
                    {item.title}
                  </h5>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "14px",
                      color: "rgba(255, 255, 255, 0.6)",
                      lineHeight: "1.6",
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
