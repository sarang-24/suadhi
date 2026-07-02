import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Leaf, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  RotateCcw, 
  Sparkles, 
  ShoppingBag, 
  Droplets, 
  Wind, 
  Flame, 
  ShieldCheck,
  Heart
} from "lucide-react";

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

interface RoutineQuizProps {
  lang: "en" | "mr";
  t: any;
  products: Product[];
  onAddBundleToCart: (bundleItem: CartItem) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onNavigateToProducts: () => void;
}

export function RoutineQuiz({
  lang,
  t,
  products,
  onAddBundleToCart,
  onAddToCart,
  onNavigateToProducts,
}: RoutineQuizProps) {
  const [step, setStep] = useState<"intro" | number | "analyzing" | "results">("intro");
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [analysisStep, setAnalysisStep] = useState(0);
  const [activeDoshaTab, setActiveDoshaTab] = useState<"vata" | "pitta" | "kapha">("vata");

  // Localized Quiz Data
  const quizData = {
    en: {
      title: "Find Your Perfect Ayurvedic Routine",
      subtitle: "Discover your hair and skin profile and get a customized herbal care routine with a special 10% bundle discount.",
      startBtn: "Start Consultation",
      prevBtn: "Previous",
      nextBtn: "Next Question",
      recalculateBtn: "Retake Quiz",
      analyzingStates: [
        "Analyzing your concerns...",
        "Evaluating Ayurvedic element balance (Doshas)...",
        "Selecting optimal herbal extracts...",
        "Formulating your custom daily routine...",
      ],
      questions: [
        {
          id: 1,
          question: "What is your primary hair concern?",
          icon: <Wind size={24} className="text-[#C8A96A]" />,
          options: [
            { key: "hairfall", label: "Hair Fall & Weak Roots", desc: "Noticeable hair fall, thinning, or fragile hair shafts.", icon: "🍂" },
            { key: "dandruff", label: "Dandruff & Itchy Scalp", desc: "Dry flakes, scalp itchiness, or excess oil buildup.", icon: "❄️" },
            { key: "dryness", label: "Dry, Frizzy & Dull Hair", desc: "Lack of moisture, rough texture, or frizzy flyaways.", icon: "🌵" },
            { key: "growth", label: "Slow Growth & Split Ends", desc: "Damaged ends, breakage, or difficulty growing hair long.", icon: "🌱" },
          ],
        },
        {
          id: 2,
          question: "How would you describe your skin type?",
          icon: <Droplets size={24} className="text-[#C8A96A]" />,
          options: [
            { key: "dry_skin", label: "Dry & Dehydrated", desc: "Feels tight, flaky, or lacks natural glow.", icon: "🥛" },
            { key: "oily_skin", label: "Oily & Acne-Prone", desc: "Frequent breakouts, excess shine, or visible pores.", icon: "🍃" },
            { key: "sensitive_skin", label: "Sensitive & Irritated", desc: "Prone to redness, itching, or allergic reactions.", icon: "🌸" },
            { key: "normal_skin", label: "Normal & Balanced", desc: "Generally clear, comfortable, and well-balanced.", icon: "✨" },
          ],
        },
        {
          id: 3,
          question: "What is your main skincare goal?",
          icon: <Flame size={24} className="text-[#C8A96A]" />,
          options: [
            { key: "nourish", label: "Deep Nourishment & Glow", desc: "Achieve radiant, soft, and healthy-looking skin.", icon: "🍯" },
            { key: "clear", label: "Clear Skin & Acne Control", desc: "Reduce blemishes, soothe inflammation, and purify skin.", icon: "🌿" },
            { key: "protect", label: "Daily Protection & Healing", desc: "Strengthen skin barrier and protect from environmental damage.", icon: "🛡️" },
          ],
        },
        {
          id: 4,
          question: "How much exposure do you have to dust, sun, or AC daily?",
          icon: <Sparkles size={24} className="text-[#C8A96A]" />,
          options: [
            { key: "high_outdoor", label: "High Outdoor Exposure", desc: "Commuting, sun exposure, dust, and pollution.", icon: "☀️" },
            { key: "high_indoor", label: "High Indoor AC Exposure", desc: "Sitting in air-conditioned offices or dry indoor environments.", icon: "❄️" },
            { key: "moderate", label: "Moderate & Balanced", desc: "A healthy mix of indoor and outdoor time.", icon: "🏡" },
          ],
        },
      ],
      results: {
        title: "Your Ayurvedic Care Profile",
        doshaTitle: "Dominant Profile:",
        ctaBundle: "Add Complete Routine to Cart",
        discountBadge: "10% Bundle Discount Applied!",
        includedTitle: "What's in your bundle:",
        individualTitle: "Or add products individually:",
        addToCart: "Add to Cart",
      }
    },
    mr: {
      title: "तुमचे परिपूर्ण आयुर्वेदिक रुटीन शोधा",
      subtitle: "तुमच्या केसांची आणि त्वचेची वैशिष्ट्ये शोधा आणि विशेष १०% बंडल सवलतीसह वैयक्तिकृत हर्बल काळजीचे रुटीन मिळवा.",
      startBtn: "सल्लामसलत सुरू करा",
      prevBtn: "मागे",
      nextBtn: "पुढील प्रश्न",
      recalculateBtn: "पुन्हा क्विझ घ्या",
      analyzingStates: [
        "तुमच्या समस्यांचे विश्लेषण करत आहे...",
        "आयुर्वेदिक घटकांच्या संतुलनाचे (दोष) मूल्यमापन करत आहे...",
        "सर्वोत्तम हर्बल अर्क निवडत आहे...",
        "तुमचे सानुकूल दैनिक रुटीन तयार करत आहे...",
      ],
      questions: [
        {
          id: 1,
          question: "तुमची केसांची मुख्य समस्या काय आहे?",
          icon: <Wind size={24} className="text-[#C8A96A]" />,
          options: [
            { key: "hairfall", label: "केस गळणे आणि कमकुवत मुळे", desc: "केस गळणे, विरळ होणे किंवा केसांचे कूप कमकुवत होणे.", icon: "🍂" },
            { key: "dandruff", label: "कोंडा आणि खाज सुटणारी टाळू", desc: "कोरडे पापुद्रे, टाळूला खाज सुटणे किंवा जास्त तेल साठणे.", icon: "❄️" },
            { key: "dryness", label: "कोरडे, विस्कटलेले आणि निस्तेज केस", desc: "ओलाव्याची कमतरता, खडबडीत पोत किंवा केस विस्कटणे.", icon: "🌵" },
            { key: "growth", label: "मंद वाढ आणि दुभंगलेली टोके (Split Ends)", desc: "दुभंगलेली टोके, केस तुटणे किंवा केस वाढण्यास अडचण.", icon: "🌱" },
          ],
        },
        {
          id: 2,
          question: "तुम्ही तुमच्या त्वचेचे वर्णन कसे कराल?",
          icon: <Droplets size={24} className="text-[#C8A96A]" />,
          options: [
            { key: "dry_skin", label: "कोरडी आणि निर्जलीकृत (Dry)", desc: "त्वचा ओढल्यासारखी वाटते, पापुद्रे निघतात किंवा चमक नसलेली वाटते.", icon: "🥛" },
            { key: "oily_skin", label: "तेलकट आणि मुरुम प्रवण (Oily)", desc: "सतत येणारे पुरळ, जास्त चमक किंवा मोठी छिद्रे.", icon: "🍃" },
            { key: "sensitive_skin", label: "संवेदनशील आणि जळजळ होणारी", desc: "त्वचेवर लालसरपणा, खाज सुटणे किंवा एलर्जी होणे.", icon: "🌸" },
            { key: "normal_skin", label: "सामान्य आणि संतुलित", desc: "साधारणपणे स्वच्छ, आरामदायी आणि व्यवस्थित संतुलित त्वचा.", icon: "✨" },
          ],
        },
        {
          id: 3,
          question: "तुमचे मुख्य त्वचा निगा ध्येय काय आहे?",
          icon: <Flame size={24} className="text-[#C8A96A]" />,
          options: [
            { key: "nourish", label: "खोल पोषण आणि चमक (Glow)", desc: "तेजस्वी, मऊ आणि निरोगी दिसणारी त्वचा मिळवा.", icon: "🍯" },
            { key: "clear", label: "स्वच्छ त्वचा आणि मुरुम नियंत्रण", desc: "डाग कमी करा, जळजळ शांत करा आणि त्वचा शुद्ध करा.", icon: "🌿" },
            { key: "protect", label: "दैनिक संरक्षण आणि उपचार", desc: "त्वचेचे संरक्षक कवच मजबूत करा आणि पर्यावरणापासून संरक्षण करा.", icon: "🛡️" },
          ],
        },
        {
          id: 4,
          question: "तुमचा दररोज धूळ, सूर्य किंवा एसीशी किती संपर्क येतो?",
          icon: <Sparkles size={24} className="text-[#C8A96A]" />,
          options: [
            { key: "high_outdoor", label: "जास्त प्रमाणात बाहेर जाणे (Outdoor)", desc: "प्रवास, उन्हाचा संपर्क, धूळ आणि प्रदूषण.", icon: "☀️" },
            { key: "high_indoor", label: "एसी खोलीत जास्त वेळ राहणे (Indoor)", desc: "एअर-कंडिशन्ड ऑफिस किंवा कोरड्या घरातील वातावरणात बसणे.", icon: "❄️" },
            { key: "moderate", label: "मध्यम आणि संतुलित", desc: "घरात आणि बाहेर घालवलेल्या वेळेचे निरोगी मिश्रण.", icon: "🏡" },
          ],
        },
      ],
      results: {
        title: "तुमचे आयुर्वेदिक केअर प्रोफाइल",
        doshaTitle: "प्रमुख प्रोफाइल:",
        ctaBundle: "संपूर्ण रुटीन कार्टमध्ये जोडा",
        discountBadge: "१०% बंडल सवलत लागू केली आहे!",
        includedTitle: "तुमच्या बंडलमध्ये काय समाविष्ट आहे:",
        individualTitle: "किंवा वैयक्तिकरित्या उत्पादने जोडा:",
        addToCart: "कार्टमध्ये जोडा",
      }
    }
  };

  const activeT = quizData[lang];

  // Logic to calculate results based on answers
  const getRecommendation = () => {
    const hairAns = answers[1];
    const skinAns = answers[2];
    const goalAns = answers[3];
    const envAns = answers[4];

    let recommendedIds: number[] = [];
    let profileNameEn = "";
    let profileNameMr = "";
    let explanationEn = "";
    let explanationMr = "";

    // 1. Hair logic
    if (hairAns === "hairfall") {
      recommendedIds.push(5, 1); // Hair Oil (5) + Shampoo (1)
      profileNameEn = "Vata Hair Fall";
      profileNameMr = "वात केस गळती";
      explanationEn = "Your profile shows hair roots weakened by dry environmental factors. Bhringraj and Amla are ideal to deeply nourish follicles and reduce hair fall.";
      explanationMr = "तुमचे प्रोफाइल कोरड्या पर्यावरणीय घटकांमुळे कमकुवत झालेली केसांची मुळे दर्शवते. भृंगराज आणि आवळा केसांच्या मुळांना खोलवर पोषण देण्यासाठी आणि केस गळती कमी करण्यासाठी अत्यंत योग्य आहेत.";
    } else if (hairAns === "dandruff") {
      recommendedIds.push(2, 1); // Hair Soap (2) + Shampoo (1)
      profileNameEn = "Kapha Dandruff & Scalp Congestion";
      profileNameMr = "कफ कोंडा आणि टाळूची कोंडी";
      explanationEn = "Excess oil and scalp buildup point to a Kapha imbalance. Tulsi and Fenugreek in our Herbal Hair Soap will naturally disinfect, soothe, and eliminate dandruff.";
      explanationMr = "टाळूवर जास्त तेल आणि कोंडा कफ दोषाचे असंतुलन दर्शवतो. आमच्या हर्बल हेअर सोपमधील तुळशी आणि मेथी नैसर्गिकरित्या जंतूनाशक म्हणून काम करतात आणि कोंडा दूर करतात.";
    } else if (hairAns === "dryness") {
      recommendedIds.push(5, 2); // Hair Oil (5) + Hair Soap (2)
      profileNameEn = "Vata Dryness & Frizz";
      profileNameMr = "वात केसांचा कोरडेपणा आणि कोंडा";
      explanationEn = "Dry, frizzy hair is a classic Vata sign. Sesame and Coconut oils infused with Hibiscus will restore moisture, seal the hair cuticle, and add a brilliant shine.";
      explanationMr = "कोरडे आणि विस्कटलेले केस हे वात दोषाचे मुख्य लक्षण आहे. जास्वंदयुक्त तीळ आणि खोबरेल तेल ओलावा परत आणण्यास, केसांचा पोत सुधारण्यास आणि उत्कृष्ट चमक देण्यास मदत करते.";
    } else { // growth / split ends
      recommendedIds.push(5, 1); // Hair Oil (5) + Shampoo (1)
      profileNameEn = "Pitta Scalp Heat & Slow Growth";
      profileNameMr = "पित्त टाळूची उष्णता आणि मंद वाढ";
      explanationEn = "Scalp heat and split ends are associated with Pitta. Natural Amla and Shikakai cleanse gently without stripping natural oils, promoting strong and steady hair growth.";
      explanationMr = "टाळूची उष्णता आणि दुभंगलेली टोके पित्त दोषाशी संबंधित आहेत. नैसर्गिक आवळा आणि शिकाकाई नैसर्गिक तेल न घालवता हळूवारपणे स्वच्छ करतात आणि केसांच्या निरोगी वाढीस प्रोत्साहन देतात.";
    }

    // 2. Skin logic
    if (skinAns === "dry_skin" || goalAns === "nourish") {
      recommendedIds.push(4); // Body Wash (4)
      profileNameEn += " & Vata Dry Skin";
      profileNameMr += " आणि वात कोरडी त्वचा";
      explanationEn += " For your skin, Honey and Damascus Rose in our body wash provide long-lasting hydration and restore a natural, healthy glow.";
      explanationMr += " तुमच्या त्वचेसाठी, आमच्या बॉडी वॉशमधील मध आणि दमास्कस गुलाब दीर्घकाळ टिकणारा ओलावा देतात आणि नैसर्गिक, निरोगी चमक आणतात.";
    } else if (skinAns === "oily_skin" || skinAns === "sensitive_skin" || goalAns === "clear") {
      recommendedIds.push(3); // Body Soap (3)
      profileNameEn += " & Pitta Sensitive Skin";
      profileNameMr += " आणि पित्त संवेदनशील त्वचा";
      explanationEn += " For your skin, Wild Turmeric and Aloe Vera provide anti-inflammatory, anti-bacterial protection to heal breakouts and soothe sensitive skin.";
      explanationMr += " तुमच्या त्वचेसाठी, रानहळद आणि कोरफड मुरुम बरे करण्यासाठी आणि संवेदनशील त्वचेला आराम देण्यासाठी दाहक-विरोधी आणि जंतूनाशक संरक्षण प्रदान करतात.";
    } else { // normal_skin or protect
      recommendedIds.push(3); // Body Soap (3)
      profileNameEn += " & Balanced Skin Profile";
      profileNameMr += " आणि संतुलित त्वचा प्रोफाइल";
      explanationEn += " For skin maintenance, Aloe Vera and Shea Butter keep your skin barrier resilient, soft, and fully protected daily.";
      explanationMr += " त्वचेच्या देखभालीसाठी, कोरफड आणि शिया बटर तुमच्या त्वचेचे रक्षक कवच दररोज मजबूत, मऊ आणि पूर्णपणे सुरक्षित ठेवतात.";
    }

    // Filter unique IDs and map to actual products
    const uniqueIds = Array.from(new Set(recommendedIds));
    const recommendedProducts = uniqueIds.map(id => products.find(p => p.id === id)).filter(Boolean) as Product[];

    // Calculate bundle pricing
    const originalSum = recommendedProducts.reduce((sum, p) => {
      const priceVal = parseInt(p.price.replace(/[^\d]/g, ""));
      return sum + priceVal;
    }, 0);
    const discountedPrice = Math.round(originalSum * 0.9); // 10% off

    return {
      profileName: lang === "mr" ? profileNameMr : profileNameEn,
      explanation: lang === "mr" ? explanationMr : explanationEn,
      recommendedProducts,
      originalSum,
      discountedPrice,
      saving: originalSum - discountedPrice
    };
  };

  const handleOptionSelect = (questionId: number, optionKey: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: optionKey }));
  };

  const handleNext = () => {
    const currentQuestionIndex = step as number;
    if (currentQuestionIndex < activeT.questions.length) {
      setStep(currentQuestionIndex + 1);
    } else {
      // Go to analyzing screen
      setStep("analyzing");
    }
  };

  const handlePrev = () => {
    const currentQuestionIndex = step as number;
    if (currentQuestionIndex > 1) {
      setStep(currentQuestionIndex - 1);
    } else {
      setStep("intro");
    }
  };

  // Trigger analysis animation when entering "analyzing" state
  useEffect(() => {
    if (step === "analyzing") {
      setAnalysisStep(0);
      const interval = setInterval(() => {
        setAnalysisStep(prev => {
          if (prev < activeT.analyzingStates.length - 1) {
            return prev + 1;
          } else {
            clearInterval(interval);
            setStep("results");
            return prev;
          }
        });
      }, 900);
      return () => clearInterval(interval);
    }
  }, [step, activeT.analyzingStates.length]);

  const handleAddBundle = (rec: ReturnType<typeof getRecommendation>) => {
    const includedProductNames = rec.recommendedProducts.map(p => p.name).join(" + ");
    const bundleItem: CartItem = {
      id: -99, // Special unique ID for the bundle
      name: lang === "mr" 
        ? `आयुर्वेदिक रुटीन बंडल (${rec.recommendedProducts.map(p => p.name).join(" + ")})`
        : `Ayurvedic Routine Bundle (${includedProductNames})`,
      price: rec.discountedPrice,
      quantity: 1,
      img: rec.recommendedProducts[0]?.img || "/images/hair_oil_details.jpg",
      tagline: lang === "mr" ? "तुमच्यासाठी खास बनवलेले" : "Customized for your profile",
    };

    onAddBundleToCart(bundleItem);
  };

  const recommendation = step === "results" ? getRecommendation() : null;

  return (
    <div className="min-h-[85vh] py-16 px-4 bg-[#FFF8F0] relative overflow-hidden flex flex-col items-center justify-start gap-8">
      {/* Decorative leaf backgrounds */}
      <div className="absolute top-10 right-[-5%] opacity-5 text-[#4F7D1B] pointer-events-none rotate-[45deg]">
        <Leaf size={240} strokeWidth={0.5} />
      </div>
      <div className="absolute bottom-10 left-[-5%] opacity-5 text-[#4F7D1B] pointer-events-none rotate-[-30deg]">
        <Leaf size={200} strokeWidth={0.5} />
      </div>

      <div className="max-w-3xl w-full relative z-10">
        <AnimatePresence mode="wait">
          {/* INTRO STEP */}
          {step === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="bg-white/80 backdrop-blur-md rounded-[32px] p-8 md:p-12 border border-[#4F7D1B]/15 shadow-xl text-center max-w-2xl mx-auto"
            >
              <div className="w-16 h-16 bg-[#2E5B1C] rounded-full flex items-center justify-center mx-auto mb-6 shadow-md shadow-[#2E5B1C]/20">
                <Leaf size={28} className="text-[#C8A96A]" strokeWidth={2} />
              </div>

              <h1 className="font-serif font-bold text-3xl md:text-4xl text-[#2E5B1C] leading-tight mb-4">
                {activeT.title}
              </h1>
              <p className="text-stone-600 text-sm md:text-base max-w-lg mx-auto leading-relaxed mb-8">
                {activeT.subtitle}
              </p>

              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-10 text-left">
                <div className="flex items-center gap-2.5 bg-[#FFF8F0] p-3 rounded-2xl border border-[#4F7D1B]/10">
                  <ShieldCheck size={18} className="text-[#4F7D1B]" />
                  <span className="text-xs font-semibold text-[#2E5B1C]">{lang === "mr" ? "१००% नैसर्गिक साहित्य" : "100% Herbal Recipe"}</span>
                </div>
                <div className="flex items-center gap-2.5 bg-[#FFF8F0] p-3 rounded-2xl border border-[#4F7D1B]/10">
                  <Heart size={18} className="text-[#4F7D1B]" />
                  <span className="text-xs font-semibold text-[#2E5B1C]">{lang === "mr" ? "केमिकल-मुक्त काळजी" : "Chemical-Free"}</span>
                </div>
              </div>

              <button
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#4F7D1B] to-[#2E5B1C] hover:from-[#2E5B1C] hover:to-[#152F0D] text-white font-semibold py-4 px-8 rounded-2xl shadow-lg shadow-[#2E5B1C]/20 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
              >
                {activeT.startBtn} <ArrowRight size={18} />
              </button>
            </motion.div>
          )}

          {/* QUESTION STEPS (1-4) */}
          {typeof step === "number" && (
            <motion.div
              key={`q-${step}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="bg-white/90 backdrop-blur-md rounded-[32px] p-6 md:p-10 border border-[#4F7D1B]/15 shadow-xl w-full"
            >
              {/* Progress Indicator */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2 text-[#4F7D1B] font-medium text-xs md:text-sm">
                  {activeT.questions[step - 1].icon}
                  <span className="font-semibold tracking-wider uppercase">
                    {lang === "mr" ? `प्रश्न ${step} पैकी 4` : `Question ${step} of 4`}
                  </span>
                </div>
                <div className="w-24 md:w-32 bg-stone-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-[#C8A96A] h-full transition-all duration-300"
                    style={{ width: `${(step / 4) * 100}%` }}
                  />
                </div>
              </div>

              <h2 className="font-serif font-bold text-2xl text-[#2E5B1C] mb-6 leading-snug">
                {activeT.questions[step - 1].question}
              </h2>

              {/* Options Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {activeT.questions[step - 1].options.map((opt) => {
                  const isSelected = answers[step] === opt.key;
                  return (
                    <button
                      key={opt.key}
                      onClick={() => handleOptionSelect(step, opt.key)}
                      style={{
                        borderColor: isSelected ? "#C8A96A" : "rgba(79, 125, 27, 0.08)",
                        backgroundColor: isSelected ? "#FFF8F0" : "#fff",
                      }}
                      className="flex gap-4 p-5 rounded-2xl border text-left transition-all duration-200 hover:scale-[1.01] hover:shadow-md cursor-pointer group"
                    >
                      <span className="text-3xl select-none">{opt.icon}</span>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-sm md:text-base text-[#2E5B1C] mb-1 group-hover:text-[#4F7D1B]">
                          {opt.label}
                        </h4>
                        <p className="text-xs text-stone-500 leading-normal">
                          {opt.desc}
                        </p>
                      </div>
                      <div 
                        className={`w-5 h-5 rounded-full border flex items-center justify-center self-center transition-colors ${
                          isSelected ? "border-[#C8A96A] bg-[#C8A96A]" : "border-stone-200"
                        }`}
                      >
                        {isSelected && <Check size={12} className="text-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between border-t border-stone-100 pt-6">
                <button
                  onClick={handlePrev}
                  className="flex items-center gap-2 text-stone-500 hover:text-[#2E5B1C] font-medium text-sm transition-colors cursor-pointer"
                >
                  <ArrowLeft size={16} /> {activeT.prevBtn}
                </button>
                <button
                  onClick={handleNext}
                  disabled={!answers[step]}
                  style={{
                    opacity: answers[step] ? 1 : 0.5,
                    cursor: answers[step] ? "pointer" : "not-allowed",
                  }}
                  className="flex items-center gap-2 bg-[#2E5B1C] hover:bg-[#4F7D1B] text-white font-semibold py-3.5 px-6 rounded-xl shadow-md transition-all duration-200"
                >
                  {activeT.nextBtn} <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* ANALYZING STEP */}
          {step === "analyzing" && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white/90 backdrop-blur-md rounded-[32px] p-12 border border-[#4F7D1B]/15 shadow-xl text-center max-w-md mx-auto"
            >
              <div className="relative w-20 h-20 mx-auto mb-8">
                {/* Rotating leaf container */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
                  className="absolute inset-0 border-4 border-dashed border-[#C8A96A]/30 rounded-full flex items-center justify-center"
                />
                <div className="absolute inset-0 flex items-center justify-center text-[#4F7D1B]">
                  <Leaf size={32} className="animate-pulse" />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={analysisStep}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="text-[#2E5B1C] font-semibold text-base"
                >
                  {activeT.analyzingStates[analysisStep]}
                </motion.p>
              </AnimatePresence>
            </motion.div>
          )}

          {/* RESULTS STEP */}
          {step === "results" && recommendation && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="bg-white/90 backdrop-blur-md rounded-[32px] p-6 md:p-10 border border-[#4F7D1B]/15 shadow-xl w-full"
            >
              {/* Result Header */}
              <div className="text-center max-w-xl mx-auto mb-8">
                <div className="inline-flex items-center gap-1.5 bg-[#FFF8F0] px-4 py-1.5 rounded-full border border-[#4F7D1B]/10 text-[#4F7D1B] text-xs font-semibold uppercase tracking-wider mb-3">
                  <Sparkles size={13} className="text-[#C8A96A]" /> {activeT.results.title}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#2E5B1C] mb-3">
                  {recommendation.profileName}
                </h2>
                <p className="text-stone-600 text-xs md:text-sm leading-relaxed">
                  {recommendation.explanation}
                </p>
              </div>

              {/* Recommended Bundle Box */}
              <div className="bg-gradient-to-br from-[#2E5B1C] to-[#152F0D] rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden mb-10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-10 -translate-y-10" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                  <div>
                    <span className="bg-[#C8A96A] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 inline-block">
                      {activeT.results.discountBadge}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold font-serif mb-1">
                      {lang === "mr" ? "तुमचा सानुकूल आयुर्वेदिक संच" : "Your Custom Ayurvedic Bundle"}
                    </h3>
                    <p className="text-xs text-stone-300 max-w-md">
                      {lang === "mr" 
                        ? "विशेष १०% सवलतीसह तुमच्या गरजेनुसार डिझाइन केलेले उत्पादन बंडल." 
                        : "Crafted specifically for your concerns. Get all recommended products together and save."}
                    </p>
                  </div>

                  <div className="text-left md:text-right border-t border-white/10 md:border-t-0 pt-4 md:pt-0">
                    <div className="text-xs text-stone-300 line-through">
                      ₹{recommendation.originalSum}
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-[#C8A96A]">
                      ₹{recommendation.discountedPrice}
                    </div>
                    <div className="text-[11px] text-emerald-400 font-semibold mt-1">
                      {lang === "mr" ? `तुम्ही वाचवाल ₹${recommendation.saving}!` : `You save ₹${recommendation.saving}!`}
                    </div>
                  </div>
                </div>

                {/* Included Products List */}
                <div className="mt-8 border-t border-white/10 pt-6">
                  <h4 className="text-xs font-semibold text-stone-300 uppercase tracking-wider mb-4">
                    {activeT.results.includedTitle}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {recommendation.recommendedProducts.map((p) => (
                      <div 
                        key={p.id} 
                        className="bg-white/5 border border-white/10 rounded-2xl p-3 flex items-center gap-3"
                      >
                        <img 
                          src={p.img} 
                          alt={p.name} 
                          className="w-12 h-12 rounded-xl object-cover border border-white/10 flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <h5 className="font-bold text-xs truncate text-white">{p.name}</h5>
                          <p className="text-[10px] text-[#C8A96A] truncate uppercase tracking-wide font-medium">{p.tagline}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add Bundle Button */}
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={() => handleAddBundle(recommendation)}
                    className="w-full md:w-auto bg-[#C8A96A] hover:bg-[#b89758] text-white font-bold py-4 px-8 rounded-2xl shadow-lg shadow-[#C8A96A]/20 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag size={18} /> {activeT.results.ctaBundle}
                  </button>
                </div>
              </div>

              {/* Individual Products Listing */}
              <div className="border-t border-stone-100 pt-8">
                <h4 className="text-sm font-bold text-[#2E5B1C] mb-4">
                  {activeT.results.individualTitle}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {recommendation.recommendedProducts.map((p) => (
                    <div 
                      key={p.id} 
                      className="bg-white rounded-2xl p-4 border border-[#2E5B1C]/5 shadow-sm flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img 
                          src={p.img} 
                          alt={p.name} 
                          className="w-14 h-14 rounded-xl object-cover border border-stone-100 flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <h5 className="font-bold text-sm text-[#2E5B1C] truncate">{p.name}</h5>
                          <p className="text-[10px] text-[#C8A96A] font-semibold uppercase tracking-wider truncate">{p.tagline}</p>
                          <p className="text-xs font-semibold text-[#4F7D1B] mt-0.5">{p.price}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => onAddToCart(p, 1)}
                        className="bg-[#2E5B1C] hover:bg-[#4F7D1B] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer flex-shrink-0"
                      >
                        {activeT.results.addToCart}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Retake Quiz */}
              <div className="flex justify-center mt-10 border-t border-stone-100 pt-6">
                <button
                  onClick={() => {
                    setAnswers({});
                    setStep("intro");
                  }}
                  className="flex items-center gap-2 text-stone-500 hover:text-[#2E5B1C] font-semibold text-sm transition-colors cursor-pointer"
                >
                  <RotateCcw size={16} /> {activeT.recalculateBtn}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Ayurvedic Elements & Dosha Guide Section */}
      <div className="max-w-3xl w-full bg-white/80 backdrop-blur-md rounded-[32px] p-6 md:p-10 border border-[#4F7D1B]/15 shadow-xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 bg-[#FFF8F0] px-4 py-1.5 rounded-full border border-[#4F7D1B]/10 text-[#4F7D1B] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles size={13} className="text-[#C8A96A]" /> {t.dosha.guideTitle}
          </div>
          <p className="text-stone-600 text-xs md:text-sm leading-relaxed max-w-xl mx-auto">
            {t.dosha.guideSubtitle}
          </p>
        </div>

        {/* Tab Selection Row */}
        <div className="flex justify-center gap-2.5 mb-8 flex-wrap">
          {[
            { key: "vata", label: t.dosha.vataTitle, icon: Wind, color: "#C8A96A", bg: "rgba(200,169,106,0.08)" },
            { key: "pitta", label: t.dosha.pittaTitle, icon: Flame, color: "#D32F2F", bg: "rgba(211,47,47,0.08)" },
            { key: "kapha", label: t.dosha.kaphaTitle, icon: Droplets, color: "#1B7D5A", bg: "rgba(27,125,90,0.08)" },
          ].map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeDoshaTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveDoshaTab(tab.key as any)}
                style={{
                  borderColor: isActive ? tab.color : "rgba(79, 125, 27, 0.1)",
                  backgroundColor: isActive ? tab.bg : "#fff",
                  color: isActive ? tab.color : "#666",
                  boxShadow: isActive ? `0 4px 14px ${tab.color}15` : "none",
                }}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl border text-xs md:text-sm font-bold transition-all duration-200 cursor-pointer hover:scale-[1.01]"
              >
                <TabIcon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Details */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDoshaTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            style={{
              background: "#ffffff",
              border: "1px solid rgba(79,125,27,0.08)",
              borderRadius: "24px",
              padding: "24px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
            }}
            className="space-y-6"
          >
            {/* Subheader */}
            <div className="flex items-center gap-2 mb-2 pb-3 border-b border-stone-100">
              <span className="bg-[#FFF8F0] text-[#4F7D1B] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-[#4F7D1B]/10">
                {activeDoshaTab === "vata" ? t.dosha.vataSub : activeDoshaTab === "pitta" ? t.dosha.pittaSub : t.dosha.kaphaSub}
              </span>
            </div>

            {/* Content Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs md:text-sm">
              {/* Characteristics Column */}
              <div className="space-y-2">
                <h5 className="font-bold text-[#2E5B1C] uppercase tracking-wide text-xs">
                  {lang === "mr" ? "केस आणि त्वचा वैशिष्ट्ये" : "Hair & Skin Traits"}
                </h5>
                <p className="text-stone-600 leading-relaxed">
                  {activeDoshaTab === "vata" ? t.dosha.vataTraits : activeDoshaTab === "pitta" ? t.dosha.pittaTraits : t.dosha.kaphaTraits}
                </p>
              </div>

              {/* Diet Tips Column */}
              <div className="space-y-2">
                <h5 className="font-bold text-[#2E5B1C] uppercase tracking-wide text-xs">
                  {lang === "mr" ? "आहार आणि जीवनशैली" : "Diet & Lifestyle"}
                </h5>
                <p className="text-stone-600 leading-relaxed">
                  {activeDoshaTab === "vata" ? t.dosha.vataDiet : activeDoshaTab === "pitta" ? t.dosha.pittaDiet : t.dosha.kaphaDiet}
                </p>
              </div>

              {/* Sourced Herbs Column */}
              <div className="space-y-2">
                <h5 className="font-bold text-[#2E5B1C] uppercase tracking-wide text-xs">
                  {lang === "mr" ? "उपयुक्त औषधी वनस्पती" : "Beneficial Herbs"}
                </h5>
                <p className="text-stone-600 leading-relaxed">
                  {activeDoshaTab === "vata" ? t.dosha.vataHerbs : activeDoshaTab === "pitta" ? t.dosha.pittaHerbs : t.dosha.kaphaHerbs}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 text-center text-[10px] text-stone-400 font-semibold italic">
          {t.dosha.clickPrompt}
        </div>
      </div>
    </div>
  );
}
