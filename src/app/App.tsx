import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "motion/react";
import { Leaf } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { TrustSection } from "./components/TrustSection";
import { AboutSection } from "./components/AboutSection";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { IngredientsSection } from "./components/IngredientsSection";
import { BenefitsSection } from "./components/BenefitsSection";
import { Testimonials } from "./components/Testimonials";
import { EventsGallery, galleryItems } from "./components/EventsGallery";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { FloatingButtons } from "./components/FloatingButtons";

// Import new interactive components
import { CartDrawer } from "./components/CartDrawer";
import { ProductDetailsModal } from "./components/ProductDetailsModal";
import { GalleryLightbox } from "./components/GalleryLightbox";
import { LoadingScreen } from "./components/LoadingScreen";
import { RoutineQuiz } from "./components/RoutineQuiz";
import { OrderTracker } from "./components/OrderTracker";
import { lazy, Suspense } from "react";

const AdminDashboard = lazy(() =>
  import("./components/AdminDashboard").then((m) => ({ default: m.AdminDashboard }))
);
import { VideoShowcase } from "./components/VideoShowcase";

// Import translation dictionary
import { translations } from "./utils/translations";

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
}

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  img: string;
  tagline?: string;
}

const initialProducts: Omit<Product, "name" | "tagline" | "desc" | "badge">[] = [
  {
    id: 1,
    rating: 4.9,
    reviews: 128,
    price: "₹170",
    originalPrice: 399,
    offerPrice: 170,
    discount: "57%",
    save: 229,
    badgeColor: "#C8A96A",
    img: "/images/shampoo_details.jpg",
    category: "hair",
  },
  {
    id: 2,
    rating: 4.8,
    reviews: 95,
    price: "₹150",
    originalPrice: 299,
    offerPrice: 150,
    discount: "50%",
    save: 149,
    badgeColor: "#2E7D32",
    img: "/images/hair_soap_details.jpg",
    category: "hair",
  },
  {
    id: 3,
    rating: 4.9,
    reviews: 112,
    price: "₹150",
    originalPrice: 299,
    offerPrice: 150,
    discount: "50%",
    save: 149,
    badgeColor: "#C98A73",
    img: "/images/body_soap_details.jpg",
    category: "skin",
  },
  {
    id: 4,
    rating: 4.7,
    reviews: 76,
    price: "₹165",
    originalPrice: 399,
    offerPrice: 165,
    discount: "59%",
    save: 234,
    badgeColor: "#1B5E20",
    img: "/images/body_wash_details.jpg",
    category: "skin",
  },
  {
    id: 5,
    rating: 4.9,
    reviews: 140,
    price: "₹625",
    originalPrice: 995,
    offerPrice: 625,
    discount: "37%",
    save: 370,
    badgeColor: "#A9745B",
    img: "/images/hair_oil_details.jpg",
    category: "hair",
  },
];

interface SubPageHeaderProps {
  title: string;
  subtitle?: string;
}

