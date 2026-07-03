import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Star, ShoppingCart, Info, Sparkles, BookOpen } from "lucide-react";
import { TranslationDict } from "../utils/translations";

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

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onReviewAdded: (productId: number, newAverageRating: number, newReviewsCount: number) => void;
  t: TranslationDict;
  lang: "en" | "mr";
}

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

// Hotspot coordinates and data
interface Hotspot {
  top: string;
  left: string;
  nameEn: string;
  nameMr: string;
  benefitEn: string;
  benefitMr: string;
}

const productHotspots: Record<number, Hotspot[]> = {
  1: [ // Shampoo
    { top: "32%", left: "45%", nameEn: "Neem", nameMr: "कडुनिंब", benefitEn: "Scalp purifier", benefitMr: "टाळू स्वच्छ करतो" },
    { top: "62%", left: "38%", nameEn: "Shikakai", nameMr: "शिकाकाई", benefitEn: "Strengthens roots", benefitMr: "मुळे मजबूत करतो" },
    { top: "50%", left: "68%", nameEn: "Amla", nameMr: "आवळा", benefitEn: "Prevents greying", benefitMr: "केस पांढरे होणे रोखतो" }
  ],
  2: [ // Hair Soap
    { top: "35%", left: "40%", nameEn: "Tulsi", nameMr: "तुळशी", benefitEn: "Soothes scalp itchiness", benefitMr: "खाज कमी करते" },
    { top: "58%", left: "62%", nameEn: "Fenugreek", nameMr: "मेथी", benefitEn: "Repairs hair shafts", benefitMr: "केसांची दुरुस्ती करते" }
  ],
  3: [ // Body Soap
    { top: "28%", left: "55%", nameEn: "Wild Turmeric", nameMr: "रानहळद", benefitEn: "Natural antiseptic", benefitMr: "नैसर्गिक जंतुनाशक" },
    { top: "68%", left: "35%", nameEn: "Aloe Vera", nameMr: "कोरफड", benefitEn: "Cooling hydration", benefitMr: "त्वचा थंड करते" }
  ],
  4: [ // Body Wash
    { top: "30%", left: "42%", nameEn: "Damascus Rose", nameMr: "दमास्कस गुलाब", benefitEn: "Skin toning & aroma", benefitMr: "त्वचा टोन करतो" },
    { top: "65%", left: "58%", nameEn: "Wild Honey", nameMr: "रानमध", benefitEn: "Deep moisture lock", benefitMr: "ओलावा टिकवून ठेवतो" }
  ],
  5: [ // Hair Oil
    { top: "42%", left: "32%", nameEn: "Bhringraj", nameMr: "भृंगराज", benefitEn: "Stimulates growth", benefitMr: "नवीन वाढीस चालना" },
    { top: "60%", left: "64%", nameEn: "Amla", nameMr: "आवळा", benefitEn: "Deeply nourishes roots", benefitMr: "मुळांचे खोल पोषण" }
  ]
};

