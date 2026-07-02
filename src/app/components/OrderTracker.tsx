import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  CheckCircle, 
  Clock, 
  Truck, 
  Home, 
  Search, 
  MessageSquare, 
  Leaf, 
  AlertCircle,
  FileText,
  User,
  Phone,
  MapPin
} from "lucide-react";

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  pincode: string;
  items: OrderItem[];
  total: number;
  date: string;
  status: "Pending" | "Completed";
}

interface OrderTrackerProps {
  lang: "en" | "mr";
  t: any;
  activeOrderId: string | null;
  onNavigateHome: () => void;
}

export function OrderTracker({ lang, t, activeOrderId, onNavigateHome }: OrderTrackerProps) {
  const [searchId, setSearchId] = useState("");
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const loadOrder = (orderId: string) => {
    setErrorMsg("");
    const savedOrders = localStorage.getItem("suaadi_orders");
    if (savedOrders) {
      const orders: Order[] = JSON.parse(savedOrders);
      const found = orders.find((o) => o.id.trim() === orderId.trim());
      if (found) {
        setCurrentOrder(found);
      } else {
        setCurrentOrder(null);
        setErrorMsg(t.tracking.orderNotFound);
      }
    } else {
      setCurrentOrder(null);
      setErrorMsg(t.tracking.orderNotFound);
    }
    setSearched(true);
  };

  useEffect(() => {
    if (activeOrderId) {
      loadOrder(activeOrderId);
      setSearchId(activeOrderId);
    } else {
      setCurrentOrder(null);
      setSearched(false);
      setErrorMsg("");
    }
  }, [activeOrderId]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;
    loadOrder(searchId.trim());
  };

  const handleWhatsAppInquiry = () => {
    if (!currentOrder) return;
    const msg = lang === "mr"
      ? `नमस्ते! मी माझ्या ऑर्डरबद्दल चौकशी करत आहे. ऑर्डर आयडी: ${currentOrder.id}. सध्याची डिलिव्हरी स्थिती काय आहे?`
      : `Hi! I'm enquiring about my order status. Order ID: ${currentOrder.id}. Can you check its status?`;
    window.open(`https://wa.me/918108005539?text=${encodeURIComponent(msg)}`, "_blank");
  };

  // Determine timeline steps based on status and dates
  const getTimelineSteps = (order: Order) => {
    const isCompleted = order.status === "Completed";
    
    // Parse order date
    const orderTime = new Date(order.date.replace(" ", "T")).getTime();
    const timeElapsed = Date.now() - orderTime;
    const isMoreThanOneDay = timeElapsed > 24 * 3600000;
    const isMoreThanTwoDays = timeElapsed > 48 * 3600000;

    return [
      {
        title: t.tracking.orderPlaced,
        desc: t.tracking.orderPlacedDesc,
        status: "complete", // always complete
        icon: CheckCircle,
      },
      {
        title: t.tracking.processing,
        desc: t.tracking.processingDesc,
        status: isCompleted ? "complete" : "active",
        icon: Leaf,
      },
      {
        title: t.tracking.dispatched,
        desc: t.tracking.dispatchedDesc,
        status: isCompleted ? (isMoreThanOneDay ? "complete" : "active") : "pending",
        icon: Truck,
      },
      {
        title: t.tracking.delivered,
        desc: t.tracking.deliveredDesc,
        status: isCompleted && isMoreThanTwoDays ? "complete" : (isCompleted && isMoreThanOneDay ? "active" : "pending"),
        icon: CheckCircle,
      },
    ];
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Lookup view if no order is selected or not found */}
      <div
        style={{
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(79,125,27,0.12)",
          borderRadius: "28px",
          padding: "36px 28px",
          boxShadow: "0 10px 40px rgba(79,125,27,0.05)",
          marginBottom: "32px",
        }}
      >
        <h2 className="font-serif font-bold text-xl md:text-2xl text-[#2E5B1C] mb-2 text-center flex items-center justify-center gap-2">
          <Truck size={24} className="text-[#C8A96A]" />
          {t.tracking.title}
        </h2>
        <p className="text-stone-500 text-xs md:text-sm text-center mb-8 max-w-md mx-auto leading-relaxed">
          {t.tracking.subtitle}
        </p>

        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-400">
              <Search size={18} />
            </span>
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder={t.tracking.lookupPlaceholder}
              required
              style={{
                width: "100%",
                background: "#f9f9f9",
                border: "1px solid #e2e2e2",
                borderRadius: "16px",
                padding: "14px 16px 14px 44px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                outline: "none",
                transition: "border-color 0.2s, box-shadow 0.2s",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#4F7D1B";
                e.target.style.boxShadow = "0 0 0 3px rgba(79,125,27,0.08)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#e2e2e2";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              background: "linear-gradient(135deg, #4F7D1B, #2E5B1C)",
              color: "#fff",
              fontWeight: 600,
              padding: "14px 28px",
              borderRadius: "16px",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 4px 16px rgba(79,125,27,0.2)",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-1px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            className="text-sm font-sans flex items-center justify-center gap-2"
          >
            {t.tracking.trackBtn}
          </button>
        </form>

        {errorMsg && (
          <div className="max-w-xl mx-auto mt-5 text-xs text-red-600 bg-red-50 p-4 rounded-2xl border border-red-100 flex items-start gap-2.5">
            <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">{errorMsg}</p>
              <p className="mt-1 text-stone-500">{t.tracking.orderNotFoundDesc}</p>
            </div>
          </div>
        )}
      </div>

      {/* Tracked Order Details */}
      {currentOrder && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          {/* Order Status Timeline Card */}
          <div
            style={{
              background: "#ffffff",
              border: "1px solid rgba(79,125,27,0.1)",
              borderRadius: "28px",
              padding: "36px 24px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.03)",
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-5 mb-8">
              <div>
                <span className="text-xs text-stone-400 font-bold uppercase tracking-wider">
                  {t.tracking.orderIdLabel}
                </span>
                <h3 className="font-bold text-lg text-[#2E5B1C] select-all">
                  {currentOrder.id}
                </h3>
              </div>
              <div className="flex flex-col sm:items-end">
                <span className="text-xs text-stone-400 font-bold uppercase tracking-wider">
                  Order Status
                </span>
                <span 
                  style={{
                    backgroundColor: currentOrder.status === "Completed" ? "#E8F5E9" : "#FFF3E0",
                    color: currentOrder.status === "Completed" ? "#2E7D32" : "#E65100",
                  }}
                  className="px-3 py-1 rounded-full text-xs font-bold mt-1 inline-block"
                >
                  {currentOrder.status === "Completed" ? t.tracking.statusCompleted : t.tracking.statusPending}
                </span>
              </div>
            </div>

            {/* Interactive Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative pt-2">
              {/* Horizontal Line for Desktop (Hidden on mobile) */}
              <div className="absolute top-6 left-8 right-8 h-1 bg-stone-100 hidden md:block z-0" />

              {getTimelineSteps(currentOrder).map((step, idx) => {
                const StepIcon = step.icon;
                const isComplete = step.status === "complete";
                const isActive = step.status === "active";

                return (
                  <div key={idx} className="flex md:flex-col items-start md:items-center text-left md:text-center relative z-10 gap-4 md:gap-2">
                    {/* Visual Indicator Circle */}
                    <div
                      style={{
                        backgroundColor: isComplete ? "#4F7D1B" : (isActive ? "#C8A96A" : "#f5f5f5"),
                        color: isComplete || isActive ? "#ffffff" : "#bbb",
                        boxShadow: isActive ? "0 0 0 5px rgba(200,169,106,0.18)" : "none",
                      }}
                      className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                    >
                      {isComplete ? (
                        <CheckCircle size={22} className="text-white" />
                      ) : (
                        <StepIcon size={20} className={isActive ? "animate-pulse" : ""} />
                      )}
                    </div>

                    {/* Step Content */}
                    <div className="flex-1 min-w-0">
                      <h4 
                        style={{ color: isComplete || isActive ? "#2E5B1C" : "#999" }}
                        className="font-bold text-sm md:text-base leading-tight mb-1"
                      >
                        {step.title}
                      </h4>
                      <p className="text-[11px] text-stone-500 leading-snug">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Estimated Delivery Note */}
            <div className="mt-10 border-t border-stone-100 pt-6 text-center text-xs text-stone-400 font-semibold italic">
              {currentOrder.status === "Completed" 
                ? "Shipped on: " + currentOrder.date.substring(0, 10) 
                : t.tracking.estimatedDelivery}
            </div>
          </div>

          {/* Invoice Receipt and Details Layout Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Invoice Details */}
            <div
              style={{
                background: "#ffffff",
                border: "1px solid rgba(79,125,27,0.1)",
                borderRadius: "28px",
                padding: "28px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.03)",
              }}
            >
              <h4 className="font-serif font-bold text-base text-[#2E5B1C] mb-4 border-b border-stone-100 pb-3 flex items-center gap-2">
                <FileText size={18} className="text-[#C8A96A]" />
                {t.tracking.summaryTitle}
              </h4>

              <div className="space-y-4">
                <div className="space-y-3">
                  {currentOrder.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-xs text-stone-600">
                      <div>
                        <span className="font-semibold text-stone-800">{item.name}</span>
                        <span className="text-stone-400 font-bold ml-1.5">x{item.quantity}</span>
                      </div>
                      <span className="font-semibold text-[#2E5B1C]">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-stone-100 pt-3 mt-3 flex justify-between items-baseline">
                  <span className="font-bold text-stone-800 text-sm">Total Invoice Amount</span>
                  <span className="font-bold text-[#2E5B1C] text-xl">₹{currentOrder.total}</span>
                </div>
              </div>
            </div>

            {/* Delivery address details */}
            <div
              style={{
                background: "#ffffff",
                border: "1px solid rgba(79,125,27,0.1)",
                borderRadius: "28px",
                padding: "28px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.03)",
              }}
            >
              <h4 className="font-serif font-bold text-base text-[#2E5B1C] mb-4 border-b border-stone-100 pb-3 flex items-center gap-2">
                <MapPin size={18} className="text-[#C8A96A]" />
                {t.tracking.deliveryDetails}
              </h4>

              <div className="space-y-3 text-xs text-stone-600">
                <div className="flex gap-2.5 items-start">
                  <User size={15} className="text-[#4F7D1B] mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-bold text-stone-800">{currentOrder.customerName}</div>
                  </div>
                </div>
                <div className="flex gap-2.5 items-start">
                  <Phone size={15} className="text-[#4F7D1B] mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">{currentOrder.phone}</div>
                  </div>
                </div>
                <div className="flex gap-2.5 items-start">
                  <MapPin size={15} className="text-[#4F7D1B] mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="leading-relaxed">{currentOrder.address}</div>
                    <div className="font-bold mt-1 text-[#2E5B1C]">Pincode: {currentOrder.pincode}</div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Help WhatsApp Banner */}
          <div
            style={{
              background: "linear-gradient(135deg, #FFF8F0 0%, #E8F5E9 100%)",
              border: "1px solid rgba(79,125,27,0.15)",
              borderRadius: "24px",
              padding: "20px 24px",
              display: "flex",
              flexDirection: "column",
              smFlexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
            }}
            className="flex flex-col sm:flex-row items-center justify-between"
          >
            <div className="text-center sm:text-left">
              <h4 className="font-bold text-[#2E5B1C] text-sm md:text-base flex items-center gap-1.5 justify-center sm:justify-start">
                <MessageSquare size={16} className="text-[#25D366]" />
                {t.tracking.needHelp}
              </h4>
              <p className="text-xs text-stone-500 mt-1 max-w-sm">
                {t.tracking.needHelpDesc}
              </p>
            </div>
            <button
              onClick={handleWhatsAppInquiry}
              style={{
                background: "#25D366",
                color: "#fff",
                fontWeight: 600,
                padding: "10px 20px",
                borderRadius: "12px",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 2px 10px rgba(37,211,102,0.2)",
                transition: "opacity 0.2s",
              }}
              className="text-xs flex items-center justify-center gap-1.5 hover:opacity-95 cursor-pointer w-full sm:w-auto"
            >
              <MessageSquare size={14} /> WhatsApp Support
            </button>
          </div>
        </motion.div>
      )}

      {/* Return Home Button */}
      <div className="flex justify-center mt-10">
        <button
          onClick={onNavigateHome}
          className="flex items-center gap-2 text-stone-500 hover:text-[#2E5B1C] font-semibold text-sm transition-colors cursor-pointer"
        >
          <Home size={16} /> {t.tracking.backToHome}
        </button>
      </div>
    </div>
  );
}
