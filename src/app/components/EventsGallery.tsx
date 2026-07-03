import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ZoomIn } from "lucide-react";

export const galleryItems = [
  {
    id: 1,
    titleEn: "Product Exhibition Stall",
    titleMr: "उत्पादन प्रदर्शन स्टॉल",
    tagEn: "Exhibition",
    tagMr: "प्रदर्शन",
    img: "/images/IMG_20260624_181613.jpg",
    h: "300px",
  },
  {
    id: 2,
    titleEn: "Ayurvedic Hair Care Tray",
    titleMr: "आयुर्वेदिक हेअर केअर ट्रे",
    tagEn: "Products",
    tagMr: "उत्पादने",
    img: "/images/IMG_20260624_181712.jpg",
    h: "220px",
  },
  {
    id: 3,
    titleEn: "Traditional Formulation Display",
    titleMr: "पारंपारिक औषधी वनस्पती",
    tagEn: "Ingredients",
    tagMr: "घटक",
    img: "/images/IMG_20260624_181220.jpg",
    h: "260px",
  },
  {
    id: 4,
    titleEn: "Herbal Soaps Collection",
    titleMr: "हर्बल साबण संग्रह",
    tagEn: "Products",
    tagMr: "उत्पादने",
    img: "/images/IMG_20260624_181122.jpg",
    h: "220px",
  },
  {
    id: 5,
    titleEn: "Premium Body Wash Display",
    titleMr: "प्रीमियम बॉडी वॉश प्रदर्शन",
    tagEn: "Products",
    tagMr: "उत्पादने",
    img: "/images/IMG_20260624_181009.jpg",
    h: "260px",
  },
  {
    id: 6,
    titleEn: "Suaadi Herbal Delights Wreath",
    titleMr: "सुआदि हर्बल डिलाइट्स लोगो",
    tagEn: "Branding",
    tagMr: "ब्रँडिंग",
    img: "/images/ayurveda_composition.png",
    h: "300px",
  },
];

interface EventsGalleryProps {
  onImageClick: (idx: number) => void;
  t: any;
}

export function EventsGallery({ onImageClick, t }: EventsGalleryProps) {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="events"
      ref={ref}
      style={{ background: "linear-gradient(180deg, #FFF8F0 0%, #f5fdf5 100%)", padding: "100px 0" }}
    >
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
            Events & Gallery
          </p>
          <h2
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 4vw, 44px)",
              color: "#1B5E20",
              marginBottom: "16px",
            }}
          >
            Our Journey in Pictures
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "16px",
              color: "#666",
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            From exhibitions to workshops, we're always out there sharing the love of Ayurveda.
          </p>
        </div>

        {/* Pinterest-style grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.1 }}
              className="break-inside-avoid mb-5"
              style={{ position: "relative", borderRadius: "20px", overflow: "hidden", cursor: "pointer" }}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onImageClick(i)}
            >
              <img
                src={item.img}
                alt={t.lang === "mr" ? item.titleMr : item.titleEn}
                style={{
                  width: "100%",
                  height: item.h,
                  objectFit: "cover",
                  display: "block",
                  transition: "transform 0.5s ease",
                  transform: hovered === item.id ? "scale(1.08)" : "scale(1)",
                }}
              />
              {/* Overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(27,94,32,0.75) 0%, transparent 50%)",
                  opacity: hovered === item.id ? 1 : 0,
                  transition: "opacity 0.3s",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: "20px",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    color: "#fff",
                    opacity: 0.9,
                  }}
                >
                  <ZoomIn size={32} />
                </div>
                <div
                  style={{
                    display: "inline-block",
                    background: "#C8A96A",
                    color: "#fff",
                    fontFamily: "'Poppins',sans-serif",
                    fontSize: "11px",
                    fontWeight: 600,
                    padding: "3px 10px",
                    borderRadius: "50px",
                    marginBottom: "6px",
                    width: "fit-content",
                  }}
                >
                  {t.lang === "mr" ? item.tagMr : item.tagEn}
                </div>
                <div
                  style={{
                    fontFamily: "'Poppins',sans-serif",
                    fontWeight: 600,
                    fontSize: "15px",
                    color: "#fff",
                  }}
                >
                  {t.lang === "mr" ? item.titleMr : item.titleEn}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
