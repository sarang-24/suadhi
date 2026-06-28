import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Plus, Minus, Trash2, ShoppingBag, MessageSquare, Leaf, AlertCircle, Info } from "lucide-react";
import { TranslationDict } from "../utils/translations";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  img: string;
  tagline?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
  onClearCart: () => void;
  onCheckoutSuccess: (orderDetails: {
    customerName: string;
    phone: string;
    address: string;
    pincode: string;
    items: { id: number; name: string; price: number; quantity: number }[];
    total: number;
  }) => void;
  t: TranslationDict;
  onNavigateToProducts?: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckoutSuccess,
  t,
  onNavigateToProducts,
}: CartDrawerProps) {
  const [shippingDetails, setShippingDetails] = useState({
    name: "",
    phone: "",
    address: "",
    pincode: "",
  });
  const [error, setError] = useState("");

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 500 ? 0 : subtotal > 0 ? 50 : 0;
  const total = subtotal + deliveryFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setShippingDetails({
      ...shippingDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      setError(t.lang === "mr" ? "तुमची कार्ट रिकामी आहे" : "Your cart is empty");
      return;
    }
    if (!shippingDetails.name || !shippingDetails.phone || !shippingDetails.address || !shippingDetails.pincode) {
      setError(t.lang === "mr" ? "कृपया सर्व पत्ता तपशील भरा" : "Please fill in all delivery details");
      return;
    }
    setError("");

    // Format WhatsApp message based on active language (No emojis)
    const itemSummary = cartItems
      .map((item) => `• *${item.name}* (x${item.quantity}) — ₹${item.price * item.quantity}`)
      .join("\n");

    let message = "";

    if (t.lang === "mr") {
      message = `*सुआदि कडून नवीन ऑर्डर*
-----------------------------------
${itemSummary}
-----------------------------------
*एकूण किंमत:* ₹${subtotal}
*वितरण शुल्क:* ${deliveryFee === 0 ? "मोफत" : `₹${deliveryFee}`}
*एकूण देय रक्कम:* ₹${total}

*वितरण पत्ता तपशील:*
*नाव:* ${shippingDetails.name}
*फोन नंबर:* ${shippingDetails.phone}
*पत्ता:* ${shippingDetails.address}
*पिन कोड:* ${shippingDetails.pincode}
-----------------------------------
कृपया माझी ऑर्डर निश्चित करा. धन्यवाद!`;
    } else {
      message = `*New Order from SuAadi*
-----------------------------------
${itemSummary}
-----------------------------------
*Subtotal:* ₹${subtotal}
*Delivery Fee:* ${deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
*Total Amount:* ₹${total}

*Delivery Details:*
*Name:* ${shippingDetails.name}
*Phone:* ${shippingDetails.phone}
*Address:* ${shippingDetails.address}
*Pin Code:* ${shippingDetails.pincode}
-----------------------------------
Please confirm my order. Thank you!`;
    }

    const encodedMessage = encodeURIComponent(message);
    // Send order to the brochure WhatsApp contact number
    const whatsappUrl = `https://wa.me/918108005539?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");

    // Success action
    onCheckoutSuccess({
      customerName: shippingDetails.name,
      phone: shippingDetails.phone,
      address: shippingDetails.address,
      pincode: shippingDetails.pincode,
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      total: total,
    });
    onClearCart();
    setShippingDetails({ name: "", phone: "", address: "", pincode: "" });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-[100] cursor-pointer"
          />

          {/* Cart Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
            style={{
              fontFamily: "'Poppins', sans-serif",
              backgroundColor: "#FFF8F0",
            }}
            className="fixed top-0 right-0 h-full w-full max-w-md shadow-2xl z-[101] flex flex-col border-l border-[#4F7D1B]/10"
          >
            {/* Header */}
            <div className="p-5 border-b border-[#4F7D1B]/10 flex items-center justify-between bg-[#2E5B1C] text-white">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-[#C8A96A]" />
                <span className="font-semibold text-lg">{t.cart.title}</span>
                <span className="bg-[#C8A96A] text-white text-xs px-2 py-0.5 rounded-full font-medium">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-full hover:bg-[#152F0D] transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-16 text-stone-500 flex flex-col items-center justify-center gap-3">
                  <div className="text-[#4F7D1B]">
                    <Leaf size={48} strokeWidth={1.5} />
                  </div>
                  <p className="font-semibold text-stone-700">{t.cart.emptyTitle}</p>
                  <p className="text-sm max-w-xs text-stone-400">
                    {t.cart.emptyDesc}
                  </p>
                  <button
                    onClick={() => {
                      onClose();
                      if (onNavigateToProducts) {
                        onNavigateToProducts();
                      }
                    }}
                    className="mt-4 px-6 py-2 bg-[#2E5B1C] hover:bg-[#4F7D1B] text-white rounded-xl text-sm font-medium transition-colors shadow-md cursor-pointer"
                  >
                    {t.cart.startShopping}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Cart Items List */}
                  <div className="space-y-3">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white rounded-2xl p-3 border border-[#2E5B1C]/5 shadow-sm flex gap-3 items-center"
                      >
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover border border-stone-100"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-sm text-[#2E5B1C] truncate">
                            {item.name}
                          </h4>
                          {item.tagline && (
                            <p className="text-[10px] text-[#C8A96A] font-medium uppercase tracking-wider truncate mb-1">
                              {item.tagline}
                            </p>
                          )}
                          <p className="text-xs text-[#4F7D1B] font-semibold">
                            ₹{item.price}
                          </p>
                        </div>

                        {/* Quantity Controls & Remove */}
                        <div className="flex flex-col items-end gap-2">
                          <div className="flex items-center gap-2 border border-[#4F7D1B]/10 rounded-lg p-1 bg-stone-50">
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              className="p-1 rounded hover:bg-stone-200 transition-colors text-[#2E5B1C] cursor-pointer"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="text-xs font-semibold w-4 text-center text-[#2E5B1C]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="p-1 rounded hover:bg-stone-200 transition-colors text-[#2E5B1C] cursor-pointer"
                            >
                              <Plus size={10} />
                            </button>
                          </div>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-stone-400 hover:text-red-500 transition-colors cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pricing Summary */}
                  <div className="bg-white rounded-2xl p-4 border border-[#2E5B1C]/5 shadow-sm space-y-2 mt-6">
                    <h5 className="font-bold text-stone-700 text-sm border-b border-stone-100 pb-2 mb-2">
                      {t.cart.summaryTitle}
                    </h5>
                    <div className="flex justify-between text-xs text-stone-600">
                      <span>{t.cart.subtotal}</span>
                      <span className="font-medium">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-xs text-stone-600">
                      <span>{t.cart.delivery}</span>
                      <span className="font-medium">
                        {deliveryFee === 0 ? (
                          <span className="text-[#4F7D1B] font-semibold">{t.cart.free}</span>
                        ) : (
                          `₹${deliveryFee}`
                        )}
                      </span>
                    </div>
                    {deliveryFee > 0 && (
                      <div className="flex items-start gap-1.5 text-[10px] text-[#2E5B1C] bg-[#FFF8F0] p-2.5 rounded-lg border border-[#4F7D1B]/10">
                        <Info size={13} className="mt-0.5 flex-shrink-0 text-[#C8A96A]" />
                        <span>
                          {t.lang === "mr" ? (
                            <>
                              मोफत वितरणासाठी अजून <b>₹{500 - subtotal}</b> ची खरेदी करा.
                            </>
                          ) : (
                            <>
                              Add <b>₹{500 - subtotal}</b> more to get <b>FREE DELIVERY</b>.
                            </>
                          )}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm font-bold text-[#2E5B1C] border-t border-stone-100 pt-2 mt-2">
                      <span>{t.cart.total}</span>
                      <span>₹{total}</span>
                    </div>
                  </div>

                  {/* Checkout Form */}
                  <form
                    onSubmit={handleCheckout}
                    className="bg-white rounded-2xl p-4 border border-[#2E5B1C]/5 shadow-sm space-y-3 mt-4"
                  >
                    <h5 className="font-bold text-stone-700 text-sm border-b border-stone-100 pb-2">
                      {t.cart.infoTitle}
                    </h5>
                    {error && (
                      <div className="text-xs text-red-500 bg-red-50 p-2.5 rounded-lg border border-red-100 font-medium flex items-center gap-1.5">
                        <AlertCircle size={14} className="flex-shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}
                    <div className="space-y-2 text-xs">
                      <div>
                        <label className="font-semibold text-stone-600 mb-1 block">{t.cart.name}</label>
                        <input
                          type="text"
                          name="name"
                          value={shippingDetails.name}
                          onChange={handleInputChange}
                          placeholder={t.lang === "mr" ? "आरव मेहता" : "Aarav Mehta"}
                          required
                          className="w-full border border-stone-200 rounded-lg p-2 outline-none focus:border-[#4F7D1B]"
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-stone-600 mb-1 block">{t.cart.phone}</label>
                        <input
                          type="text"
                          name="phone"
                          value={shippingDetails.phone}
                          onChange={handleInputChange}
                          placeholder={t.lang === "mr" ? "+९१ ९८७६५ ४३२१०" : "+91 98765 43210"}
                          required
                          className="w-full border border-stone-200 rounded-lg p-2 outline-none focus:border-[#4F7D1B]"
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-stone-600 mb-1 block">{t.cart.address}</label>
                        <textarea
                          name="address"
                          value={shippingDetails.address}
                          onChange={handleInputChange}
                          placeholder={t.lang === "mr" ? "फ्लॅट क्र., इमारत, रस्ता, परिसर" : "Flat No, Building, Street, Area"}
                          rows={2}
                          required
                          className="w-full border border-stone-200 rounded-lg p-2 outline-none focus:border-[#4F7D1B] resize-none"
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-stone-600 mb-1 block">{t.cart.pincode}</label>
                        <input
                          type="text"
                          name="pincode"
                          value={shippingDetails.pincode}
                          onChange={handleInputChange}
                          placeholder="400001"
                          required
                          className="w-full border border-stone-200 rounded-lg p-2 outline-none focus:border-[#4F7D1B]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-3 bg-[#25D366] hover:bg-[#20ba59] text-white py-3 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 cursor-pointer"
                    >
                      <MessageSquare size={16} /> {t.cart.checkout}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