function HotspotMarker({ spot, lang }: { spot: Hotspot; lang: "en" | "mr" }) {
  const [active, setActive] = useState(false);
  const name = lang === "mr" ? spot.nameMr : spot.nameEn;
  const benefit = lang === "mr" ? spot.benefitMr : spot.benefitEn;

  return (
    <div
      style={{
        position: "absolute",
        top: spot.top,
        left: spot.left,
        transform: "translate(-50%, -50%)",
      }}
      className="z-20"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onClick={() => setActive(!active)}
    >
      {/* Pulsating dot */}
      <div className="relative w-6 h-6 flex items-center justify-center cursor-pointer">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C8A96A] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#C8A96A] border-2 border-white shadow-sm"></span>
      </div>

      {/* Tooltip Card */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 5 }}
            transition={{ duration: 0.15 }}
            style={{
              position: "absolute",
              bottom: "100%",
              left: "50%",
              transform: "translateX(-50%)",
              background: "rgba(255, 248, 240, 0.95)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(200, 169, 106, 0.3)",
              boxShadow: "0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)",
              borderRadius: "12px",
              padding: "10px 14px",
              width: "140px",
              marginBottom: "8px",
              textAlign: "center",
              pointerEvents: "none",
            }}
            className="z-30"
          >
            {/* Arrow */}
            <div 
              style={{
                position: "absolute",
                top: "100%",
                left: "50%",
                transform: "translateX(-50%)",
                width: "0",
                height: "0",
                borderLeft: "6px solid transparent",
                borderRight: "6px solid transparent",
                borderTop: "6px solid rgba(200, 169, 106, 0.3)",
              }}
            />
            <h5 className="font-bold text-xs text-[#2E5B1C]">{name}</h5>
            <p className="text-[10px] text-stone-500 font-medium mt-0.5 leading-tight">{benefit}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ResultSlider({ product, lang }: { product: Product; lang: "en" | "mr" }) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    window.removeEventListener("mousemove", handleMouseMove);
    window.removeEventListener("mouseup", handleMouseUp);
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
    window.removeEventListener("touchmove", handleTouchMove);
    window.removeEventListener("touchend", handleTouchEnd);
  };

  const startDrag = (e: React.MouseEvent | React.TouchEvent) => {
    isDragging.current = true;
    if ("touches" in e) {
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleTouchEnd);
    } else {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }
  };

  useEffect(() => {
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  const isHair = product.category === "hair";

  return (
    <div className="space-y-4">
      <div className="text-center bg-[#4F7D1B]/5 p-3 rounded-2xl border border-[#4F7D1B]/5">
        <h4 className="font-bold text-[#2E5B1C] text-xs uppercase tracking-wider">
          {lang === "mr" ? "४-आठवड्यांचे बदल" : "4-Week Transformation"}
        </h4>
        <p className="text-xs text-stone-600 mt-1 leading-relaxed">
          {isHair 
            ? (lang === "mr" 
                ? "४ आठवड्यांच्या सातत्यपूर्ण वापरानंतर विस्कटलेले केस, कोरडेपणा आणि कोंडा कमी झाल्याचा अनुभव घ्या." 
                : "Witness the reduction in frizz, dryness, and dandruff flakes after 4 weeks of consistent use.")
            : (lang === "mr" 
                ? "४ आठवड्यांच्या सातत्यपूर्ण वापरानंतर त्वचा हायड्रेट होणे आणि डाग कमी झाल्याचा अनुभव घ्या." 
                : "Witness the improvement in hydration, skin tone, and reduction in dryness or blemishes.")}
        </p>
      </div>

      <div 
        ref={containerRef}
        className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#4F7D1B]/10 shadow-md select-none touch-none"
        onMouseDown={startDrag}
        onTouchStart={startDrag}
      >
        {/* BEFORE IMAGE */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            src={product.img} 
            alt="Before" 
            className="w-full h-full object-cover pointer-events-none"
            style={{ filter: "grayscale(1) contrast(0.85) brightness(0.85) blur(0.5px)" }}
          />
          <span className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-xs text-white text-[9px] font-semibold px-2 py-0.5 rounded-md uppercase tracking-wider">
            {lang === "mr" ? "पूर्वी" : "Before"}
          </span>
        </div>

        {/* AFTER IMAGE (Using CSS clipPath for perfect responsiveness) */}
        <div 
          className="absolute inset-0 w-full h-full"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <img 
            src={product.img} 
            alt="After" 
            className="w-full h-full object-cover pointer-events-none"
            style={{ filter: "saturate(1.1) brightness(1.02) contrast(1.02)" }}
          />
          <span className="absolute bottom-3 right-3 bg-[#4F7D1B]/80 backdrop-blur-xs text-white text-[9px] font-semibold px-2 py-0.5 rounded-md uppercase tracking-wider z-20">
            {lang === "mr" ? "नंतर" : "After"}
          </span>
        </div>

        {/* SLIDER LINE & HANDLE */}
        <div 
          className="absolute inset-y-0 w-[2px] bg-[#C8A96A] cursor-ew-resize z-10"
          style={{ left: `${sliderPos}%` }}
        >
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#C8A96A] border-2 border-white shadow-md flex items-center justify-between px-1.5 text-white pointer-events-none"
          >
            <span className="text-[10px]">◀</span>
            <span className="text-[10px]">▶</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Localized Default reviews for each product
const defaultReviewsData: Record<number, { name: string; rating: number; commentEn: string; commentMr: string; date: string }[]> = {
  1: [
    { name: "Priya Sharma", rating: 5, commentEn: "Absolutely love this shampoo! It has helped reduce my hairfall significantly and smells amazing.", commentMr: "मला हा शॅम्पू खूप आवडला! याने माझे केस गळणे लक्षणीयरीत्या कमी केले आहे आणि सुगंधही खूप छान आहे.", date: "2026-05-12" },
    { name: "Rahul Kapoor", rating: 4, commentEn: "Great scalp cleanser. Doesn't dry out my hair like chemical shampoos. Very mild.", commentMr: "उत्कृष्ट स्कॅल्प क्लिन्झर. रासायनिक शॅम्पूंसारखे केस कोरडे करत नाही. अत्यंत सौम्य आहे.", date: "2026-06-01" },
  ],
  2: [
    { name: "Amit Roy", rating: 5, commentEn: "Traditional hair soap. Takes a bit of getting used to, but my hair feels much thicker and shinier now.", commentMr: "पारंपारिक हेअर सोप. थोडी सवय व्हायला हवी, पण आता माझेcase जास्त दाट आणि चमकदार वाटतात.", date: "2026-04-20" },
    { name: "Sneha Mehta", rating: 4, commentEn: "Very convenient and eco-friendly. Makes a rich lather and rinses out easily.", commentMr: "खूप सोयीस्कर आणि पर्यावरणपूरक. मऊ फेस बनतो आणि सहज धुता येतो.", date: "2026-05-30" },
  ],
  3: [
    { name: "Meera Patel", rating: 5, commentEn: "Very refreshing and hydrating. The turmeric gives a lovely glow to the skin after every wash.", commentMr: "अतिशय ताजेतवाने आणि हायड्रेटिंग. हळद प्रत्येक वॉशनंतर त्वचेला एक सुंदर चमक देते.", date: "2026-05-18" },
    { name: "Dev Dutt", rating: 4, commentEn: "Nice soap, very mild on my sensitive skin. Smells very natural and soothing.", commentMr: "छान साबण, माझ्या संवेदनशील त्वचेवर खूप सौम्य आहे. सुगंध अतिशय नैसर्गिक आणि शांत आहे.", date: "2026-06-10" },
  ],
  4: [
    { name: "Kavita G.", rating: 5, commentEn: "Smells heavenly of fresh roses and honey. Extremely moisturising. Perfect for dry skin.", commentMr: "ताजी गुलाब आणि मधाचा स्वर्गीय सुगंध. अत्यंत मॉइश्चरायझिंग. कोरड्या त्वचेसाठी योग्य.", date: "2026-05-25" },
    { name: "Rohan Sen", rating: 5, commentEn: "Premium quality body wash. A little goes a long way. The skin feels silky smooth after use.", commentMr: "प्रीमियम दर्जाचा बॉडी वॉश. थोडासाच खूप चालतो. वापरल्यानंतर त्वचा रेशमी मऊ वाटते.", date: "2026-06-15" },
  ],
  5: [
    { name: "Priyanka N.", rating: 5, commentEn: "This hair oil is amazing! My hair fall has stopped completely and I can see new baby hairs growing. Highly recommend.", commentMr: "हे हेअर ऑइल अप्रतिम आहे! माझे केस गळणे पूर्णपणे थांबले आहे आणि मला नवीन केसांची वाढ दिसत आहे. नक्कीच शिफारस करते.", date: "2026-05-10" },
    { name: "Vikram R.", rating: 4, commentEn: "Very light and non-sticky. Smells very herbal and soothing. Best hair oil I have used so far.", commentMr: "खूपच हलके आणि चिकट नसलेले तेल. सुगंध अतिशय हर्बल आणि सुखदायक आहे. आतापर्यंतचे सर्वोत्तम हेअर ऑइल.", date: "2026-06-12" },
  ]
};

// High-fidelity Localized descriptions, ingredients, and usage instructions
const localizedProductDetails: Record<number, {
  detailsEn: string;
  detailsMr: string;
  ingredientsEn: { name: string; benefit: string }[];
  ingredientsMr: { name: string; benefit: string }[];
  usageEn: string;
  usageMr: string;
  skinHairTypeEn: string;
  skinHairTypeMr: string;
}> = {
  1: {
    detailsEn: "Our Neem & Shikakai shampoo is an authentic Ayurvedic recipe designed to combat hair fall, eliminate dandruff, and clarify the scalp. Made with fresh extracts of Neem leaves and Shikakai pods, it strengthens hair roots and restores natural bounce.",
    detailsMr: "आमचा कडूनिंब आणि शिकाकाई शॅम्पू हा एक अस्सल आयुर्वेदिक फॉर्म्युला आहे जो कमी करण्यासाठी, कोंडा दूर करण्यासाठी आणि टाळू स्वच्छ करण्यासाठी डिझाइन केला आहे. कडूनिंबाची पाने आणि शिकाकाईच्या ताज्या अर्कापासून बनवलेला, हा शॅम्पू केसांची मुळे मजबूत करतो आणि नैसर्गिक बाऊन्स देतो.",
    ingredientsEn: [
      { name: "Neem", benefit: "Anti-fungal, cleanses scalp and eliminates dandruff." },
      { name: "Shikakai", benefit: "Natural cleanser, strengthens hair roots and follicles." },
      { name: "Reetha", benefit: "Creates natural lather, washes away grease and oil." },
      { name: "Amla", benefit: "Rich in Vitamin C, prevents premature greying." },
    ],
    ingredientsMr: [
      { name: "कडुनिंब", benefit: "अँटी-फंगल, टाळू स्वच्छ करतो आणि कोंडा दूर करतो." },
      { name: "शिकाकाई", benefit: "नैसर्गिक क्लिन्झर, केसांची मुळे आणि कूपांना मजबूत करतो." },
      { name: "रिता", benefit: "मऊ फेस तयार करतो, केसांमधील तेल आणि घाण स्वच्छ करतो." },
      { name: "आवळा", benefit: "व्हिटॅमिन सी समृद्ध, अकाली केस पांढरे होणे रोखते." },
    ],
    usageEn: "Wet hair thoroughly. Apply a generous amount to scalp and hair length. Massage gently to create a mild lather. Rinse thoroughly with lukewarm water. Repeat if necessary.",
    usageMr: "केस पूर्णपणे ओले करा. टाळू आणि केसांवर पुरेसा शॅम्पू लावा. मऊ फेस तयार करण्यासाठी हळूवारपणे मसाज करा. कोमट पाण्याने स्वच्छ धुवा. आवश्यक असल्यास पुन्हा करा.",
    skinHairTypeEn: "All Hair Types, especially prone to dandruff & thinning.",
    skinHairTypeMr: "सर्व केसांसाठी, विशेषतः कोंडा आणि केस गळतीची समस्या असलेल्या केसांसाठी.",
  },
  2: {
    detailsEn: "This traditional hair cleansing bar combines the cooling properties of Tulsi with the conditioning qualities of Fenugreek. Cold-pressed with natural oils, it keeps the hair soft, smooth, and frizz-free without stripping away natural oils.",
    detailsMr: "हा पारंपारिक हेअर क्लिंझिंग सोप बार तुळशीच्या थंड गुणधर्मांसह मेथीच्या कंडिशनिंग गुणांना एकत्र करतो. नैसर्गिक तेलांसह कोल्ड-प्रेस केलेला, हा साबण केसांचे नैसर्गिक तेल न घालवता केस मऊ आणि कोरडे होण्यापासून मुक्त ठेवतो.",
    ingredientsEn: [
      { name: "Tulsi (Holy Basil)", benefit: "Clarifies scalp, improves circulation, and soothes itching." },
      { name: "Fenugreek (Methi)", benefit: "High protein content, repairs hair shafts, adds gloss." },
      { name: "Coconut Oil", benefit: "Moisturises hair strands from within, prevents breakage." },
      { name: "Castor Oil", benefit: "Thickens hair density and promotes healthy growth." },
    ],
    ingredientsMr: [
      { name: "तुळशी", benefit: "टाळू स्वच्छ करते, रक्ताभिसरण सुधारते आणि खाज कमी करते." },
      { name: "मेथी (मेथ्या)", benefit: "प्रथिनांचे प्रमाण जास्त, केसांची दुरुस्ती करते आणि चमक वाढवते." },
      { name: "खोबरेल तेल", benefit: "केसांच्या अंशांना आतून हायड्रेट करते, केस तुटणे थांबवते." },
      { name: "एरंडेल तेल", benefit: "केसांची घनता वाढवते आणि निरोगी वाढीस मदत करते." },
    ],
    usageEn: "Rub the soap bar between wet hands or directly onto wet hair to create a rich lather. Massage into scalp and hair strands. Rinse completely with clean water.",
    usageMr: "ओल्या हातांमध्ये साबण घासून किंवा थेट ओल्या केसांवर लावून मऊ फेस तयार करा. टाळू आणि केसांवर मालिश करा. स्वच्छ पाण्याने पूर्णपणे धुवा.",
    skinHairTypeEn: "Dry, Frizzy & Damaged Hair.",
    skinHairTypeMr: "कोरडे, कुरळे आणि खराब झालेले केस.",
  },
  3: {
    detailsEn: "Formulated with therapeutic Wild Turmeric and soothing Aloe Vera, this luxurious bath soap deeply cleanses, detoxifies, and brightens the skin. It helps fade blemishes and maintains skin hydration throughout the day.",
    detailsMr: "औषधी रानहळद आणि सुखदायक कोरफडसह तयार केलेला, हा लक्झरी बाथ सोप त्वचा खोलवर स्वच्छ करतो, डिटॉक्सिफाय करतो आणि त्वचा उजळवतो. हे डाग कमी करण्यास मदत करते आणि दिवसभर त्वचेचा ओलावा टिकवून ठेवते.",
    ingredientsEn: [
      { name: "Wild Turmeric", benefit: "Natural antiseptic, brightens skin tone, reduces spots." },
      { name: "Aloe Vera", benefit: "Intensely hydrates, heals sunburns, and cools skin." },
      { name: "Shea Butter", benefit: "Deeply nourishes and locks in moisture." },
      { name: "Essential Oils", benefit: "Provides a refreshing, herbal aromatheraputic experience." },
    ],
    ingredientsMr: [
      { name: "रानहळद", benefit: "नैसर्गिक जंतुनाशक, त्वचा उजळवते, काळे डाग कमी करते." },
      { name: "कोरफड", benefit: "त्वचेला खोलवर हायड्रेट करते, सनबर्न बरे करते आणि थंड करते." },
      { name: "शिया बटर", benefit: "त्वचेचे खोलवर पोषण करते आणि ओलावा टिकवून ठेवते." },
      { name: "सुगंधी तेल", benefit: "ताजेतवाने, हर्बल अरोमाथेरपीचा अनुभव प्रदान करते." },
    ],
    usageEn: "Gently massage the soap onto damp skin in circular motions to build a creamy lather. Rinse off thoroughly with water. Pat dry with a soft towel.",
    usageMr: "मऊ फेस तयार करण्यासाठी ओल्या त्वचेवर साबण लावून गोलाकार हालचालींमध्ये हळूवारपणे मसाज करा. पाण्याने स्वच्छ धुवा. मऊ टॉवेलने त्वचा कोरडी करा.",
    skinHairTypeEn: "All Skin Types, excellent for acne-prone & sensitive skin.",
    skinHairTypeMr: "सर्व प्रकारच्या त्वचेसाठी, विशेषतः मुरुम-प्रवण आणि संवेदनशील त्वचेसाठी सर्वोत्तम.",
  },
  4: {
    detailsEn: "An exquisite body wash crafted with pure Wild Honey and Damascus Rose extracts. It gently purifies the body while enveloping your senses in a calming, romantic floral scent. Rich in antioxidants, it leaves your skin velvety soft.",
    detailsMr: "शुद्ध रानमध आणि दमास्कस गुलाबाच्या अर्कापासून बनवलेला एक उत्कृष्ट बॉडी वॉश. हे शांत आणि रोमँटिक फुलांच्या सुगंधाने तुमचे मन प्रसन्न करत शरीराला हळूवारपणे स्वच्छ करते. अँटिऑक्सिडंट्सने समृद्ध, हे तुमच्या त्वचेला अत्यंत मऊ बनवते.",
    ingredientsEn: [
      { name: "Damascus Rose", benefit: "Tones skin, refines pores, and provides an exquisite fragrance." },
      { name: "Wild Honey", benefit: "Natural humectant, draws moisture to the skin for long-lasting hydration." },
      { name: "Almond Oil", benefit: "Rich in Vitamin E, nourishes and improves skin texture." },
      { name: "Glycerin", benefit: "Soothes dry patches and creates a protective moisture barrier." },
    ],
    ingredientsMr: [
      { name: "दमास्कस गुलाब", benefit: "त्वचा टोन करतो, छिद्र स्वच्छ करतो आणि उत्कृष्ट सुगंध देतो." },
      { name: "रानमध", benefit: "नैसर्गिक ओलावा टिकवून ठेवणारा घटक, दीर्घकाळ हायड्रेशन देतो." },
      { name: "बदाम तेल", benefit: "व्हिटॅमिन ई समृद्ध, त्वचेचे पोषण करते आणि पोत सुधारते." },
      { name: "ग्लिसरीन", benefit: "कोरड्या त्वचेला आराम देते आणि संरक्षणात्मक ओलावा अडथळा निर्माण करते." },
    ],
    usageEn: "Pour a small amount onto a wet loofah or washcloth. Work into a luxurious lather and massage all over the body. Rinse off thoroughly.",
    usageMr: "ओल्या लुफा किंवा धुण्याच्या कपड्यावर थोडी मात्रा घ्या. मऊ फेस तयार करा आणि संपूर्ण शरीरावर मसाज करा. पाण्याने स्वच्छ धुवा.",
    skinHairTypeEn: "Dry, Normal & Sensitive Skin.",
    skinHairTypeMr: "कोरडी, सामान्य आणि संवेदनशील त्वचा.",
  },
  5: {
    detailsEn: "Our Bhringraj & Amla Hair Oil is a miracle elixir for hair growth and scalp nourishment. Infused with potent extracts of Bhringraj (King of Hair) and Amla, in a rich base of sesame and coconut oils, it halts hair loss, prevents premature greying, and boosts thickness.",
    detailsMr: "आमचे भृंगराज आणि आवळा हेअर ऑइल केसांची वाढ आणि टाळूच्या पोषणासाठी एक चमत्कारिक अमृत आहे. तीळ आणि खोबरेल तेलाच्या समृद्ध बेसमध्ये भृंगराज आणि आवळा यांच्या शक्तिशाली अर्कांनी बनवलेले, हे तेल केस गळणे थांबवते, अकाली पांढरे होणे रोखते आणि केसांची घनता वाढवते.",
    ingredientsEn: [
      { name: "Bhringraj", benefit: "Revitalises hair follicles, stimulates new hair growth, and halts hair loss." },
      { name: "Amla", benefit: "Strengthens hair shafts from root to tip, prevents premature greying." },
      { name: "Sesame Oil", benefit: "Deeply penetrates the scalp to nourish hair roots and lock in moisture." },
      { name: "Hibiscus", benefit: "Rich in amino acids, conditions hair and adds a natural brilliant shine." },
    ],
    ingredientsMr: [
      { name: "भृंगराज", benefit: "केसांच्या कूंपांना पुनरुज्जीवित करतो, नवीन केसांच्या वाढीस उत्तेजन देतो आणि केस गळणे थांबवतो." },
      { name: "आवळा", benefit: "केसांची मुळे मजबूत करतो आणि अकाली पांढरे होणे रोखतो." },
      { name: "तीळ तेल", benefit: "टाळूमध्ये खोलवर शोषले जाते, मुळांचे पोषण करते आणि ओलावा टिकवून ठेवते." },
      { name: "जास्वंद", benefit: "अमीनो ॲसिडने समृद्ध, केसांना मऊ करते आणि नैसर्गिक उत्कृष्ट चमक देते." },
    ],
    usageEn: "Apply a small amount to your scalp and massage gently with fingertips in circular motions. Leave it on for at least an hour or overnight before washing with Suaadi Herbal Shampoo. For best results, use 2-3 times a week.",
    usageMr: "टाळूवर थोडे तेल लगावून बोटांच्या टोकांनी वर्तुळाकार हालचालींमध्ये हळूवारपणे मसाज करा. सुआदि हर्बल शॅम्पूने धुण्यापूर्वी किमान एक तास किंवा रात्रभर ठेवा. सर्वोत्तम परिणामांसाठी आठवड्यातून २-३ वेळा वापरा.",
    skinHairTypeEn: "All Hair Types, excellent for thinning hair and dry scalp.",
    skinHairTypeMr: "सर्व प्रकारच्या केसांसाठी, विशेषतः पातळ केस आणि कोरड्या टाळूसाठी सर्वोत्तम.",
  }
};

export function ProductDetailsModal({
  product,
  onClose,
  onAddToCart,
  onReviewAdded,
  t,
  lang,
}: ProductDetailsModalProps) {
  const [qty, setQty] = useState(1);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState({ name: "", rating: 5, comment: "" });
  const [successMsg, setSuccessMsg] = useState("");
  const [activeTab, setActiveTab] = useState<"details" | "results" | "reviews">("details");

  useEffect(() => {
    if (product) {
      setQty(1);
      setSuccessMsg("");
      
      // Load reviews from localStorage, fallback to defaults
      const saved = localStorage.getItem(`suaadi_reviews_${product.id}`);
      if (saved) {
        setReviews(JSON.parse(saved));
      } else {
        const defaults = defaultReviewsData[product.id] || [];
        const mappedDefaults: Review[] = defaults.map((item, idx) => ({
          id: `r-${product.id}-${idx}`,
          name: item.name,
          rating: item.rating,
          comment: lang === "mr" ? item.commentMr : item.commentEn,
          date: item.date,
        }));
        setReviews(mappedDefaults);
        localStorage.setItem(`suaadi_reviews_${product.id}`, JSON.stringify(mappedDefaults));
      }
      setActiveTab("details");
    }
  }, [product, lang]);

  if (!product) return null;

  const details = localizedProductDetails[product.id] || {
    detailsEn: product.desc,
    detailsMr: product.desc,
    ingredientsEn: [],
    ingredientsMr: [],
    usageEn: "Apply and rinse off.",
    usageMr: "लावा आणि धुवा.",
    skinHairTypeEn: "All types",
    skinHairTypeMr: "सर्व प्रकारचे",
  };

  const productStory = lang === "mr" ? details.detailsMr : details.detailsEn;
  const productUsage = lang === "mr" ? details.usageMr : details.usageEn;
  const productSkinHairType = lang === "mr" ? details.skinHairTypeMr : details.skinHairTypeEn;
  const productIngredients = lang === "mr" ? details.ingredientsMr : details.ingredientsEn;

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.comment.trim()) return;

    const reviewItem: Review = {
      id: `r-${Date.now()}`,
      name: newReview.name,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split("T")[0],
    };

    const updatedReviews = [reviewItem, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem(`suaadi_reviews_${product.id}`, JSON.stringify(updatedReviews));

    const totalRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
    const avgRating = parseFloat((totalRating / updatedReviews.length).toFixed(1));

    onReviewAdded(product.id, avgRating, updatedReviews.length);
    window.dispatchEvent(new CustomEvent("suaadi_reviews_updated"));

    setNewReview({ name: "", rating: 5, comment: "" });
    setSuccessMsg(t.modal.reviewSuccess);
    setTimeout(() => setSuccessMsg(""), 3500);
  };

  const priceNum = parseInt(product.price.replace(/[^\d]/g, ""));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          style={{
            fontFamily: "'Poppins', sans-serif",
            backgroundColor: "#FFF8F0",
          }}
          className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl z-[101] relative border border-[#4F7D1B]/10 flex flex-col md:flex-row"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-white rounded-full text-[#2E5B1C] shadow-md transition-all hover:scale-105 cursor-pointer"
          >
            <X size={18} />
          </button>

          {/* Left Column — Image & Highlights */}
          <div className="md:w-5/12 p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#4F7D1B]/5 bg-gradient-to-br from-[#4F7D1B]/5 to-amber-50/20">
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-md border border-[#4F7D1B]/5 group/img-container">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <span
                  style={{ backgroundColor: product.badgeColor }}
                  className="absolute top-3 left-3 text-white text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm z-10"
                >
                  {product.badge}
                </span>

                {/* Hotspots */}
                {productHotspots[product.id]?.map((spot, idx) => (
                  <HotspotMarker 
                    key={idx} 
                    spot={spot} 
                    lang={lang} 
                  />
                ))}
              </div>

              {/* Attributes */}
              <div className="bg-white/80 rounded-2xl p-4 border border-[#4F7D1B]/5 shadow-sm space-y-3">
                <div className="flex items-start gap-2 text-xs">
                  <Sparkles size={14} className="text-[#C8A96A] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-[#2E5B1C]">{t.modal.hairSkinType}</span>
                    <p className="text-stone-600 mt-0.5">{productSkinHairType}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-xs">
                  <Info size={14} className="text-[#C8A96A] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-[#2E5B1C]">{t.modal.pureRecipe}</span>
                    <p className="text-stone-600 mt-0.5">{t.modal.pureRecipeDesc}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[#4F7D1B]/5 pt-4 text-center">
              <span className="text-[10px] text-stone-400 uppercase tracking-widest font-medium">
                {t.modal.brandOrigin}
              </span>
            </div>
          </div>

          {/* Right Column — Details, Actions & Reviews */}
          <div className="md:w-7/12 p-6 sm:p-8 flex flex-col h-full overflow-y-auto">
            {/* Header */}
            <div>
              <p className="text-[10px] text-[#C8A96A] font-bold uppercase tracking-widest mb-1">
                {product.tagline}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#2E5B1C] leading-tight">
                {product.name}
              </h3>

              {/* Rating Summary */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={i < Math.floor(product.rating) ? "currentColor" : "none"}
                      stroke="currentColor"
                      className="text-[#C8A96A]"
                    />
                  ))}
                </div>
                <span className="text-xs text-stone-500 font-medium">
                  {product.rating} ({reviews.length} {lang === "mr" ? "ग्राहक अभिप्राय" : "Customer Reviews"})
                </span>
              </div>

              {/* Price Section */}
              <div style={{ margin: "16px 0" }}>
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="text-3xl font-extrabold text-[#2E5B1C]">
                    {product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-lg text-stone-400 font-medium line-through">
                      ₹{product.originalPrice}
                    </span>
                  )}
                  {product.discount && (
                    <span className="bg-red-50 text-red-600 text-xs font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider">
                      {product.discount} {lang === "mr" ? "सवलत" : "OFF"}
                    </span>
                  )}
                </div>
                
                {product.save && (
                  <div className="text-xs text-emerald-850 font-semibold mt-1 flex items-center gap-1">
                    <Sparkles size={12} className="text-[#C8A96A]" />
                    <span>
                      {lang === "mr" 
                        ? `या खरेदीवर तुमची ₹${product.save} बचत होईल!` 
                        : `You save ₹${product.save} on this item!`}
                    </span>
                  </div>
                )}

                <div className="text-[10px] text-stone-400 mt-1.5">
                  {lang === "mr" ? "* सर्व करांसह" : "* Inclusive of all taxes"}
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-[#4F7D1B]/10 mt-6 text-xs font-semibold">
              <button
                onClick={() => setActiveTab("details")}
                className={`pb-2 px-4 border-b-2 transition-all cursor-pointer ${
                  activeTab === "details"
                    ? "border-[#4F7D1B] text-[#2E5B1C]"
                    : "border-transparent text-stone-400 hover:text-stone-600"
                }`}
              >
                <span className="flex items-center gap-1">
                  <BookOpen size={13} /> {t.modal.storyTab}
                </span>
              </button>
              <button
                onClick={() => setActiveTab("results")}
                className={`pb-2 px-4 border-b-2 transition-all cursor-pointer ${
                  activeTab === "results"
                    ? "border-[#4F7D1B] text-[#2E5B1C]"
                    : "border-transparent text-stone-400 hover:text-stone-600"
                }`}
              >
                <span className="flex items-center gap-1">
                  <Sparkles size={13} /> {lang === "mr" ? "परिणाम" : "Proven Results"}
                </span>
              </button>
              <button
                onClick={() => setActiveTab("reviews")}
                className={`pb-2 px-4 border-b-2 transition-all cursor-pointer ${
                  activeTab === "reviews"
                    ? "border-[#4F7D1B] text-[#2E5B1C]"
                    : "border-transparent text-stone-400 hover:text-stone-600"
                }`}
              >
                <span className="flex items-center gap-1">
                  <Star size={13} /> {t.modal.reviewsTab} ({reviews.length})
                </span>
              </button>
            </div>

            {/* Tab Contents */}
            <div className="flex-1 mt-4">
              {activeTab === "details" && (
                <div className="space-y-5 text-sm leading-relaxed text-stone-600">
                  <p>{productStory}</p>

                  {/* Key Ingredients */}
                  {productIngredients.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-bold text-[#2E5B1C] text-xs uppercase tracking-wider">
                        {t.modal.ingredientsTitle}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {productIngredients.map((ing) => (
                          <div
                            key={ing.name}
                            className="bg-white rounded-xl p-2.5 border border-[#4F7D1B]/5 shadow-2xs text-xs"
                          >
                            <span className="font-bold text-[#4F7D1B]">{ing.name}:</span>{" "}
                            <span>{ing.benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* How to use */}
                  <div className="space-y-1">
                    <h4 className="font-bold text-[#2E5B1C] text-xs uppercase tracking-wider">
                      {t.modal.usageTitle}
                    </h4>
                    <p className="text-xs italic bg-[#4F7D1B]/5 p-3 rounded-xl border border-[#4F7D1B]/5">
                      {productUsage}
                    </p>
                  </div>

                  {/* Add to Cart Actions */}
                  <div className="pt-4 border-t border-[#4F7D1B]/5 flex flex-col sm:flex-row items-center gap-3">
                    <div className="flex items-center gap-2 border border-[#4F7D1B]/10 rounded-xl p-1 bg-white shadow-3xs">
                      <button
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-stone-100 transition-colors text-[#2E5B1C] font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-semibold w-8 text-center text-[#2E5B1C]">{qty}</span>
                      <button
                        onClick={() => setQty((q) => q + 1)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-stone-100 transition-colors text-[#2E5B1C] font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        onAddToCart(product, qty);
                        setSuccessMsg(t.modal.addedToCart.replace("{qty}", qty.toString()).replace("{name}", product.name));
                        setTimeout(() => setSuccessMsg(""), 3000);
                      }}
                      className="flex-1 w-full bg-gradient-to-r from-[#4F7D1B] to-[#2E5B1C] text-white py-3 rounded-xl text-sm font-semibold hover:opacity-95 transition-opacity flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/10 cursor-pointer"
                    >
                      <ShoppingCart size={16} /> {lang === "mr" ? "कार्टमध्ये जोडा" : "Add to Cart"} (₹{priceNum * qty})
                    </button>
                  </div>
                  {successMsg && (
                    <div className="text-xs font-semibold text-[#4F7D1B] bg-emerald-50 p-2 rounded-xl border border-emerald-100 flex items-center justify-center gap-1.5">
                      <Sparkles size={13} className="text-[#C8A96A]" />
                      <span>{successMsg}</span>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "results" && (
                <div className="space-y-4">
                  <ResultSlider product={product} lang={lang} />
                </div>
              )}

              {activeTab === "reviews" && (
                <div className="space-y-6">
                  {/* Write a review */}
                  <form
                    onSubmit={handleAddReview}
                    className="bg-white/80 border border-[#4F7D1B]/5 rounded-2xl p-4 shadow-3xs space-y-3"
                  >
                    <h4 className="font-bold text-[#2E5B1C] text-xs uppercase tracking-wider">
                      {t.modal.writeReview}
                    </h4>
                    {successMsg && (
                      <div className="text-xs text-emerald-700 bg-emerald-50 p-2.5 rounded-lg border border-emerald-100 font-semibold flex items-center gap-1.5">
                        <Sparkles size={13} className="text-[#C8A96A]" />
                        <span>{successMsg}</span>
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="font-semibold text-stone-600 block mb-1">{t.modal.nameLabel}</label>
                        <input
                          type="text"
                          required
                          value={newReview.name}
                          onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                          placeholder={lang === "mr" ? "अंजली नायर" : "Anjali Nair"}
                          className="w-full border border-stone-200 rounded-lg p-2 outline-none focus:border-[#4F7D1B] bg-white"
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-stone-600 block mb-1">{t.modal.ratingLabel}</label>
                        <div className="flex gap-1 mt-1">
                          {Array.from({ length: 5 }).map((_, rIdx) => {
                            const starVal = rIdx + 1;
                            return (
                              <button
                                key={rIdx}
                                type="button"
                                onClick={() => setNewReview({ ...newReview, rating: starVal })}
                                className="text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                              >
                                <Star
                                  size={20}
                                  fill={starVal <= newReview.rating ? "#C8A96A" : "none"}
                                  color="#C8A96A"
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs">
                      <label className="font-semibold text-stone-600 block mb-1">{t.modal.commentLabel}</label>
                      <textarea
                        required
                        value={newReview.comment}
                        onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                        placeholder={lang === "mr" ? "आम्हाला सांगा की तुम्हाला हे उत्पादन का आवडले..." : "Tell us what you liked about this product..."}
                        rows={2}
                        className="w-full border border-stone-200 rounded-lg p-2 outline-none focus:border-[#4F7D1B] bg-white resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="bg-[#2E5B1C] hover:bg-[#4F7D1B] text-white font-semibold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
                    >
                      {t.modal.submitReview}
                    </button>
                  </form>

                  {/* Reviews List */}
                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                    {reviews.length === 0 ? (
                      <p className="text-xs text-center py-6 text-stone-400">
                        {t.modal.noReviews}
                      </p>
                    ) : (
                      reviews.map((r) => (
                        <div
                          key={r.id}
                          className="border-b border-stone-100 pb-3 last:border-b-0 text-xs space-y-1"
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-[#2E5B1C]">{r.name}</span>
                            <span className="text-[10px] text-stone-400">{r.date}</span>
                          </div>
                          <div className="flex text-amber-400">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                size={10}
                                fill={i < r.rating ? "#C8A96A" : "none"}
                                color="#C8A96A"
                              />
                            ))}
                          </div>
                          <p className="text-stone-600 leading-relaxed mt-1">{r.comment}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