function SubPageHeader({ title, subtitle }: SubPageHeaderProps) {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, rgba(46,91,28,0.92) 0%, rgba(21,47,13,0.95) 100%), url('/images/herbal_bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff",
        padding: "120px 0 80px 0",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      {/* Decorative leaf background */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "5%",
          opacity: 0.08,
          color: "#fff",
          pointerEvents: "none",
          transform: "rotate(45deg)",
        }}
      >
        <Leaf size={160} strokeWidth={1} />
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          left: "5%",
          opacity: 0.06,
          color: "#fff",
          pointerEvents: "none",
          transform: "rotate(-30deg)",
        }}
      >
        <Leaf size={120} strokeWidth={1} />
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <h1
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 750,
            fontSize: "clamp(32px, 5vw, 48px)",
            color: "#FFF8F0",
            marginBottom: "8px",
            letterSpacing: "-0.5px",
          }}
        >
          {title}
        </h1>
        <div className="flex items-center justify-center gap-1.5 mb-6 text-white/30">
          <div className="h-[1px] w-12 bg-current" />
          <Leaf size={16} className="text-[#C8A96A]" />
          <div className="h-[1px] w-12 bg-current" />
        </div>
        {subtitle && (
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "15px",
              color: "#C8A96A",
              fontWeight: 500,
              maxWidth: "600px",
              margin: "0 auto",
              opacity: 0.9,
            }}
          >
            {subtitle}
          </p>
        )}
        <div
          style={{
            width: "50px",
            height: "3px",
            background: "#C8A96A",
            margin: "20px auto 0 auto",
            borderRadius: "2px",
          }}
        />
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<"en" | "mr">("en");
  const [currentPage, setCurrentPage] = useState<"home" | "about" | "products" | "quiz" | "events" | "reviews" | "contact" | "admin" | "tracking">("home");
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [products, setProducts] = useState(() => {
    const migrationKey = "suaadi_catalog_cleaned_v2";
    const hasMigrated = localStorage.getItem(migrationKey) === "true";
    
    if (!hasMigrated) {
      localStorage.setItem("suaadi_products", JSON.stringify(initialProducts));
      localStorage.setItem(migrationKey, "true");
      return initialProducts;
    }

    const saved = localStorage.getItem("suaadi_products");
    if (saved) {
      const parsed = JSON.parse(saved);
      // Fallback check: if somehow it got corrupted or is missing the new price fields
      if (parsed.length > 0 && !parsed[0].hasOwnProperty("originalPrice")) {
        localStorage.setItem("suaadi_products", JSON.stringify(initialProducts));
        return initialProducts;
      }
      return parsed;
    }
    return initialProducts;
  });
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number | null>(null);

  const handlePageChange = (page: typeof currentPage) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const t = translations[lang];

  // Map our dynamic ratings/reviews state with the active language translations
  const translatedProducts: Product[] = products.map((p) => {
    const translation = t.products.list.find((item) => item.id === p.id) || t.products.list[0];
    return {
      ...p,
      name: translation.name,
      tagline: translation.tagline,
      desc: translation.desc,
      badge: translation.badge,
    } as Product;
  });

  const selectedProduct = selectedProductId !== null
    ? translatedProducts.find((p) => p.id === selectedProductId) || null
    : null;

  // Load products and apply ratings from localStorage
  const loadProducts = () => {
    const saved = localStorage.getItem("suaadi_products");
    const rawProducts = saved ? JSON.parse(saved) : initialProducts;
    
    // Apply dynamic ratings from review records
    const ratedProducts = rawProducts.map((p: any) => {
      const savedReviews = localStorage.getItem(`suaadi_reviews_${p.id}`);
      if (savedReviews) {
        const productReviews = JSON.parse(savedReviews);
        if (productReviews.length > 0) {
          const totalRating = productReviews.reduce((sum: number, r: any) => sum + r.rating, 0);
          const avg = parseFloat((totalRating / productReviews.length).toFixed(1));
          return { ...p, rating: avg, reviews: productReviews.length };
        }
      }
      return p;
    });

    setProducts(ratedProducts);
  };

  useEffect(() => {
    loadProducts();

    // Listen to custom updates from Admin Dashboard
    const handleRecalculate = (e: any) => {
      const { productId, rating, reviewsCount } = e.detail;
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, rating, reviews: reviewsCount } : p))
      );
    };

    const handleReviewsUpdated = () => {
      loadProducts();
    };

    const handleProductsUpdated = () => {
      loadProducts();
    };

    const handleGoToQuiz = () => {
      setCurrentPage("quiz");
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("suaadi_rating_recalculated", handleRecalculate);
    window.addEventListener("suaadi_reviews_updated", handleReviewsUpdated);
    window.addEventListener("suaadi_products_updated", handleProductsUpdated);
    window.addEventListener("suaadi_go_to_quiz", handleGoToQuiz);

    return () => {
      window.removeEventListener("suaadi_rating_recalculated", handleRecalculate);
      window.removeEventListener("suaadi_reviews_updated", handleReviewsUpdated);
      window.removeEventListener("suaadi_products_updated", handleProductsUpdated);
      window.removeEventListener("suaadi_go_to_quiz", handleGoToQuiz);
    };
  }, []);

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number) => {
    const priceNum = parseInt(product.price.replace(/[^\d]/g, ""));
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prevItems,
        {
          id: product.id,
          name: product.name,
          price: priceNum,
          quantity: quantity,
          img: product.img,
          tagline: product.tagline,
        },
      ];
    });

    // Animate cart badge
    const badgeEvent = new CustomEvent("suaadi_cart_badge_bounce");
    window.dispatchEvent(badgeEvent);

    // Confetti pop!
    confetti({
      particleCount: 40,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ["#4F7D1B", "#C8A96A"],
    });
    confetti({
      particleCount: 40,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ["#4F7D1B", "#C8A96A"],
    });
  };

  const handleUpdateCartQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveCartItem = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleCheckoutSuccess = (orderDetails: any) => {
    // Save order details to localStorage
    const savedOrders = localStorage.getItem("suaadi_orders");
    const currentOrders = savedOrders ? JSON.parse(savedOrders) : [];
    const newOrderId = `ORD-${Date.now()}`;
    const newOrder = {
      ...orderDetails,
      id: newOrderId,
      date: new Date().toISOString().replace("T", " ").substring(0, 19),
      status: "Pending",
    };
    const updatedOrders = [newOrder, ...currentOrders];
    localStorage.setItem("suaadi_orders", JSON.stringify(updatedOrders));

    // Notify the admin panel to reload orders
    window.dispatchEvent(new CustomEvent("suaadi_orders_updated"));

    // Large celebratory confetti
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#4F7D1B", "#C8A96A", "#25D366", "#ffffff"],
    });

    // Set tracking context and redirect directly
    setActiveOrderId(newOrderId);
    setCurrentPage("tracking");
    window.scrollTo(0, 0);
  };

  const handleReviewAdded = (productId: number, newAverageRating: number, newReviewsCount: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, rating: newAverageRating, reviews: newReviewsCount } : p
      )
    );
    // Success Confetti
    confetti({
      particleCount: 60,
      spread: 50,
      origin: { y: 0.8 },
      colors: ["#4F7D1B", "#C8A96A"],
    });
  };

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        background: "#F5F8F2",
        overflowX: "hidden",
      }}
    >
      <LoadingScreen lang={lang} />
      <Navbar
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        lang={lang}
        onLangChange={setLang}
        t={t}
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onAdminClick={() => handlePageChange("admin")}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
        >
          {currentPage === "home" && (
            <>
              <HeroSection t={t} onPageChange={handlePageChange} />
              <TrustSection t={t} lang={lang} />
              <VideoShowcase lang={lang} t={t} />
              <AboutSection
                t={t}
                isTeaser={true}
                onCtaClick={() => handlePageChange("about")}
              />
              <FeaturedProducts
                products={translatedProducts}
                onViewDetails={(p) => setSelectedProductId(p.id)}
                onAddToCart={(p) => handleAddToCart(p, 1)}
                t={t}
                isTeaser={true}
                onViewAllClick={() => handlePageChange("products")}
              />
              <Testimonials
                t={t}
                isTeaser={true}
                onViewAllClick={() => handlePageChange("reviews")}
              />
            </>
          )}

          {currentPage === "about" && (
            <>
              <SubPageHeader
                title={lang === "mr" ? "आमच्याबद्दल" : "About Us"}
                subtitle={
                  lang === "mr"
                    ? "सुआदि हर्बल डिलाइट्सची आयुर्वेदिक वारसा आणि कथा"
                    : "The Ayurvedic heritage and story of Suaadi Herbal Delights"
                }
              />
              <AboutSection
                t={t}
                isTeaser={false}
                onCtaClick={() => handlePageChange("contact")}
              />
              <WhyChooseUs t={t} />
              <IngredientsSection t={t} />
            </>
          )}

          {currentPage === "products" && (
            <>
              <SubPageHeader
                title={lang === "mr" ? "आमची उत्पादने" : "Our Products"}
                subtitle={
                  lang === "mr"
                    ? "तुमच्या केसांसाठी आणि त्वचेसाठी शुद्ध नैसर्गिक काळजी"
                    : "Pure natural care for your hair and skin"
                }
              />
              <FeaturedProducts
                products={translatedProducts}
                onViewDetails={(p) => setSelectedProductId(p.id)}
                onAddToCart={(p) => handleAddToCart(p, 1)}
                t={t}
                isTeaser={false}
              />
              <BenefitsSection t={t} />
            </>
          )}

          {currentPage === "events" && (
            <>
              <SubPageHeader
                title={lang === "mr" ? "कार्यक्रम आणि गॅलरी" : "Events & Gallery"}
                subtitle={
                  lang === "mr"
                    ? "आमची प्रदर्शने आणि उत्पादनांचे क्षणचित्रे"
                    : "Moments from our exhibitions and product showcases"
                }
              />
              <EventsGallery onImageClick={(idx) => setActiveGalleryIndex(idx)} t={t} />
            </>
          )}

          {currentPage === "quiz" && (
            <>
              <SubPageHeader
                title={lang === "mr" ? "आयुर्वेदिक सल्ला" : "Ayurvedic Consultation"}
                subtitle={
                  lang === "mr"
                    ? "तुमच्या त्वचा आणि केसांसाठी योग्य दिनचर्या शोधा"
                    : "Find the perfect daily routine for your skin and hair"
                }
              />
              <RoutineQuiz
                lang={lang}
                t={t}
                products={translatedProducts}
                onAddBundleToCart={(bundleItem) => {
                  setCartItems((prevItems) => {
                    const existing = prevItems.find((item) => item.id === bundleItem.id);
                    if (existing) {
                      return prevItems.map((item) =>
                        item.id === bundleItem.id ? { ...item, quantity: item.quantity + 1 } : item
                      );
                    }
                    return [...prevItems, bundleItem];
                  });
                  setIsCartOpen(true);

                  // Animate cart badge
                  const badgeEvent = new CustomEvent("suaadi_cart_badge_bounce");
                  window.dispatchEvent(badgeEvent);

                  // Confetti pop!
                  confetti({
                    particleCount: 80,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ["#4F7D1B", "#C8A96A"],
                  });
                }}
                onAddToCart={handleAddToCart}
                onNavigateToProducts={() => handlePageChange("products")}
              />
            </>
          )}

          {currentPage === "reviews" && (
            <>
              <SubPageHeader
                title={lang === "mr" ? "ग्राहकांचे अभिप्राय" : "Customer Reviews"}
                subtitle={
                  lang === "mr"
                    ? "सुआदि हर्बल उत्पादनांविषयी आमच्या ग्राहकांचे मत"
                    : "What our customers say about Suaadi Herbal products"
                }
              />
              <Testimonials t={t} isTeaser={false} />
            </>
          )}

          {currentPage === "contact" && (
            <>
              <SubPageHeader
                title={lang === "mr" ? "संपर्क" : "Contact Us"}
                subtitle={
                  lang === "mr"
                    ? "आम्हाला कधीही भेट द्या किंवा संपर्क साधा"
                    : "Reach out to us anytime for enquiries"
                }
              />
              <ContactSection t={t} />
            </>
          )}

          {currentPage === "tracking" && (
            <>
              <SubPageHeader
                title={lang === "mr" ? "ऑर्डर ट्रॅकिंग" : t.tracking.title}
                subtitle={
                  lang === "mr"
                    ? "तुमच्या खरेदीच्या ऑर्डरची सद्य स्थिती पहा"
                    : t.tracking.subtitle
                }
              />
              <OrderTracker
                lang={lang}
                t={t}
                activeOrderId={activeOrderId}
                onNavigateHome={() => handlePageChange("home")}
              />
            </>
          )}

          {currentPage === "admin" && !isAdminUnlocked && (
            <div style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyCenter: "center", padding: "40px 20px" }} className="flex justify-center items-center">
              <div
                style={{
                  background: "#fff",
                  borderRadius: "28px",
                  border: "1px solid rgba(79,125,27,0.12)",
                  padding: "48px 32px",
                  width: "100%",
                  maxWidth: "420px",
                  boxShadow: "0 10px 40px rgba(79,125,27,0.06)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    background: "linear-gradient(135deg, #4F7D1B, #2E5B1C)",
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px auto",
                    color: "#fff",
                    boxShadow: "0 4px 12px rgba(79,125,27,0.2)",
                  }}
                >
                  <Leaf size={24} className="text-[#C8A96A]" />
                </div>

                <h2
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 700,
                    fontSize: "20px",
                    color: "#2E5B1C",
                    marginBottom: "8px",
                  }}
                >
                  {lang === "mr" ? "स्टोअर व्यवस्थापक प्रवेश" : "Store Manager Access"}
                </h2>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    color: "#777",
                    marginBottom: "28px",
                  }}
                >
                  {lang === "mr" ? "पॅनेल अनलॉक करण्यासाठी व्यवस्थापक की प्रविष्ट करा" : "Enter manager access key to unlock dashboard"}
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.currentTarget;
                    const input = form.elements.namedItem("accessKey") as HTMLInputElement;
                    if (input.value === "8108005539") {
                      setIsAdminUnlocked(true);
                    } else {
                      alert(lang === "mr" ? "अवैध प्रवेश की!" : "Invalid Access Key!");
                      input.value = "";
                    }
                  }}
                  style={{ display: "flex", flexDirection: "column", gap: "16px" }}
                >
                  <input
                    type="password"
                    name="accessKey"
                    required
                    placeholder={lang === "mr" ? "प्रवेश की प्रविष्ट करा" : "Enter Access Key"}
                    style={{
                      width: "100%",
                      background: "#f9f9f9",
                      border: "1px solid #e2e2e2",
                      borderRadius: "12px",
                      padding: "12px 16px",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "14px",
                      outline: "none",
                      textAlign: "center",
                      letterSpacing: "4px",
                    }}
                    autoFocus
                  />
                  <button
                    type="submit"
                    style={{
                      background: "linear-gradient(135deg, #4F7D1B, #2E5B1C)",
                      color: "#fff",
                      fontFamily: "'Poppins', sans-serif",
                      fontSize: "14px",
                      fontWeight: 600,
                      padding: "12px",
                      borderRadius: "12px",
                      border: "none",
                      cursor: "pointer",
                      boxShadow: "0 4px 16px rgba(79,125,27,0.25)",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-1px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                  >
                    {lang === "mr" ? "पॅनेल अनलॉक करा" : "Unlock Panel"}
                  </button>
                </form>
              </div>
            </div>
          )}

          {currentPage === "admin" && isAdminUnlocked && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <Suspense fallback={
                <div style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  minHeight: "50vh",
                  color: "#2E5B1C",
                  fontFamily: "'Poppins', sans-serif",
                  gap: "12px"
                }}>
                  <Leaf className="animate-spin text-[#C8A96A]" size={36} />
                  <span style={{ fontSize: "14px", fontWeight: 600 }}>Loading Admin Panel...</span>
                </div>
              }>
                <AdminDashboard 
                  lang={lang}
                  onLogout={() => {
                    setIsAdminUnlocked(false);
                    handlePageChange("home");
                  }} 
                />
              </Suspense>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <Footer t={t} onPageChange={handlePageChange} />
      <FloatingButtons lang={lang} />

      {/* Cart Drawer Overlay */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onCheckoutSuccess={handleCheckoutSuccess}
        t={t}
        onNavigateToProducts={() => handlePageChange("products")}
      />

      {/* Product Details Modal */}
      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProductId(null)}
        onAddToCart={handleAddToCart}
        onReviewAdded={handleReviewAdded}
        t={t}
        lang={lang}
      />

      {/* Gallery Lightbox */}
      <GalleryLightbox
        images={galleryItems.map((item) => ({
          ...item,
          title: lang === "mr" && t.gallery.tags[item.tag] ? t.gallery.tags[item.tag] + " - " + item.title : item.title,
          tag: t.gallery.tags[item.tag] || item.tag,
        }))}
        activeIdx={activeGalleryIndex}
        onClose={() => setActiveGalleryIndex(null)}
        onNavigate={(idx) => setActiveGalleryIndex(idx)}
      />

      {/* Store Manager sandbox Dashboard is rendered dynamically in page viewport */}
    </div>
  );
}
