import { useState, useEffect } from "react";
import { 
  Shield, Mail, Star, Trash2, RotateCcw, Database, Leaf, 
  TrendingUp, ShoppingBag, Package, Plus, CheckCircle, Clock, Users, IndianRupee
} from "lucide-react";

interface Enquiry {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}

interface Review {
  productId: number;
  productName: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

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

interface AdminDashboardProps {
  onLogout: () => void;
  lang?: "en" | "mr";
}

const adminTranslations = {
  en: {
    panelTitle: "Store Management Panel",
    sandboxBadge: "Simulated Sandbox",
    lockExit: "Lock & Exit",
    tabRevenue: "Revenue Analytics",
    tabOrders: "Client Orders",
    tabProducts: "Manage Catalog",
    tabEnquiries: "Client Enquiries",
    tabReviews: "Product Reviews",
    tabDatabase: "Sandbox Controls",
    totalRevenue: "Total Revenue",
    totalSales: "Total Sales",
    avgOrderValue: "Average Order Value",
    topPerforming: "Top Performing Products",
    noSalesData: "No sales data available yet.",
    monthlyMilestones: "Monthly Sales Milestones",
    milestoneDesc: "Track current progress against monthly targets. Simulated goal of ₹10,000 in monthly Ayurvedic volume.",
    monthlyGoal: "Monthly Sales Goal",
    reached: "reached",
    target: "Target",
    noOrders: "No customer orders found",
    noOrdersDesc: "Check out items from the storefront cart to record client details and orders here in real time.",
    orderTotal: "Total",
    phone: "Phone",
    pincode: "Pin Code",
    address: "Address",
    purchasedItems: "Purchased Items",
    completed: "Completed",
    pending: "Pending",
    cancelOrder: "Cancel Order",
    addNewProduct: "Add New Product",
    productName: "Product Name *",
    productNamePlaceholder: "E.g., Herbal Aloe Vera Soap",
    tagline: "Tagline *",
    taglinePlaceholder: "E.g., Pure Hydration & Calming Formula",
    category: "Category *",
    hairCare: "Hair Care",
    skinCare: "Skin Care",
    price: "Price *",
    pricePlaceholder: "E.g., 249",
    description: "Description *",
    descPlaceholder: "Summarize the product's benefits...",
    badge: "Badge",
    badgePlaceholder: "New, Popular, Premium",
    badgeColor: "Badge Color",
    deepGreen: "Deep Green",
    softGold: "Soft Gold",
    peachRose: "Peach Rose",
    naturalBrown: "Natural Brown",
    darkOlive: "Dark Olive",
    graphicImage: "Graphic Image Card *",
    addProductBtn: "Add Product to Shop",
    catalogTitle: "Storefront Catalog Products",
    deleteCatalog: "Delete from Catalog",
    noEnquiries: "No enquiries found",
    noEnquiriesDesc: "Submit the Contact Form on the page to see your messages appear here instantly.",
    subject: "Subject",
    deleteEnquiry: "Delete enquiry",
    noReviews: "No reviews found",
    noReviewsDesc: "Submit a review inside the Product Details modal to see it listed here.",
    deleteReview: "Delete review",
    localSandboxTitle: "Local Sandbox Settings",
    localSandboxDesc: "This interface interacts directly with the browser's `localStorage` state, simulating a database layer. Use the controls below to clean or seed mock customer orders and enquiries for testing.",
    seedMockBtn: "Seed Mock Database",
    resetSandboxBtn: "Reset Sandbox Data",
    footerText: "Suaadi Ayurvedic Store Manager Sandbox Console • Built with and Lucide-React",
    alertFillFields: "Please fill in all required fields.",
    alertProductAdded: "New product added to catalog successfully!",
    alertConfirmDeleteProd: "Are you sure you want to delete this product from the storefront catalog?",
    alertConfirmResetDb: "Are you sure you want to reset all sandbox database records? This will delete all custom orders, enquiries, products, and reviews.",
    alertDbReset: "Simulated database fully reset.",
    alertMockSeeded: "Mock enquiries and client orders successfully seeded into local database!",
    units: "units",
    ordersCount: "Orders",
  },
  mr: {
    panelTitle: "स्टोअर व्यवस्थापन पॅनेल",
    sandboxBadge: "सिम्युलेटेड सँडबॉक्स",
    lockExit: "लॉक आणि बाहेर पडा",
    tabRevenue: "महसूल विश्लेषण",
    tabOrders: "ग्राहक ऑर्डर्स",
    tabProducts: "कॅटलॉग व्यवस्थापित करा",
    tabEnquiries: "ग्राहक चौकशी",
    tabReviews: "उत्पादन पुनरावलोकने",
    tabDatabase: "सँडबॉक्स नियंत्रणे",
    totalRevenue: "एकूण महसूल",
    totalSales: "एकूण विक्री",
    avgOrderValue: "सरासरी ऑर्डर मूल्य",
    topPerforming: "सर्वोत्तम कामगिरी करणारी उत्पादने",
    noSalesData: "अद्याप विक्रीचा कोणताही डेटा उपलब्ध नाही.",
    monthlyMilestones: "मासिक विक्रीचे टप्पे",
    milestoneDesc: "मासिक हर्बल उद्दिष्टांच्या विरूद्ध सद्य प्रगतीचा मागोवा घ्या. मासिक ₹१०,००० आयुर्वेदिक विक्रीचे लक्ष्य.",
    monthlyGoal: "मासिक विक्री ध्येय",
    reached: "पूर्ण झाले",
    target: "लक्ष्य",
    noOrders: "कोणतीही ग्राहक ऑर्डर सापडली नाही",
    noOrdersDesc: "येथे रिअल टाईममध्ये ग्राहकांचे तपशील आणि ऑर्डर्स नोंदवण्यासाठी स्टोअरफ्रंट कार्टमधून वस्तू खरेदी करा.",
    orderTotal: "एकूण",
    phone: "फोन",
    pincode: "पिन कोड",
    address: "पत्ता",
    purchasedItems: "खरेदी केलेल्या वस्तू",
    completed: "पूर्ण झाले",
    pending: "प्रलंबित",
    cancelOrder: "ऑर्डर रद्द करा",
    addNewProduct: "नवीन उत्पादन जोडा",
    productName: "उत्पादनाचे नाव *",
    productNamePlaceholder: "उदा., हर्बल कोरफड साबण",
    tagline: "टॅगलाईन *",
    taglinePlaceholder: "उदा., शुद्ध हायड्रेशन आणि शांत फॉर्म्युला",
    category: "वर्ग *",
    hairCare: "केसांची काळजी",
    skinCare: "त्वचेची काळजी",
    price: "किंमत *",
    pricePlaceholder: "उदा., २४९",
    description: "वर्णन *",
    descPlaceholder: "उत्पादनाच्या फायद्यांचा सारांश द्या...",
    badge: "बॅज",
    badgePlaceholder: "नवीन, लोकप्रिय, प्रीमियम",
    badgeColor: "बॅज रंग",
    deepGreen: "गडद हिरवा",
    softGold: "मऊ सोनेरी",
    peachRose: "पीच गुलाब",
    naturalBrown: "नैसर्गिक तपकिरी",
    darkOlive: "गडद ऑलिव्ह",
    graphicImage: "उत्पादन चित्र कार्ड *",
    addProductBtn: "कॅटलॉगमध्ये उत्पादन जोडा",
    catalogTitle: "स्टोअरफ्रंट कॅटलॉग उत्पादने",
    deleteCatalog: "कॅटलॉग मधून काढा",
    noEnquiries: "कोणतीही चौकशी सापडली नाही",
    noEnquiriesDesc: "तुमचे संदेश येथे त्वरित पाहण्यासाठी पृष्ठावरील संपर्क फॉर्म सबमिट करा.",
    subject: "विषय",
    deleteEnquiry: "चौकशी डिलीट करा",
    noReviews: "कोणतीही पुनरावलोकने सापडली नाहीत",
    noReviewsDesc: "पुनरावलोकन येथे सूचीबद्ध पाहण्यासाठी उत्पादन तपशील विंडोमध्ये पुनरावलोकन सबमिट करा.",
    deleteReview: "पुनरावलोकन डिलीट करा",
    localSandboxTitle: "स्थानिक सँडबॉक्स सेटिंग्ज",
    localSandboxDesc: "हा इंटरफेस थेट ब्राउझरच्या `localStorage` शी जोडलेला आहे. चाचणीसाठी बनावट ग्राहक चौकशी आणि ऑर्डर्स भरण्यासाठी किंवा काढून टाकण्यासाठी खालील नियंत्रणे वापरा.",
    seedMockBtn: "बनावट डेटा लोड करा (सीड)",
    resetSandboxBtn: "सँडबॉक्स डेटा रीसेट करा",
    footerText: "सुआदि आयुर्वेदिक स्टोअर व्यवस्थापक सँडबॉक्स कन्सोल • तयार केले आहे आणि ल्युसिड-रिएक्ट सह",
    alertFillFields: "कृपया सर्व आवश्यक फील्ड भरा.",
    alertProductAdded: "नवीन उत्पादन कॅटलॉगमध्ये यशस्वीरित्या जोडले गेले!",
    alertConfirmDeleteProd: "तुम्हाला खरोखर हे उत्पादन स्टोअरफ्रंट कॅटलॉग मधून हटवायचे आहे का?",
    alertConfirmResetDb: "तुम्हाला खरोखर सर्व सँडबॉक्स डेटाबेस रेकॉर्ड रीसेट करायचे आहेत का? यामुळे सर्व सानुकूल ऑर्डर्स, चौकशी, उत्पादने आणि पुनरावलोकने हटवली जातील.",
    alertDbReset: "सिम्युलेटेड डेटाबेस पूर्णपणे रीसेट केला गेला आहे.",
    alertMockSeeded: "बनावट चौकशी आणि ग्राहक ऑर्डर्स स्थानिक डेटाबेसमध्ये यशस्वीरित्या लोड केले गेले आहेत!",
    units: "नग",
    ordersCount: "ऑर्डर्स",
  }
};

const defaultProducts: Product[] = [
  {
    id: 1,
    name: "Herbal Shampoo",
    tagline: "Neem & Shikakai Formula",
    desc: "Strengthens hair roots and helps reduce hair fall. Adds natural shine and improves hair texture.",
    rating: 4.9,
    reviews: 128,
    price: "₹170",
    originalPrice: 399,
    offerPrice: 170,
    discount: "57%",
    save: 229,
    badge: "Limited Offer",
    badgeColor: "#C8A96A",
    img: "/images/shampoo_details.jpg",
    category: "hair",
  },
  {
    id: 2,
    name: "Herbal Hair Soap",
    tagline: "Tulsi & Fenugreek Blend",
    desc: "Gently cleanses scalp and helps Control Dandruff. Supports Stronger, Healthier, Naturally Nourished Hair.",
    rating: 4.8,
    reviews: 95,
    price: "₹150",
    originalPrice: 299,
    offerPrice: 150,
    discount: "50%",
    save: 149,
    badge: "Natural",
    badgeColor: "#2E7D32",
    img: "/images/hair_soap_details.jpg",
    category: "hair",
  },
  {
    id: 3,
    name: "Herbal Body Soap",
    tagline: "Turmeric & Aloe Vera",
    desc: "Deeply cleanses and helps maintain skin's natural moisture. Keeps skin healthy, smooth, and protected every day.",
    rating: 4.9,
    reviews: 112,
    price: "₹150",
    originalPrice: 299,
    offerPrice: 150,
    discount: "50%",
    save: 149,
    badge: "Organic",
    badgeColor: "#C98A73",
    img: "/images/body_soap_details.jpg",
    category: "skin",
  },
  {
    id: 4,
    name: "Herbal Body Wash",
    tagline: "Honey & Rose Formula",
    desc: "Gently cleanses skin while nourishing it with herbal extracts. Leaves skin fresh, soft, and naturally glowing.",
    rating: 4.7,
    reviews: 76,
    price: "₹165",
    originalPrice: 399,
    offerPrice: 165,
    discount: "59%",
    save: 234,
    badge: "Hot Deal",
    badgeColor: "#1B5E20",
    img: "/images/body_wash_details.jpg",
    category: "skin",
  },
  {
    id: 5,
    name: "Herbal Hair Oil",
    tagline: "Bhringraj & Amla Infusion",
    desc: "A Natural Herbal Hair Oil that strengthens hair, promotes healthy growth, and adds a Natural shine.",
    rating: 4.9,
    reviews: 140,
    price: "₹625",
    originalPrice: 995,
    offerPrice: 625,
    discount: "37%",
    save: 370,
    badge: "Best Seller",
    badgeColor: "#A9745B",
    img: "/images/hair_oil_details.jpg",
    category: "hair",
  },
];

const availableImages = [
  { path: "/images/shampoo_details.jpg", label: "Herbal Shampoo (Bottle)" },
  { path: "/images/hair_soap_details.jpg", label: "Herbal Hair Soap" },
  { path: "/images/body_soap_details.jpg", label: "Herbal Body Soap" },
  { path: "/images/body_wash_details.jpg", label: "Herbal Body Wash" },
  { path: "/images/hair_oil_details.jpg", label: "Herbal Hair Oil" },
  { path: "/images/all_products.jpg", label: "Full Lineup Tabletop" },
  { path: "/images/ayurveda_composition.png", label: "Ayurvedic Tray Composition" },
];

export function AdminDashboard({ onLogout, lang = "en" }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"revenue" | "orders" | "products" | "enquiries" | "reviews" | "database">("revenue");
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [productsList, setProductsList] = useState<Product[]>([]);

  const t = adminTranslations[lang] || adminTranslations.en;

  // Form states
  const [newProduct, setNewProduct] = useState({
    name: "",
    tagline: "",
    category: "hair" as "hair" | "skin",
    price: "",
    desc: "",
    badge: "New",
    badgeColor: "#2E7D32",
    img: "/images/shampoo_details.jpg",
  });

  const loadData = () => {
    // Load enquiries
    const savedEnquiries = localStorage.getItem("suaadi_enquiries");
    setEnquiries(savedEnquiries ? JSON.parse(savedEnquiries) : []);

    // Load orders
    const savedOrders = localStorage.getItem("suaadi_orders");
    setOrders(savedOrders ? JSON.parse(savedOrders) : []);

    // Load products
    const savedProducts = localStorage.getItem("suaadi_products");
    const currentProds = savedProducts ? JSON.parse(savedProducts) : defaultProducts;
    setProductsList(currentProds);

    // Map names for reviews moderation
    const productNames: Record<number, string> = {};
    currentProds.forEach((p: Product) => {
      productNames[p.id] = p.name;
    });

    // Load reviews
    const allReviews: Review[] = [];
    currentProds.forEach((p: Product) => {
      const savedReviews = localStorage.getItem(`suaadi_reviews_${p.id}`);
      if (savedReviews) {
        const parsed = JSON.parse(savedReviews);
        parsed.forEach((r: any) => {
          allReviews.push({
            productId: p.id,
            productName: productNames[p.id] || p.name,
            name: r.name,
            rating: r.rating,
            comment: r.comment,
            date: r.date,
          });
        });
      }
    });
    setReviews(allReviews.sort((a, b) => b.date.localeCompare(a.date)));
  };

  useEffect(() => {
    loadData();
  }, []);

  // Sync state when localStorage updates
  useEffect(() => {
    const handleUpdate = () => {
      loadData();
    };
    window.addEventListener("suaadi_reviews_updated", handleUpdate);
    window.addEventListener("suaadi_enquiry_submitted", handleUpdate);
    window.addEventListener("suaadi_orders_updated", handleUpdate);
    window.addEventListener("suaadi_products_updated", handleUpdate);
    return () => {
      window.removeEventListener("suaadi_reviews_updated", handleUpdate);
      window.removeEventListener("suaadi_enquiry_submitted", handleUpdate);
      window.removeEventListener("suaadi_orders_updated", handleUpdate);
      window.removeEventListener("suaadi_products_updated", handleUpdate);
    };
  }, []);

  // Enquiries deletion
  const handleDeleteEnquiry = (index: number) => {
    const updated = [...enquiries];
    updated.splice(index, 1);
    setEnquiries(updated);
    localStorage.setItem("suaadi_enquiries", JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("suaadi_enquiry_submitted"));
  };

  // Reviews deletion
  const handleDeleteReview = (review: Review) => {
    const key = `suaadi_reviews_${review.productId}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      const parsed = JSON.parse(saved);
      const filtered = parsed.filter(
        (r: any) => !(r.name === review.name && r.comment === review.comment)
      );
      localStorage.setItem(key, JSON.stringify(filtered));

      // Dispatch event to reload storefront and dashboard
      window.dispatchEvent(new CustomEvent("suaadi_reviews_updated"));
      
      const totalRating = filtered.reduce((sum: number, r: any) => sum + r.rating, 0);
      const avgRating = filtered.length > 0 ? parseFloat((totalRating / filtered.length).toFixed(1)) : 5.0;
      
      window.dispatchEvent(new CustomEvent("suaadi_rating_recalculated", {
        detail: { productId: review.productId, rating: avgRating, reviewsCount: filtered.length }
      }));
    }
  };

  // Orders handlers
  const handleToggleOrderStatus = (orderId: string) => {
    const updated = orders.map((order) => {
      if (order.id === orderId) {
        return {
          ...order,
          status: order.status === "Pending" ? "Completed" : "Pending" as const,
        };
      }
      return order;
    });
    setOrders(updated);
    localStorage.setItem("suaadi_orders", JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("suaadi_orders_updated"));
  };

  const handleDeleteOrder = (orderId: string) => {
    const filtered = orders.filter((o) => o.id !== orderId);
    setOrders(filtered);
    localStorage.setItem("suaadi_orders", JSON.stringify(filtered));
    window.dispatchEvent(new CustomEvent("suaadi_orders_updated"));
  };

  // Product addition
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.desc || !newProduct.tagline) {
      alert(t.alertFillFields);
      return;
    }

    const priceFormatted = newProduct.price.startsWith("₹") ? newProduct.price : `₹${newProduct.price}`;
    
    // Generate new ID
    const nextId = productsList.length > 0 ? Math.max(...productsList.map((p) => p.id)) + 1 : 1;
    
    const productToAdd: Product = {
      id: nextId,
      name: newProduct.name,
      tagline: newProduct.tagline,
      desc: newProduct.desc,
      rating: 5.0,
      reviews: 0,
      price: priceFormatted,
      badge: newProduct.badge,
      badgeColor: newProduct.badgeColor,
      img: newProduct.img,
      category: newProduct.category,
    };

    const updated = [...productsList, productToAdd];
    setProductsList(updated);
    localStorage.setItem("suaadi_products", JSON.stringify(updated));
    
    // Trigger dynamic catalog update
    window.dispatchEvent(new CustomEvent("suaadi_products_updated"));

    // Reset form
    setNewProduct({
      name: "",
      tagline: "",
      category: "hair",
      price: "",
      desc: "",
      badge: "New",
      badgeColor: "#2E7D32",
      img: "/images/shampoo_details.jpg",
    });

    alert(t.alertProductAdded);
  };

  const handleDeleteProductFromCatalog = (productId: number) => {
    if (window.confirm(t.alertConfirmDeleteProd)) {
      const filtered = productsList.filter((p) => p.id !== productId);
      setProductsList(filtered);
      localStorage.setItem("suaadi_products", JSON.stringify(filtered));
      window.dispatchEvent(new CustomEvent("suaadi_products_updated"));
    }
  };

  // Database controllers
  const handleClearAll = () => {
    if (window.confirm(t.alertConfirmResetDb)) {
      localStorage.removeItem("suaadi_enquiries");
      localStorage.removeItem("suaadi_orders");
      localStorage.removeItem("suaadi_products");
      defaultProducts.forEach((p) => {
        localStorage.removeItem(`suaadi_reviews_${p.id}`);
      });
      loadData();
      window.dispatchEvent(new CustomEvent("suaadi_reviews_updated"));
      window.dispatchEvent(new CustomEvent("suaadi_enquiry_submitted"));
      window.dispatchEvent(new CustomEvent("suaadi_orders_updated"));
      window.dispatchEvent(new CustomEvent("suaadi_products_updated"));
      alert(t.alertDbReset);
    }
  };

  const handleLoadMock = () => {
    // Mock Enquiries
    const mockEnquiries: Enquiry[] = [
      {
        firstName: "Vikram",
        lastName: "Joshi",
        email: "vikram@example.com",
        subject: "Bulk Purchase for Resort",
        message: "Hi, we run an organic wellness resort in Lonavala and would love to enquire about purchasing your Herbal Soap and Shampoo in bulk quantities (100+ units). Do you offer corporate discounts?",
        date: new Date(Date.now() - 3600000 * 2).toISOString().replace("T", " ").substring(0, 19),
      },
      {
        firstName: "Anjali",
        lastName: "Sharma",
        email: "anjali.s@example.com",
        subject: "Allergy Information",
        message: "Is your honey and rose body wash suitable for extreme eczema skin? I am looking for something soothing that doesn't flare up my skin.",
        date: new Date(Date.now() - 3600000 * 12).toISOString().replace("T", " ").substring(0, 19),
      }
    ];

    // Mock Orders
    const mockOrders: Order[] = [
      {
        id: "ORD-1719245501000",
        customerName: "Rohan Deshmukh",
        phone: "9876543210",
        address: "Flat 402, Shivneri Heights, Senapati Bapat Road, Pune",
        pincode: "411016",
        items: [
          { id: 1, name: "Herbal Shampoo", price: 299, quantity: 2 },
          { id: 5, name: "Herbal Hair Oil", price: 399, quantity: 1 }
        ],
        total: 997,
        date: new Date(Date.now() - 3600000 * 4).toISOString().replace("T", " ").substring(0, 19),
        status: "Completed"
      },
      {
        id: "ORD-1719245502000",
        customerName: "Pooja Patil",
        phone: "8765432109",
        address: "Building B, Flat 12, Swapnasrushti Society, Kothrud, Pune",
        pincode: "411038",
        items: [
          { id: 2, name: "Herbal Hair Soap", price: 199, quantity: 3 },
          { id: 3, name: "Herbal Body Soap", price: 179, quantity: 2 }
        ],
        total: 955,
        date: new Date(Date.now() - 3600000 * 24).toISOString().replace("T", " ").substring(0, 19),
        status: "Pending"
      },
      {
        id: "ORD-1719245503000",
        customerName: "Sunita Kulkarni",
        phone: "7654321098",
        address: "15, Lakshmi Nivas, Prabhat Road, Lane 4, Pune",
        pincode: "411004",
        items: [
          { id: 1, name: "Herbal Shampoo", price: 299, quantity: 1 },
          { id: 4, name: "Herbal Body Wash", price: 349, quantity: 1 },
          { id: 5, name: "Herbal Hair Oil", price: 399, quantity: 1 }
        ],
        total: 1047,
        date: new Date(Date.now() - 3600000 * 48).toISOString().replace("T", " ").substring(0, 19),
        status: "Completed"
      }
    ];

    localStorage.setItem("suaadi_enquiries", JSON.stringify(mockEnquiries));
    localStorage.setItem("suaadi_orders", JSON.stringify(mockOrders));

    loadData();
    window.dispatchEvent(new CustomEvent("suaadi_enquiry_submitted"));
    window.dispatchEvent(new CustomEvent("suaadi_orders_updated"));
    alert(t.alertMockSeeded);
  };

  // Analytics Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalSalesCount = orders.length;
  const averageOrderValue = totalSalesCount > 0 ? Math.round(totalRevenue / totalSalesCount) : 0;

  // Aggregate Top Selling Products
  const itemSalesMap: Record<string, { qty: number; revenue: number }> = {};
  orders.forEach((o) => {
    o.items.forEach((i) => {
      const current = itemSalesMap[i.name] || { qty: 0, revenue: 0 };
      itemSalesMap[i.name] = {
        qty: current.qty + i.quantity,
        revenue: current.revenue + (i.price * i.quantity),
      };
    });
  });

  const topProducts = Object.entries(itemSalesMap)
    .map(([name, data]) => ({ name, ...data }))
    .sort((a, b) => b.qty - a.qty);

  return (
    <div
      style={{
        fontFamily: "'Poppins', sans-serif",
        backgroundColor: "#FFF8F0",
      }}
      className="w-full max-w-5xl mx-auto my-8 rounded-3xl border border-emerald-900/10 flex flex-col overflow-hidden bg-white shadow-md min-h-[75vh]"
    >
      {/* Header */}
      <div className="p-5 border-b border-emerald-900/10 flex items-center justify-between bg-emerald-950 text-white">
        <div className="flex items-center gap-2">
          <Shield size={18} className="text-[#C8A96A]" />
          <span className="font-bold text-sm sm:text-base">{t.panelTitle}</span>
          <span className="text-[10px] bg-[#4F7D1B] text-stone-100 px-2.5 py-0.5 rounded-full border border-emerald-700/20 uppercase font-semibold tracking-wider">
            {t.sandboxBadge}
          </span>
        </div>
        <button
          onClick={onLogout}
          style={{
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            fontFamily: "'Poppins', sans-serif",
            fontSize: "12px",
            fontWeight: 600,
            padding: "6px 14px",
            borderRadius: "20px",
            color: "#fff",
            transition: "all 0.2s",
          }}
          className="hover:bg-red-600 hover:text-white cursor-pointer flex items-center gap-1"
          title={t.lockExit}
        >
          <Shield size={12} className="text-[#C8A96A]" />
          <span>{t.lockExit}</span>
        </button>
      </div>

      {/* Tabs Navigation */}
      <div className="flex bg-emerald-950 border-b border-emerald-900/10 text-xs px-4 overflow-x-auto whitespace-nowrap scrollbar-none">
        <button
          onClick={() => setActiveTab("revenue")}
          className={`py-3.5 px-4 font-semibold border-b-2 flex items-center gap-1.5 transition-all cursor-pointer ${
            activeTab === "revenue"
              ? "border-[#C8A96A] text-white"
              : "border-transparent text-stone-400 hover:text-stone-300"
          }`}
        >
          <TrendingUp size={13} />
          {t.tabRevenue}
        </button>
        <button
          onClick={() => setActiveTab("orders")}
          className={`py-3.5 px-4 font-semibold border-b-2 flex items-center gap-1.5 transition-all cursor-pointer ${
            activeTab === "orders"
              ? "border-[#C8A96A] text-white"
              : "border-transparent text-stone-400 hover:text-stone-300"
          }`}
        >
          <ShoppingBag size={13} />
          {t.tabOrders} ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab("products")}
          className={`py-3.5 px-4 font-semibold border-b-2 flex items-center gap-1.5 transition-all cursor-pointer ${
            activeTab === "products"
              ? "border-[#C8A96A] text-white"
              : "border-transparent text-stone-400 hover:text-stone-300"
          }`}
        >
          <Package size={13} />
          {t.tabProducts} ({productsList.length})
        </button>
        <button
          onClick={() => setActiveTab("enquiries")}
          className={`py-3.5 px-4 font-semibold border-b-2 flex items-center gap-1.5 transition-all cursor-pointer ${
            activeTab === "enquiries"
              ? "border-[#C8A96A] text-white"
              : "border-transparent text-stone-400 hover:text-stone-300"
          }`}
        >
          <Mail size={13} />
          {t.tabEnquiries} ({enquiries.length})
        </button>
        <button
          onClick={() => setActiveTab("reviews")}
          className={`py-3.5 px-4 font-semibold border-b-2 flex items-center gap-1.5 transition-all cursor-pointer ${
            activeTab === "reviews"
              ? "border-[#C8A96A] text-white"
              : "border-transparent text-stone-400 hover:text-stone-300"
          }`}
        >
          <Star size={13} />
          {t.tabReviews} ({reviews.length})
        </button>
        <button
          onClick={() => setActiveTab("database")}
          className={`py-3.5 px-4 font-semibold border-b-2 flex items-center gap-1.5 transition-all cursor-pointer ${
            activeTab === "database"
              ? "border-[#C8A96A] text-white"
              : "border-transparent text-stone-400 hover:text-stone-300"
          }`}
        >
          <Database size={13} />
          {t.tabDatabase}
        </button>
      </div>

      {/* Tab Contents */}
      <div className="flex-1 p-6 bg-[#FFF8F0]">
        
        {/* TAB: REVENUE */}
        {activeTab === "revenue" && (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-emerald-900/5 shadow-3xs flex items-center gap-4">
                <div className="p-3 bg-emerald-50 text-[#4F7D1B] rounded-xl">
                  <IndianRupee size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">{t.totalRevenue}</p>
                  <p className="text-2xl font-bold text-emerald-950">₹{totalRevenue}</p>
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-emerald-900/5 shadow-3xs flex items-center gap-4">
                <div className="p-3 bg-emerald-50 text-[#4F7D1B] rounded-xl">
                  <ShoppingBag size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">{t.totalSales}</p>
                  <p className="text-2xl font-bold text-emerald-950">{totalSalesCount} {t.ordersCount}</p>
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-emerald-900/5 shadow-3xs flex items-center gap-4">
                <div className="p-3 bg-emerald-50 text-[#4F7D1B] rounded-xl">
                  <Users size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">{t.avgOrderValue}</p>
                  <p className="text-2xl font-bold text-emerald-950">₹{averageOrderValue}</p>
                </div>
              </div>
            </div>

            {/* Top Products & Visual Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Selling Products */}
              <div className="bg-white p-5 rounded-2xl border border-emerald-900/5 shadow-3xs">
                <h3 className="font-bold text-[#2E5B1C] text-sm mb-4 flex items-center gap-2">
                  <TrendingUp size={16} /> {t.topPerforming}
                </h3>
                {topProducts.length === 0 ? (
                  <p className="text-xs text-stone-400 py-8 text-center">{t.noSalesData}</p>
                ) : (
                  <div className="space-y-3">
                    {topProducts.map((item, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold text-stone-700">
                          <span>{item.name}</span>
                          <span>{item.qty} {t.units} (₹{item.revenue})</span>
                        </div>
                        <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-[#4F7D1B] to-[#C8A96A] h-full rounded-full" 
                            style={{ 
                              width: `${Math.min(100, (item.qty / Math.max(...topProducts.map(p => p.qty))) * 100)}%` 
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Sales Target simulator */}
              <div className="bg-white p-5 rounded-2xl border border-emerald-900/5 shadow-3xs flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-[#2E5B1C] text-sm mb-2 flex items-center gap-2">
                    <Leaf size={16} /> {t.monthlyMilestones}
                  </h3>
                  <p className="text-[11px] text-stone-400 leading-relaxed mb-4">
                    {t.milestoneDesc}
                  </p>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
                      <span>{t.monthlyGoal}</span>
                      <span>{Math.min(100, Math.round((totalRevenue / 10000) * 100))}%</span>
                    </div>
                    <div className="w-full bg-stone-100 h-3 rounded-full overflow-hidden">
                      <div 
                        className="bg-[#2E5B1C] h-full rounded-full transition-all duration-500" 
                        style={{ width: `${Math.min(100, (totalRevenue / 10000) * 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-stone-400 mt-1">
                      <span>₹{totalRevenue} {t.reached}</span>
                      <span>{t.target}: ₹10,000</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: CLIENT ORDERS */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center py-16 text-stone-400">
                <ShoppingBag size={40} className="text-stone-300 mb-3" />
                <p className="font-semibold text-stone-600 text-sm">{t.noOrders}</p>
                <p className="text-xs max-w-xs mt-1 text-stone-400">
                  {t.noOrdersDesc}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white rounded-2xl p-5 border border-emerald-900/5 shadow-3xs flex flex-col lg:flex-row gap-4 justify-between"
                  >
                    <div className="space-y-2 flex-1 text-xs">
                      {/* Order Header */}
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-bold text-[#2E5B1C] text-sm">{order.id}</span>
                        <span className="text-stone-300">•</span>
                        <span className="font-semibold text-stone-800">{order.customerName}</span>
                        <span className="text-stone-300">•</span>
                        <span className="text-stone-400">{order.date}</span>
                        <span className="text-stone-300">•</span>
                        <span className="font-bold text-emerald-800">{t.orderTotal}: ₹{order.total}</span>
                      </div>

                      {/* Client Details Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 bg-stone-50 p-3 rounded-xl border border-stone-100 text-stone-600">
                        <div>
                          <span className="font-bold text-stone-500">{t.phone}:</span> {order.phone}
                        </div>
                        <div>
                          <span className="font-bold text-stone-500">{t.pincode}:</span> {order.pincode}
                        </div>
                        <div className="md:col-span-3">
                          <span className="font-bold text-stone-500">{t.address}:</span> {order.address}
                        </div>
                      </div>

                      {/* Purchased Items List */}
                      <div className="space-y-1">
                        <p className="font-bold text-stone-500 mb-1">{t.purchasedItems}:</p>
                        <div className="flex flex-wrap gap-2">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="bg-emerald-50/50 border border-emerald-900/5 px-2.5 py-1 rounded-lg text-[11px] text-[#2E5B1C]">
                              <span className="font-bold">{item.name}</span> x {item.quantity} <span className="text-stone-400">(₹{item.price})</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Order Actions */}
                    <div className="flex lg:flex-col justify-between lg:justify-center items-center lg:items-end gap-3 border-t lg:border-t-0 pt-3 lg:pt-0 border-stone-100">
                      {/* Status Badge */}
                      <button
                        onClick={() => handleToggleOrderStatus(order.id)}
                        className={`px-3 py-1.5 rounded-full font-bold text-[10px] tracking-wide uppercase cursor-pointer flex items-center gap-1.5 transition-colors ${
                          order.status === "Completed"
                            ? "bg-emerald-100 text-[#2E7D32] hover:bg-emerald-200"
                            : "bg-amber-100 text-amber-800 hover:bg-amber-200"
                        }`}
                        title="Toggle Order Status"
                      >
                        {order.status === "Completed" ? (
                          <>
                            <CheckCircle size={10} /> {t.completed}
                          </>
                        ) : (
                          <>
                            <Clock size={10} /> {t.pending}
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => handleDeleteOrder(order.id)}
                        className="text-stone-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition-colors cursor-pointer flex items-center gap-1 text-[11px]"
                        title={t.cancelOrder}
                      >
                        <Trash2 size={14} /> {t.cancelOrder}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: MANAGE CATALOG */}
        {activeTab === "products" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Product Addition Form */}
            <div className="bg-white p-5 rounded-2xl border border-emerald-900/5 shadow-3xs h-fit">
              <h3 className="font-bold text-[#2E5B1C] text-sm mb-4 flex items-center gap-1.5">
                <Plus size={16} /> {t.addNewProduct}
              </h3>
              <form onSubmit={handleAddProduct} className="space-y-3.5 text-xs text-stone-600">
                <div>
                  <label className="block font-bold text-stone-500 mb-1">{t.productName}</label>
                  <input
                    type="text"
                    required
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    placeholder={t.productNamePlaceholder}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 outline-none focus:border-[#4F7D1B]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-500 mb-1">{t.tagline}</label>
                  <input
                    type="text"
                    required
                    value={newProduct.tagline}
                    onChange={(e) => setNewProduct({ ...newProduct, tagline: e.target.value })}
                    placeholder={t.taglinePlaceholder}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 outline-none focus:border-[#4F7D1B]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-stone-500 mb-1">{t.category}</label>
                    <select
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value as "hair" | "skin" })}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2 py-2 outline-none focus:border-[#4F7D1B]"
                    >
                      <option value="hair">{t.hairCare}</option>
                      <option value="skin">{t.skinCare}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-stone-500 mb-1">{t.price}</label>
                    <input
                      type="text"
                      required
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                      placeholder={t.pricePlaceholder}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 outline-none focus:border-[#4F7D1B]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-stone-500 mb-1">{t.description}</label>
                  <textarea
                    required
                    rows={3}
                    value={newProduct.desc}
                    onChange={(e) => setNewProduct({ ...newProduct, desc: e.target.value })}
                    placeholder={t.descPlaceholder}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 outline-none focus:border-[#4F7D1B] resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-stone-500 mb-1">{t.badge}</label>
                    <input
                      type="text"
                      value={newProduct.badge}
                      onChange={(e) => setNewProduct({ ...newProduct, badge: e.target.value })}
                      placeholder={t.badgePlaceholder}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 outline-none focus:border-[#4F7D1B]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-500 mb-1">{t.badgeColor}</label>
                    <select
                      value={newProduct.badgeColor}
                      onChange={(e) => setNewProduct({ ...newProduct, badgeColor: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2 py-2 outline-none focus:border-[#4F7D1B]"
                    >
                      <option value="#2E7D32">{t.deepGreen}</option>
                      <option value="#C8A96A">{t.softGold}</option>
                      <option value="#C98A73">{t.peachRose}</option>
                      <option value="#A9745B">{t.naturalBrown}</option>
                      <option value="#1B5E20">{t.darkOlive}</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-stone-500 mb-1">{t.graphicImage}</label>
                  <select
                    value={newProduct.img}
                    onChange={(e) => setNewProduct({ ...newProduct, img: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2 py-2 outline-none focus:border-[#4F7D1B]"
                  >
                    {availableImages.map((imgItem) => (
                      <option key={imgItem.path} value={imgItem.path}>
                        {imgItem.label}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#2E5B1C] hover:bg-[#4F7D1B] text-white font-semibold py-2.5 rounded-xl mt-2 cursor-pointer transition-colors shadow-md text-xs flex items-center justify-center gap-1.5"
                >
                  <Plus size={14} /> {t.addProductBtn}
                </button>
              </form>
            </div>

            {/* Right: Existing Catalog List */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-bold text-[#2E5B1C] text-sm mb-1 flex items-center gap-1.5">
                <Package size={16} /> {t.catalogTitle}
              </h3>
              <div className="space-y-2.5">
                {productsList.map((product) => (
                  <div key={product.id} className="bg-white p-4 rounded-2xl border border-emerald-900/5 shadow-3xs flex gap-3 items-center">
                    {/* Image preview */}
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-stone-100">
                      <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    {/* Details */}
                    <div className="flex-1 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-emerald-950 text-sm">{product.name}</span>
                        <span 
                          style={{ background: product.badgeColor }}
                          className="text-white text-[9px] font-semibold px-2 py-0.5 rounded-full"
                        >
                          {product.badge}
                        </span>
                        <span className="text-stone-300">•</span>
                        <span className="text-[10px] bg-stone-100 text-stone-500 px-2 py-0.5 rounded uppercase font-bold tracking-wide">
                          {product.category === "hair" ? t.hairCare : t.skinCare}
                        </span>
                      </div>
                      <p className="text-stone-400 italic text-[10px] mt-0.5">{product.tagline}</p>
                      <p className="text-emerald-800 font-bold mt-1.5 text-sm">{product.price}</p>
                    </div>
                    {/* Action */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleDeleteProductFromCatalog(product.id)}
                        className="text-stone-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title={t.deleteCatalog}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB: CLIENT ENQUIRIES */}
        {activeTab === "enquiries" && (
          <div className="space-y-4">
            {enquiries.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center py-16 text-stone-400">
                <Mail size={40} className="text-stone-300 mb-3" />
                <p className="font-semibold text-stone-600 text-sm">{t.noEnquiries}</p>
                <p className="text-xs max-w-xs mt-1 text-stone-400">
                  {t.noEnquiriesDesc}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {enquiries.map((enq, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-4 border border-emerald-900/5 shadow-3xs flex flex-col md:flex-row justify-between gap-4"
                  >
                    <div className="space-y-1.5 flex-1 text-xs">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-bold text-emerald-950 text-sm">
                          {enq.firstName} {enq.lastName}
                        </span>
                        <span className="text-stone-400">•</span>
                        <span className="text-stone-500 font-medium">{enq.email}</span>
                        <span className="text-stone-400">•</span>
                        <span className="text-[10px] text-stone-400 bg-stone-100 px-2 py-0.5 rounded-md">
                          {enq.date}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-emerald-850">{t.subject}:</span>{" "}
                        <span className="text-stone-700 font-medium">{enq.subject}</span>
                      </div>
                      <p className="text-stone-600 leading-relaxed bg-stone-50/50 p-3 rounded-xl border border-stone-100 mt-1">
                        {enq.message}
                      </p>
                    </div>
                    <div className="flex items-start md:justify-end">
                      <button
                        onClick={() => handleDeleteEnquiry(idx)}
                        className="text-stone-400 hover:text-red-600 p-1.5 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title={t.deleteEnquiry}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: REVIEWS */}
        {activeTab === "reviews" && (
          <div className="space-y-4">
            {reviews.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center py-16 text-stone-400">
                <Star size={40} className="text-stone-300 mb-3" />
                <p className="font-semibold text-stone-600 text-sm">{t.noReviews}</p>
                <p className="text-xs max-w-xs mt-1 text-stone-400">
                  {t.noReviewsDesc}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {reviews.map((rev, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-4 border border-emerald-900/5 shadow-3xs flex flex-col md:flex-row justify-between gap-4"
                  >
                    <div className="space-y-1.5 flex-1 text-xs">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-bold text-emerald-950 text-sm">
                          {rev.name}
                        </span>
                        <span className="text-stone-400">•</span>
                        <span className="text-emerald-850 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider text-[10px]">
                          {rev.productName}
                        </span>
                        <span className="text-stone-400">•</span>
                        <span className="text-[10px] text-stone-400">{rev.date}</span>
                      </div>
                      <div className="flex text-[#C8A96A]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={11}
                            fill={i < rev.rating ? "currentColor" : "none"}
                            stroke="currentColor"
                          />
                        ))}
                      </div>
                      <p className="text-stone-600 leading-relaxed bg-stone-50/50 p-3 rounded-xl border border-stone-100 mt-1">
                        {rev.comment}
                      </p>
                    </div>
                    <div className="flex items-start md:justify-end">
                      <button
                        onClick={() => handleDeleteReview(rev)}
                        className="text-stone-400 hover:text-red-600 p-1.5 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title={t.deleteReview}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: DATABASE CONTROLS */}
        {activeTab === "database" && (
          <div className="space-y-6 max-w-md mx-auto text-center py-8">
            <Database size={48} className="text-[#C8A96A] mx-auto mb-2" />
            <h4 className="font-bold text-emerald-950 text-base">{t.localSandboxTitle}</h4>
            <p className="text-xs text-stone-500 leading-relaxed">
              {t.localSandboxDesc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
              <button
                onClick={handleLoadMock}
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-semibold py-3 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-md hover:scale-[1.02] cursor-pointer"
              >
                <RotateCcw size={14} /> {t.seedMockBtn}
              </button>
              <button
                onClick={handleClearAll}
                className="bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 font-semibold py-3 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-2xs hover:scale-[1.02] cursor-pointer"
              >
                <Trash2 size={14} /> {t.resetSandboxBtn}
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Footer */}
      <div className="p-4 border-t border-emerald-900/10 bg-emerald-950 text-stone-400 text-[10px] text-center">
        {t.footerText}
      </div>
    </div>
  );
}
