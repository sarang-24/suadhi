import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Star, MessageCircle, Eye, ShoppingCart, Search, X, Leaf } from "lucide-react";

interface Product {
  id: number;
  name: string;
  tagline: string;
  desc: string;
  rating: number;
  reviews: number;
  price: string;
  originalPrice?: number;
  offerPrice?: number;
  discount?: string;
  save?: number;
  badge: string;
  badgeColor: string;
  img: string;
  category: "hair" | "skin";
  ingredients?: string[];
}

interface FeaturedProductsProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  t: any;
  isTeaser?: boolean;
  onViewAllClick?: () => void;
}

export function FeaturedProducts({ products, onAddToCart, onViewDetails, t, isTeaser, onViewAllClick }: FeaturedProductsProps) {
  const [visible, setVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"all" | "hair" | "skin">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "priceAsc" | "priceDesc" | "rating">("default");
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Filter products by Teaser or Category first
  let intermediate = isTeaser
    ? products.filter((p) => [1, 2, 5].includes(p.id))
    : (activeCategory === "all"
        ? products
        : products.filter((p) => p.category === activeCategory));

  // Search filter (name, tagline, description, ingredients)
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    intermediate = intermediate.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.tagline.toLowerCase().includes(q) || 
      p.desc.toLowerCase().includes(q) ||
      (p.ingredients && p.ingredients.some(ing => ing.toLowerCase().includes(q)))
    );
  }

  // Sorting
  const displayedProducts = [...intermediate].sort((a, b) => {
    const priceA = parseInt(a.price.replace(/[^\d]/g, ""));
    const priceB = parseInt(b.price.replace(/[^\d]/g, ""));
    if (sortBy === "priceAsc") return priceA - priceB;
    if (sortBy === "priceDesc") return priceB - priceA;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <section
      id="products"
      ref={ref}
      style={{ background: "#FFF8F0", padding: "100px 0", position: "relative", overflow: "hidden" }}
    >
      {/* Decorative leaf backgrounds */}
      <div className="absolute top-10 left-[-5%] opacity-[0.03] text-[#4F7D1B] pointer-events-none rotate-[15deg] hidden md:block">
        <Leaf size={240} strokeWidth={0.5} />
      </div>
      <div className="absolute bottom-20 right-[-5%] opacity-[0.03] text-[#4F7D1B] pointer-events-none rotate-[-30deg] hidden md:block">
        <Leaf size={220} strokeWidth={0.5} />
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
            {t.products.tagline}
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
            {t.products.title}
          </h2>
          <div className="flex items-center justify-center gap-1.5 mb-6 text-[#4F7D1B]/30">
            <div className="h-[1px] w-12 bg-current" />
            <Leaf size={16} className="text-[#C8A96A]" />
            <div className="h-[1px] w-12 bg-current" />
          </div>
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
            {t.products.description}
          </p>
        </div>

        {/* Category, Search & Sort Filters */}
        {!isTeaser && (
          <div className="max-w-4xl mx-auto mb-12 space-y-6">
            {/* Search Bar & Sorting in one row */}
            <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
              {/* Search input */}
              <div className="relative flex-1">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#4F7D1B]/60">
                  <Search size={18} />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.search.placeholder}
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.85)",
                    border: "1px solid rgba(79,125,27,0.15)",
                    borderRadius: "16px",
                    padding: "12px 16px 12px 42px",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "14px",
                    color: "#333",
                    outline: "none",
                    transition: "all 0.2s",
                    boxShadow: "0 2px 12px rgba(79,125,27,0.03)",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#4F7D1B";
                    e.target.style.boxShadow = "0 0 0 3px rgba(79,125,27,0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(79,125,27,0.15)";
                    e.target.style.boxShadow = "0 2px 12px rgba(79,125,27,0.03)";
                  }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-stone-400 hover:text-[#4F7D1B] cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Sorting Filter */}
              <div className="flex items-center gap-3 w-full md:w-auto">
                <span className="text-xs font-bold text-[#2E5B1C] whitespace-nowrap uppercase tracking-wider font-serif">
                  {t.search.sortBy}:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  style={{
                    flex: 1,
                    background: "#ffffff",
                    border: "1px solid rgba(79,125,27,0.15)",
                    borderRadius: "14px",
                    padding: "11px 16px",
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: "13px",
                    color: "#2E5B1C",
                    fontWeight: 600,
                    outline: "none",
                    cursor: "pointer",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.02)",
                    minWidth: "180px",
                  }}
                >
                  <option value="default">{t.lang === "mr" ? "डीफॉल्ट क्रम" : "Default Order"}</option>
                  <option value="priceAsc">{t.search.priceLowHigh}</option>
                  <option value="priceDesc">{t.search.priceHighLow}</option>
                  <option value="rating">{t.search.rating}</option>
                </select>
              </div>
            </div>

            {/* Category Buttons Row */}
            <div className="flex justify-center items-center gap-2.5 flex-wrap">
              {(["all", "hair", "skin"] as const).map((cat) => {
                const isActive = activeCategory === cat;
                const label = t.products.categories[cat];
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontSize: "13px",
                      fontWeight: 600,
                      padding: "8px 22px",
                      borderRadius: "50px",
                      border: isActive ? "1px solid #4F7D1B" : "1px solid rgba(79,125,27,0.12)",
                      background: isActive ? "linear-gradient(135deg, #4F7D1B, #2E5B1C)" : "#fff",
                      color: isActive ? "#fff" : "#4F7D1B",
                      boxShadow: isActive ? "0 8px 20px rgba(79,125,27,0.18)" : "0 4px 10px rgba(0,0,0,0.01)",
                      transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                      cursor: "pointer",
                    }}
                    className="hover:scale-105"
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isTeaser && displayedProducts.length === 0 && (
          <div className="text-center py-16 bg-white/50 backdrop-blur-sm rounded-3xl border border-[#4F7D1B]/10 max-w-md mx-auto p-8 shadow-sm flex flex-col items-center">
            <div className="text-[#C8A96A] mb-4">
              <Search size={44} strokeWidth={1.5} />
            </div>
            <p className="font-serif font-bold text-base text-[#2E5B1C] mb-2">{t.search.noResults}</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
                setSortBy("default");
              }}
              style={{
                background: "linear-gradient(135deg, #4F7D1B, #2E5B1C)",
                color: "#fff",
                fontFamily: "'Poppins', sans-serif",
                fontSize: "12px",
                fontWeight: 600,
                padding: "8px 20px",
                borderRadius: "50px",
                border: "none",
                cursor: "pointer",
                marginTop: "8px",
              }}
            >
              {t.lang === "mr" ? "शोध साफ करा" : "Clear Search"}
            </button>
          </div>
        )}

        {/* Products grid */}
        {displayedProducts.length > 0 && (
          <div className={isTeaser 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto" 
            : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
          }>
            {displayedProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.12 }}
            >
              <div
                style={{
                  background: "#fff",
                  borderRadius: "24px",
                  overflow: "hidden",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                  border: "1px solid rgba(79,125,27,0.06)",
                  transition: "all 0.3s ease",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.transform = "translateY(-8px)";
                  el.style.boxShadow = "0 20px 50px rgba(79,125,27,0.12)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.04)";
                }}
              >
                {/* Image */}
                <div style={{ position: "relative", overflow: "hidden", height: "200px" }}>
                  <img
                    src={product.img}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.4s ease",
                      display: "block",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                  {/* Badge */}
                  <div
                    style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      background: product.badgeColor,
                      color: "#fff",
                      fontFamily: "'Poppins', sans-serif",
                      fontSize: "10px",
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: "50px",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                    }}
                  >
                    {product.badge}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: "16px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <p
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontSize: "10px",
                      fontWeight: 500,
                      color: "#C8A96A",
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                      marginBottom: "4px",
                    }}
                  >
                    {product.tagline}
                  </p>
                  <h3
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 700,
                      fontSize: "15px",
                      color: "#2E5B1C",
                      marginBottom: "6px",
                    }}
                  >
                    {product.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "12px",
                      color: "#777",
                      lineHeight: 1.5,
                      marginBottom: "12px",
                      flex: 1,
                    }}
                  >
                    {product.desc}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-10px">
                    <div className="flex text-[#C8A96A]">
                      {Array.from({ length: 5 }).map((_, si) => (
                        <Star
                          key={si}
                          size={11}
                          fill={si < Math.floor(product.rating) ? "currentColor" : "none"}
                          stroke="currentColor"
                        />
                      ))}
                    </div>
                    <span style={{ fontFamily: "'Inter',sans-serif", fontSize: "11px", color: "#888" }}>
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  {/* Price Section */}
                  <div style={{ margin: "8px 0 16px 0", display: "flex", flexDirection: "column", gap: "2px" }}>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "18px", color: "#2E5B1C" }}>
                        {product.price}
                      </span>
                      {product.originalPrice && (
                        <span style={{ fontFamily: "'Inter', sans-serif", textDecoration: "line-through", fontSize: "12px", color: "#999", fontWeight: 400 }}>
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>
                    {product.discount && (
                      <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                        <span style={{ fontSize: "9px", fontWeight: 700, backgroundColor: "#FFEBEB", color: "#D32F2F", padding: "1px 5px", borderRadius: "4px", textTransform: "uppercase", letterSpacing: "0.2px" }}>
                          {product.discount} {t.nav.home === "मुखपृष्ठ" ? "सवलत" : "OFF"}
                        </span>
                        {product.save && (
                          <span style={{ fontSize: "9px", color: "#2E7D32", fontWeight: 600 }}>
                            {t.nav.home === "मुखपृष्ठ" ? `₹${product.save} बचत` : `Save ₹${product.save}`}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => onAddToCart(product)}
                      style={{
                        background: "linear-gradient(135deg, #4F7D1B, #2E5B1C)",
                        color: "#fff",
                        fontFamily: "'Poppins', sans-serif",
                        fontSize: "12px",
                        fontWeight: 600,
                        padding: "10px",
                        borderRadius: "12px",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "6px",
                        transition: "all 0.2s",
                      }}
                      className="hover:opacity-90 hover:scale-[1.01] active:scale-[0.99] cursor-pointer shadow-sm"
                    >
                      <ShoppingCart size={13} /> {t.products.addToCart}
                    </button>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onViewDetails(product)}
                        style={{
                          flex: 1,
                          background: "rgba(79,125,27,0.06)",
                          border: "1px solid rgba(79,125,27,0.15)",
                          color: "#4F7D1B",
                          fontFamily: "'Poppins', sans-serif",
                          fontSize: "11px",
                          fontWeight: 600,
                          padding: "8px",
                          borderRadius: "10px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "4px",
                          transition: "background 0.2s",
                        }}
                        className="hover:bg-emerald-800/10 cursor-pointer"
                      >
                        <Eye size={12} /> {t.products.viewDetails}
                      </button>
                      <a
                        href={`https://wa.me/918108005539?text=Hi! I'm interested in ${product.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          flex: 1,
                          background: "#25D366",
                          color: "#fff",
                          fontFamily: "'Poppins', sans-serif",
                          fontSize: "11px",
                          fontWeight: 600,
                          padding: "8px",
                          borderRadius: "10px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "4px",
                          textDecoration: "none",
                          transition: "opacity 0.2s",
                        }}
                        className="hover:opacity-90"
                      >
                        <MessageCircle size={12} /> {t.products.enquire}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        )}

        {/* isTeaser check */}
        {isTeaser && (
          <div className="text-center mt-16">
            <button
              onClick={onViewAllClick}
              style={{
                background: "linear-gradient(135deg, #4F7D1B, #2E5B1C)",
                color: "#fff",
                fontFamily: "'Poppins', sans-serif",
                fontSize: "15px",
                fontWeight: 600,
                padding: "14px 36px",
                borderRadius: "50px",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 4px 20px rgba(79,125,27,0.3)",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 28px rgba(79,125,27,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(79,125,27,0.3)";
              }}
              className="hover:scale-102 cursor-pointer"
            >
              {t.lang === "mr" ? "सर्व उत्पादने पहा" : "View All Products"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
