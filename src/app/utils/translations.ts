export interface TranslationDict {
  nav: {
    home: string;
    about: string;
    products: string;
    events: string;
    reviews: string;
    contact: string;
    cart: string;
    shopNow: string;
    quiz: string;
  };
  hero: {
    tagline: string;
    title: string;
    subtitle: string;
    shopNow: string;
    contactUs: string;
  };
  benefits: {
    tagline: string;
    title: string;
    items: string[];
  };
  products: {
    tagline: string;
    title: string;
    description: string;
    viewDetails: string;
    enquire: string;
    addToCart: string;
    categories: {
      all: string;
      hair: string;
      skin: string;
    };
    list: {
      id: number;
      name: string;
      tagline: string;
      desc: string;
      badge: string;
      price: string;
      ingredients: string[];
      benefits: string[];
    }[];
  };
  ingredients: {
    tagline: string;
    title: string;
    desc: string;
    list: {
      name: string;
      benefit: string;
    }[];
  };
  about: {
    tagline: string;
    title: string;
    desc: string;
    readMore: string;
  };
  whyUs: {
    tagline: string;
    title: string;
    list: {
      title: string;
      desc: string;
    }[];
  };
  testimonials: {
    tagline: string;
    title: string;
    list: {
      name: string;
      comment: string;
      date: string; location: string; role: string; }[]; };
  gallery: {
    tagline: string;
    title: string;
    desc: string;
    tags: Record<string, string>;
  };
  contact: {
    tagline: string;
    title: string;
    visitUs: string;
    callUs: string;
    emailUs: string;
    businessHours: string;
    formTitle: string;
    firstName: string;
    lastName: string;
    email: string;
    subject: string;
    message: string;
    send: string;
    success: string;
    successSub: string;
    addressLines: string[];
    hoursLines: string[];
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    startShopping: string;
    summaryTitle: string;
    subtotal: string;
    delivery: string;
    free: string;
    freeMessage: string;
    total: string;
    infoTitle: string;
    name: string;
    phone: string;
    address: string;
    pincode: string;
    checkout: string;
    success: string;
  };
  modal: {
    storyTab: string;
    reviewsTab: string;
    hairSkinType: string;
    pureRecipe: string;
    pureRecipeDesc: string;
    ingredientsTitle: string;
    usageTitle: string;
    addedToCart: string;
    writeReview: string;
    reviewSuccess: string;
    nameLabel: string;
    ratingLabel: string;
    commentLabel: string;
    submitReview: string;
    noReviews: string;
    brandOrigin: string;
  };
  videos: {
    tagline: string;
    title: string;
    oilTitle: string;
    oilDesc: string;
    oilBadge: string;
    rangeTitle: string;
    rangeDesc: string;
    rangeBadge: string;
  };
  search: {
    placeholder: string;
    sortBy: string;
    priceLowHigh: string;
    priceHighLow: string;
    rating: string;
    noResults: string;
  };
  tracking: {
    title: string;
    subtitle: string;
    orderIdLabel: string;
    lookupPlaceholder: string;
    trackBtn: string;
    orderPlaced: string;
    orderPlacedDesc: string;
    processing: string;
    processingDesc: string;
    dispatched: string;
    dispatchedDesc: string;
    delivered: string;
    deliveredDesc: string;
    estimatedDelivery: string;
    summaryTitle: string;
    itemsPurchased: string;
    deliveryDetails: string;
    needHelp: string;
    needHelpDesc: string;
    orderNotFound: string;
    orderNotFoundDesc: string;
    backToHome: string;
    statusPending: string;
    statusCompleted: string;
  };
  dosha: {
    guideTitle: string;
    guideSubtitle: string;
    clickPrompt: string;
    vataTitle: string;
    vataSub: string;
    vataTraits: string;
    vataDiet: string;
    vataHerbs: string;
    pittaTitle: string;
    pittaSub: string;
    pittaTraits: string;
    pittaDiet: string;
    pittaHerbs: string;
    kaphaTitle: string;
    kaphaSub: string;
    kaphaTraits: string;
    kaphaDiet: string;
    kaphaHerbs: string;
  };
}

export const translations: Record<"en" | "mr", TranslationDict> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      products: "Products",
      events: "Events",
      reviews: "Reviews",
      contact: "Contact",
      cart: "Cart",
      shopNow: "Shop Now",
      quiz: "Hair & Skin Quiz",
    },
    hero: {
      tagline: "Pure • Ayurvedic • Organic",
      title: "Nature's Secret for Healthy Hair & Skin",
      subtitle: "Premium herbal hair and body care products made with carefully selected Ayurvedic ingredients to naturally nourish your skin and hair.",
      shopNow: "Shop Products",
      contactUs: "Contact Us",
    },
    benefits: {
      tagline: "Our Promise",
      title: "Why Suaadi is Good for You",
      items: [
        "Helps Reduce Hair Fall & Strengthens Roots*",
        "Enriched with Natural & Ayurvedic Herbs",
        "Regular Use May Prevent Dandruff",
        "Suitable for Daily Use",
        "Nourishes Skin Naturally",
      ],
    },
    products: {
      tagline: "Our Products",
      title: "Featured Products",
      description: "Premium Ayurvedic formulations for your hair and skin, crafted with the purest herbal ingredients.",
      viewDetails: "Details",
      enquire: "Enquire",
      addToCart: "Add to Cart",
      categories: {
        all: "All",
        hair: "Hair Care",
        skin: "Skin Care",
      },
      list: [
        {
          id: 1,
          name: "Herbal Shampoo",
          tagline: "Neem & Shikakai Formula",
          desc: "Strengthens hair roots and helps reduce hair fall. Adds natural shine and improves hair texture.",
          badge: "Limited Offer",
          price: "₹170",
          ingredients: ["Neem", "Shikakai", "Reetha", "Amla"],
          benefits: ["Reduces hair fall", "Strengthens roots", "Cleanses scalp", "Adds shine"],
        },
        {
          id: 2,
          name: "Herbal Hair Soap",
          tagline: "Tulsi & Fenugreek Blend",
          desc: "Gently cleanses scalp and helps Control Dandruff. Supports Stronger, Healthier, Naturally Nourished Hair.",
          badge: "Natural",
          price: "₹150",
          ingredients: ["Tulsi", "Fenugreek", "Coconut Oil", "Castor Oil"],
          benefits: ["Controls dandruff", "Cleanses scalp", "Reduces itchiness", "Nourishes strands"],
        },
        {
          id: 3,
          name: "Herbal Body Soap",
          tagline: "Turmeric & Aloe Vera",
          desc: "Deeply cleanses and helps maintain skin's natural moisture. Keeps skin healthy, smooth, and protected every day.",
          badge: "Organic",
          price: "₹150",
          ingredients: ["Wild Turmeric", "Aloe Vera", "Shea Butter", "Essential Oils"],
          benefits: ["Deeply cleanses", "Maintains moisture", "Brightens tone", "Heals skin"],
        },
        {
          id: 4,
          name: "Herbal Body Wash",
          tagline: "Honey & Rose Formula",
          desc: "Gently cleanses skin while nourishing it with herbal extracts. Leaves skin fresh, soft, and naturally glowing.",
          badge: "Hot Deal",
          price: "₹165",
          ingredients: ["Damascus Rose", "Wild Honey", "Almond Oil", "Glycerin"],
          benefits: ["Nourishes skin", "Gentle cleansing", "Long-lasting hydration", "Exquisite scent"],
        },
        {
          id: 5,
          name: "Herbal Hair Oil",
          tagline: "Bhringraj & Amla Infusion",
          desc: "A Natural Herbal Hair Oil that strengthens hair, promotes healthy growth, and adds a Natural shine.",
          badge: "Best Seller",
          price: "₹625",
          ingredients: ["Bhringraj", "Amla", "Sesame Oil", "Coconut Oil", "Hibiscus"],
          benefits: ["Promotes hair growth", "Strengthens hair shafts", "Prevents greying", "Deep conditioning"],
        },
      ],
    },
    ingredients: {
      tagline: "Natural Ingredients",
      title: "Nature's Pharmacy",
      desc: "We select only the finest organic botanicals known for their healing and nourishing properties in ancient Ayurvedic texts.",
      list: [
        { name: "Aloe Vera", benefit: "Anti-aging, natural coolant, natural moisturizer & conditioner" },
        { name: "Ratanjyot", benefit: "Strengthens hair, anti-fungal & anti-bacterial" },
        { name: "Vitamin E", benefit: "Natural moisturizer & heat damage repair" },
        { name: "Tulsi", benefit: "Acne treatment, UV damage repair & detox" },
        { name: "Arjun", benefit: "Natural skin toner, anti-fungal & strengthens hair roots" },
        { name: "Bhringraj", benefit: "Reduces hair fall & anti-fungal" },
        { name: "Curry Leaves", benefit: "Improves blood circulation on scalp" },
        { name: "Amla", benefit: "Reduces hair fall & strengthens roots" },
        { name: "Hibiscus", benefit: "Strengthens hair roots & natural conditioner" },
      ],
    },
    about: {
      tagline: "Our Story",
      title: "Nature's Care, Your Everyday Delight",
      desc: "Suaadi Herbal Delights creates handcrafted Ayurvedic skincare and haircare products using carefully selected natural herbs. Our mission is to provide safe, gentle, and effective personal care solutions inspired by the wisdom of Ayurveda and the goodness of nature.",
      readMore: "Read Our Story",
    },
    whyUs: {
      tagline: "Why Choose Us",
      title: "The Suaadi Difference",
      list: [
        { title: "100% Herbal Ingredients", desc: "Crafted strictly with pure herbal extracts and cold-pressed botanical oils." },
        { title: "Quality Tested", desc: "Every batch is rigorously tested to ensure absolute safety, purity, and effectiveness." },
        { title: "Chemical-Free Formulations", desc: "Completely free from harsh sulfates, parabens, silicones, and artificial colors." },
        { title: "Eco-Friendly", desc: "Sourced responsibly and packaged mindfully to minimize our footprint on mother earth." },
        { title: "Made with Ayurvedic Herbs", desc: "Based on authentic, time-tested recipes from sacred ancient Ayurvedic texts." },
        { title: "Suitable for Daily Use", desc: "Extremely gentle formulations designed to protect and nourish your skin and hair daily." },
      ],
    },
    testimonials: {
      tagline: "Testimonials",
      title: "Loved by Customers",
      list: [
        {
                "name": "Aparna Bhosale",
                "date": "09.06.2026",
                "comment": "Excellent product, feels so natural and safe to use. It has almost reduced my hair fall.",
                "location": "Pune, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Kusum Jadhavar",
                "date": "07.03.2026",
                "comment": "The soap is very moisturizing and suitable for all skin types. It deeply cleanses the skin while keeping it soft, smooth, and nourished. The refreshing herbal fragrance leaves you feeling fresh after every wash. My skin looks healthy, glowing, and naturally beautiful.",
                "location": "Mumbai, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Aarti Kanaskar",
                "date": "05.03.2026",
                "comment": "Amazing product. It makes hair soft, silky, and shiny. It helps get rid of frizzy and dry hair. You can smell the natural ingredients after use. Overall, the product is worth purchasing.",
                "location": "Thane, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Anuja",
                "date": "04.03.2026",
                "comment": "Leaves my skin soft and moisturized with no tight or dry feeling. It has helped with occasional breakouts and feels much gentler than chemical soaps.",
                "location": "Nashik, Maharashtra",
                "role": "Regular Customer"
        },
        {
                "name": "Adwait",
                "date": "28.02.2026",
                "comment": "Very beneficial from a health perspective. Within three months I experienced many benefits. It shows faster results and is excellent for daily use.",
                "location": "Pune, Maharashtra",
                "role": "Loyal Customer"
        },
        {
                "name": "Adv. Preeti Sharma",
                "date": "28.02.2026",
                "comment": "Super!",
                "location": "Nagpur, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Adv. Preeti Sharma",
                "date": "28.02.2026",
                "comment": "Excellent.",
                "location": "Nagpur, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Preeti Sharma",
                "date": "28.02.2026",
                "comment": "Good.",
                "location": "Nagpur, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Anita Bhosale",
                "date": "26.02.2026",
                "comment": "Awesome product with great results.",
                "location": "Kolhapur, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Archana Sabale",
                "date": "19.02.2026",
                "comment": "It stopped my hair fall. My hair has become soft and silky. Excellent herbal soap.",
                "location": "Solapur, Maharashtra",
                "role": "Regular Customer"
        },
        {
                "name": "Omkar",
                "date": "12.02.2026",
                "comment": "I've been using the herbal soap and body wash for the last three months and I'm really impressed. The natural fragrance is wonderful, it feels gentle on my skin, and the products feel fresh and authentic.",
                "location": "Satara, Maharashtra",
                "role": "Regular Customer"
        },
        {
                "name": "Archana Ghodnadikar",
                "date": "12.02.2026",
                "comment": "Super product with excellent quality. 100% natural with no harmful chemicals. Only natural ingredients that make hair beautifully shiny.",
                "location": "Pune, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Swati Kumbhar",
                "date": "10.02.2026",
                "comment": "Very nice and effective. After using it, many skin problems and rashes have been resolved. Highly recommended for daily use.",
                "location": "Sangli, Maharashtra",
                "role": "Loyal Customer"
        },
        {
                "name": "Qasim Khan",
                "date": "10.02.2026",
                "comment": "The body soap, hair soap, and shampoo are fantastic. They help reduce dandruff, hair fall, and skin pigmentation while keeping the skin smooth. I have been using them for two months and highly recommend these herbal products.",
                "location": "Poonch, Kashmir",
                "role": "Verified Buyer"
        },
        {
                "name": "Swati More",
                "date": "09.02.2026",
                "comment": "The herbal body soap is a great product. It makes the skin feel soft and supple. The best part is that it is chemical-free. I would definitely recommend using this soap.",
                "location": "Mumbai, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Kanchan More",
                "date": "06.02.2026",
                "comment": "I really like this product. It is very good and completely chemical-free.",
                "location": "Aurangabad, Maharashtra",
                "role": "Regular Customer"
        },
        {
                "name": "Kanchan Dolare",
                "date": "06.02.2026",
                "comment": "Good aroma, excellent skincare products, herbal ingredients, no chemicals, and amazing results for the skin.",
                "location": "Jalgaon, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Ashwini Nerkar",
                "date": "04.02.2026",
                "comment": "This herbal collection is a total game changer. The soap and body wash leave my skin soft and refreshed without harsh chemicals. The shampoo restored my hair's natural shine. These products provide a rejuvenating spa experience at home.",
                "location": "Nashik, Maharashtra",
                "role": "Loyal Customer"
        },
        {
                "name": "Ashwini Mahesh Gaikwad",
                "date": "04.02.2026",
                "comment": "Ayurvedic shampoo is a very good product. It nourishes the scalp and improves overall hair health.",
                "location": "Pune, Maharashtra",
                "role": "Regular Customer"
        },
        {
                "name": "Gajanan Kumbhar",
                "date": "04.02.2026",
                "comment": "Very good product.",
                "location": "Amravati, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Jyoti Prashant Hadambar",
                "date": "04.02.2026",
                "comment": "It is a very good product. I got fantastic results. Everyone should try it.",
                "location": "Nanded, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Santosh Gore",
                "date": "03.02.2026",
                "comment": "Very nice soap.",
                "location": "Latur, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Ranvir Bayes",
                "date": "03.02.2026",
                "comment": "I discovered this product recently and it is an excellent herbal soap. After using it for six months my skin has become smoother, shinier, and younger. It also protects the skin from allergies. I highly recommend it.",
                "location": "Dhule, Maharashtra",
                "role": "Loyal Customer"
        },
        {
                "name": "Dhanshri",
                "date": "03.02.2026",
                "comment": "Amazing body wash. It has helped reduce body acne, wrinkles, and made my skin healthy and glowing.",
                "location": "Pune, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Mayuri",
                "date": "03.02.2026",
                "comment": "One of the best natural organic soaps for skin and face. I tried it for the first time and now love using it every day. My skin has become fresh and glowing.",
                "location": "Mumbai, Maharashtra",
                "role": "Regular Customer"
        },
        {
                "name": "Rahul Mehta",
                "date": "02.02.2026",
                "comment": "Amazing herbal fragrance and it helped reduce my skin dryness. Highly recommended.",
                "location": "Thane, Maharashtra",
                "role": "Verified Buyer"
        },
        {
                "name": "Divya Menon",
                "date": "02.02.2026",
                "comment": "The herbal ingredients make my scalp feel fresh and dandruff has reduced.",
                "location": "Kochi, Kerala",
                "role": "Regular Customer"
        },
        {
                "name": "Ananya Sharma",
                "date": "02.02.2026",
                "comment": "This soap feels very natural and refreshing. My skin feels soft and glowing after every use.",
                "location": "Delhi, India",
                "role": "Regular Customer"
        },
        {
                "name": "Priya Agarwal",
                "date": "01.02.2026",
                "comment": "Suaadi Herbal Shampoo is amazing. Hair fall has stopped and my hair feels soft, nourished, and healthy.",
                "location": "Jaipur, Rajasthan",
                "role": "Verified Buyer"
        }
      ],
    },
    gallery: {
      tagline: "Events & Gallery",
      title: "Our Journey in Pictures",
      desc: "From herbal exhibitions to workshops, we love sharing the wisdom of Ayurveda with our community.",
      tags: {
        Exhibition: "Exhibition",
        Workshop: "Workshop",
        Nature: "Nature",
        Products: "Products",
        Ingredients: "Ingredients",
        Skincare: "Skincare",
      },
    },
    contact: {
      tagline: "Get in Touch",
      title: "Contact Us",
      visitUs: "Visit Us",
      callUs: "Call Us",
      emailUs: "Email Us",
      businessHours: "Business Hours",
      formTitle: "Send a Message",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email Address",
      subject: "Subject",
      message: "Message",
      send: "Send Message",
      success: "Message Sent!",
      successSub: "We'll get back to you within 24 hours.",
      addressLines: ["Suaadi Herbal Delights", "Maharashtra, India"],
      hoursLines: ["Mon – Sat: 9:00 AM – 7:00 PM", "Sunday: 10:00 AM – 4:00 PM"],
    },
    cart: {
      title: "Your Cart",
      emptyTitle: "Your cart is empty",
      emptyDesc: "Explore our pure Ayurvedic products and add some goodness to your cart.",
      startShopping: "Start Shopping",
      summaryTitle: "Order Summary",
      subtotal: "Subtotal",
      delivery: "Delivery Fee",
      free: "FREE",
      freeMessage: "Add ₹{diff} more to get FREE DELIVERY.",
      total: "Total Amount",
      infoTitle: "Delivery Information",
      name: "Full Name",
      phone: "Phone Number",
      address: "Delivery Address",
      pincode: "Pin Code",
      checkout: "Place Order via WhatsApp",
      success: "Order Placed!",
    },
    modal: {
      storyTab: "Product Story",
      reviewsTab: "Customer Reviews",
      hairSkinType: "Hair/Skin Type",
      pureRecipe: "Pure Ayurvedic Recipe",
      pureRecipeDesc: "100% natural oils, no sulfate, no parabens.",
      ingredientsTitle: "Key Ingredients & Benefits:",
      usageTitle: "How to Use:",
      addedToCart: "Added {qty} {name} to your cart!",
      writeReview: "Write a Review",
      reviewSuccess: "Thank you for your beautiful review!",
      nameLabel: "Your Name",
      ratingLabel: "Rating",
      commentLabel: "Your Experience",
      submitReview: "Submit Review",
      noReviews: "Be the first to review this product!",
      brandOrigin: "Suaadi Herbal Delights • Maharashtra",
    },
    videos: {
      tagline: "See the Purity in Action",
      title: "Watch Our Story & Products",
      oilTitle: "Suaadi Herbal Hair Oil Journey",
      oilDesc: "Discover how we prepare our traditional, organic Bhringraj & Amla infused hair oil. Formulated to reduce hair fall and strengthen hair roots naturally.",
      oilBadge: "Traditional Prep",
      rangeTitle: "Our Complete Herbal Care Range",
      rangeDesc: "Explore our premium handcrafted three-step care system: Neem & Shikakai Shampoo, Herbal Hair Soap, and Honey & Rose Body Wash.",
      rangeBadge: "Product Showcase",
    },
    search: {
      placeholder: "Search products by name, tag, or ingredients...",
      sortBy: "Sort By",
      priceLowHigh: "Price: Low to High",
      priceHighLow: "Price: High to Low",
      rating: "Customer Rating",
      noResults: "No products found matching your search.",
    },
    tracking: {
      title: "Track Your Order",
      subtitle: "Check the current delivery progress and invoice of your Ayurvedic products.",
      orderIdLabel: "Order ID",
      lookupPlaceholder: "Enter Order ID (e.g. ORD-1719245501000)",
      trackBtn: "Track Order",
      orderPlaced: "Order Placed",
      orderPlacedDesc: "We have received your order details and are confirming payment.",
      processing: "Processing",
      processingDesc: "Your handcrafted herbal products are being packaged with care.",
      dispatched: "Completed / Dispatched",
      dispatchedDesc: "Your package is on its way via our courier partner.",
      delivered: "Delivered",
      deliveredDesc: "Your package has been safely delivered to your doorstep.",
      estimatedDelivery: "Estimated Delivery: 2-3 business days",
      summaryTitle: "Order Receipt",
      itemsPurchased: "Items Purchased",
      deliveryDetails: "Delivery Details",
      needHelp: "Need Help with your Order?",
      needHelpDesc: "Click to chat directly with our customer care on WhatsApp.",
      orderNotFound: "Order Not Found",
      orderNotFoundDesc: "We couldn't find any order matching this ID. Please double check the ID and try again.",
      backToHome: "Return to Home",
      statusPending: "Pending Approval",
      statusCompleted: "Dispatched / Complete",
    },
    dosha: {
      guideTitle: "Ayurvedic Elements & Dosha Guide",
      guideSubtitle: "According to Ayurveda, every individual and hair/skin type is governed by three primary life forces (Doshas).",
      clickPrompt: "Click the elements above to explore the characteristics, dietary tips, and beneficial herbs for each profile.",
      vataTitle: "Vata (Air & Space)",
      vataSub: "Nourishing & Hydrating Care",
      vataTraits: "Vata hair is typically dry, frizzy, and prone to split ends. Vata skin feels tight, dry, and lacks natural oils, especially in cold weather.",
      vataDiet: "Incorporate warm, nourishing foods like sesame seeds, ghee, sweet fruits, and well-cooked vegetables. Stay hydrated.",
      vataHerbs: "Amla, Bhringraj, and Sesame Oil help condition dry strands, seal the cuticles, and deeply hydrate the skin.",
      pittaTitle: "Pitta (Fire & Water)",
      pittaSub: "Soothing & Calming Protection",
      pittaTraits: "Pitta hair holds excess heat, leading to premature greying or fragile roots. Pitta skin is sensitive, prone to redness, rashes, and breakouts.",
      pittaDiet: "Prefer cooling foods like coconut, cucumber, sweet melons, and leafy greens. Avoid hot spices and fried food.",
      pittaHerbs: "Aloe Vera, Neem, and Wild Turmeric naturally cool the scalp, calm skin inflammation, and provide anti-bacterial healing.",
      kaphaTitle: "Kapha (Earth & Water)",
      kaphaSub: "Purifying & Cleansing Balance",
      kaphaTraits: "Kapha hair is thick but prone to oiliness, heavy buildup, and sticky dandruff. Kapha skin is oily, with large pores and cystic acne.",
      kaphaDiet: "Choose light, warm, and stimulating foods like ginger, garlic, apples, and lentils. Limit heavy creams, sugar, and cold dairy.",
      kaphaHerbs: "Tulsi, Shikakai, and Fenugreek deeply cleanse the scalp, control excess sebum production, and eliminate dandruff.",
    },
  },
  mr: {
    nav: {
      home: "मुखपृष्ठ",
      about: "आमच्याबद्दल",
      products: "उत्पादने",
      events: "कार्यक्रम",
      reviews: "अभिप्राय",
      contact: "संपर्क",
      cart: "कार्ट",
      shopNow: "खरेदी करा",
      quiz: "केस आणि त्वचा क्विझ",
    },
    hero: {
      tagline: "शुद्ध • आयुर्वेदिक • सेंद्रिय",
      title: "निरोगी केस आणि त्वचेसाठी निसर्गाचे रहस्य",
      subtitle: "तुमच्या त्वचा आणि केसांचे नैसर्गिकरित्या पोषण करण्यासाठी काळजीपूर्वक निवडलेल्या आयुर्वेदिक घटकांपासून बनवलेली प्रीमियम हर्बल केस आणि शरीराची काळजी घेणारी उत्पादने.",
      shopNow: "उत्पादने पहा",
      contactUs: "संपर्क करा",
    },
    benefits: {
      tagline: "आमचे वचन",
      title: "सुआदि तुमच्यासाठी का उत्तम आहे",
      items: [
        "केस गळती कमी करण्यास आणि मुळे मजबूत करण्यास मदत करते*",
        "नैसर्गिक आणि आयुर्वेदिक औषधी वनस्पतींनी समृद्ध",
        "नियमित वापराने कोंडा रोखण्यास मदत होऊ शकते",
        "रोजच्या वापरासाठी अत्यंत योग्य",
        "त्वचेचे नैसर्गिकरित्या पोषण करते",
      ],
    },
    products: {
      tagline: "आमची उत्पादने",
      title: "वैशिष्ट्यपूर्ण उत्पादने",
      description: "तुमच्या केसांसाठी आणि त्वचेसाठी प्रीमियम आयुर्वेदिक फॉर्म्युलेशन, शुद्ध हर्बल घटकांसह तयार केलेले.",
      viewDetails: "तपशील",
      enquire: "चौकशी",
      addToCart: "कार्टमध्ये जोडा",
      categories: {
        all: "सर्व",
        hair: "केसांची निगा",
        skin: "त्वचेची निगा",
      },
      list: [
        {
          id: 1,
          name: "हर्बल शॅम्पू",
          tagline: "कडुनिंब आणि शिकाकाई फॉर्म्युला",
          desc: "केसांची मुळे मजबूत करते आणि केस गळती कमी करण्यास मदत करते. केसांना नैसर्गिक चमक देते आणि केसांचा पोत सुधारते.",
          badge: "मर्यादित ऑफर",
          price: "₹170",
          ingredients: ["कडुनिंब", "शिकाकाई", "रिता", "आवळा"],
          benefits: ["केस गळती कमी करते", "मुळे मजबूत करते", "टाळू स्वच्छ करते", "चमक वाढवते"],
        },
        {
          id: 2,
          name: "हर्बल हेअर सोप",
          tagline: "तुळशी आणि मेथी मिश्रण",
          desc: "टाळू हळूवारपणे स्वच्छ करते आणि कोंडा नियंत्रित करण्यास मदत करते. मजबूत, निरोगी आणि नैसर्गिकरित्या पोषित केसांसाठी फायदेशीर.",
          badge: "नैसर्गिक",
          price: "₹150",
          ingredients: ["तुळशी", "मेथी", "खोबरेल तेल", "एरंडेल तेल"],
          benefits: ["कोंडा नियंत्रित करतो", "टाळू स्वच्छ करतो", "खाज कमी करतो", "केसांचे पोषण करतो"],
        },
        {
          id: 3,
          name: "हर्बल बॉडी सोप",
          tagline: "हळद आणि कोरफड",
          desc: "त्वचा खोलवर स्वच्छ करते आणि त्वचेचा नैसर्गिक ओलावा टिकवून ठेवण्यास मदत करते. त्वचा रोज निरोगी, मऊ आणि सुरक्षित ठेवते.",
          badge: "सेंद्रिय",
          price: "₹150",
          ingredients: ["रानहळद", "कोरफड", "शिया बटर", "सुगंधी तेल"],
          benefits: ["खोलवर स्वच्छ करतो", "ओलावा टिकवतो", "त्वचा उजळवतो", "त्वचेचे रक्षण करतो"],
        },
        {
          id: 4,
          name: "हर्बल बॉडी वॉश",
          tagline: "मध आणि गुलाब फॉर्म्युला",
          desc: "हर्बल अर्कांसह त्वचेचे पोषण करत हळुवारपणे स्वच्छ करते. त्वचा ताजी, मऊ आणि नैसर्गिकरित्या चमकदार बनते.",
          badge: "धमाका डील",
          price: "₹165",
          ingredients: ["दमास्कस गुलाब", "रानमध", "बदाम तेल", "ग्लिसरीन"],
          benefits: ["त्वचेचे पोषण करतो", "हळूवार स्वच्छता", "दीर्घकाळ ओलावा", "उत्कृष्ट सुगंध"],
        },
        {
          id: 5,
          name: "हर्बल हेअर ऑइल",
          tagline: "भृंगराज आणि आवळा मिश्रण",
          desc: "एक नैसर्गिक हर्बल हेअर ऑइल जे केसांना मजबूत करते, निरोगी वाढीस चालना देते आणि नैसर्गिक चमक आणते.",
          badge: "सर्वोत्तम विक्री",
          price: "₹625",
          ingredients: ["भृंगराज", "आवळा", "तीळ तेल", "खोबरेल तेल", "जास्वंद"],
          benefits: ["केसांच्या वाढीस मदत", "केस मजबूत करते", "अकाली पांढरे होणे रोखते", "खोल पोषण"],
        },
      ],
    },
    ingredients: {
      tagline: "नैसर्गिक घटक",
      title: "निसर्गाची औषधशाळा",
      desc: "आम्ही प्राचीन आयुर्वेदिक ग्रंथांमध्ये त्यांच्या उपचारात्मक आणि पोषण गुणांसाठी प्रसिद्ध असलेल्या सर्वोत्तम सेंद्रिय वनस्पतींची निवड करतो.",
      list: [
        { name: "कोरफड (Aloe Vera)", benefit: "अँटी-एजिंग, नैसर्गिक कूलंट, नैसर्गिक मॉइश्चरायझर आणि कंडिशनर" },
        { name: "रतनजोत", benefit: "केस मजबूत करते, अँटी-फंगल आणि अँटी-बॅक्टेरियल" },
        { name: "व्हिटॅमिन ई", benefit: "नैसर्गिक मॉइश्चरायझर, उष्णतेमुळे झालेल्या नुकसानीची दुरुस्ती" },
        { name: "तुळशी", benefit: "मुरुमांवर उपचार, अतिनील (UV) किरणांपासून संरक्षण आणि डिटॉक्स" },
        { name: "अर्जुन", benefit: "नैसर्गिक स्किन टोनर, अँटी-फंगल आणि केसांची मुळे मजबूत करते" },
        { name: "भृंगराज", benefit: "केस गळती कमी करते आणि अँटी-फंगल" },
        { name: "कढीपत्ता", benefit: "टाळूवरील रक्ताभिसरण सुधारतो" },
        { name: "आवळा", benefit: "केस गळती कमी करतो आणि मुळे मजबूत करतो" },
        { name: "जास्वंद (Hibiscus)", benefit: "केसांची मुळे मजबूत करते आणि नैसर्गिक कंडिशनर" },
      ],
    },
    about: {
      tagline: "आमची कहाणी",
      title: "निसर्गाची काळजी, तुमचा रोजचा आनंद",
      desc: "सुआदि हर्बल डिलाइट्स काळजीपूर्वक निवडलेल्या नैसर्गिक वनस्पतींचा वापर करून हस्तनिर्मित आयुर्वेदिक त्वचा आणि केसांची काळजी घेणारी उत्पादने तयार करते. आमचे ध्येय आयुर्वेदाच्या ज्ञानाने आणि निसर्गाच्या चांगुलपणाने प्रेरित सुरक्षित, सौम्य आणि प्रभावी वैयक्तिक काळजी उपाय प्रदान करणे आहे.",
      readMore: "आमचा प्रवास वाचा",
    },
    whyUs: {
      tagline: "आम्हाला का निवडावे",
      title: "सुआदि मधील फरक",
      list: [
        { title: "१००% हर्बल घटक", desc: "केवळ शुद्ध हर्बल अर्क आणि कोल्ड-प्रेस वनस्पती तेलांपासून तयार केलेले." },
        { title: "गुणवत्ता तपासलेली", desc: "पूर्ण सुरक्षा, शुद्धता आणि कार्यक्षमता सुनिश्चित करण्यासाठी प्रत्येक बॅचची कठोर चाचणी केली जाते." },
        { title: "केमिकल-मुक्त फॉर्म्युलेशन", desc: "कठोर सल्फेट्स, पॅराबेन्स, सिलिकॉन्स आणि कृत्रिम रंगांपासून पूर्णपणे मुक्त." },
        { title: "पर्यावरणपूरक", desc: "पर्यावरणावर कमीत कमी परिणाम व्हावा म्हणून जबाबदारीने गोळा केलेले आणि पॅक केलेले." },
        { title: "आयुर्वेदिक औषधी वनस्पतींपासून बनविलेले", desc: "पवित्र प्राचीन आयुर्वेदिक ग्रंथांमधील अस्सल आणि काळाच्या कसोटीवर उतरलेल्या पाककृतींवर आधारित." },
        { title: "रोजच्या वापरासाठी योग्य", desc: "तुमच्या त्वचा आणि केसांचे दररोज रक्षण आणि पोषण करण्यासाठी डिझाइन केलेले सौम्य फॉर्म्युलेशन." },
      ],
    },
    testimonials: {
      tagline: "अभिप्राय",
      title: "ग्राहकांचे प्रेम",
      list: [
        {
                "name": "Aparna Bhosale",
                "date": "09.06.2026",
                "comment": "उत्कृष्ट उत्पादन, वापरायला खूप नैसर्गिक आणि सुरक्षित वाटते. याने माझी केस गळती जवळजवळ कमी केली आहे.",
                "location": "पुणे, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Kusum Jadhavar",
                "date": "07.03.2026",
                "comment": "साबण खूप मॉइश्चरायझिंग आहे आणि सर्व प्रकारच्या त्वचेसाठी योग्य आहे. त्वचा मऊ, गुळगुळीत आणि पोषित ठेवून खोलवर स्वच्छ करतो. ताजेतवाने करणारा हर्बल सुगंध प्रत्येक आंघोळीनंतर ताजेतवाने करतो. माझी त्वचा निरोगी, चमकदार आणि नैसर्गिकरित्या सुंदर दिसते.",
                "location": "मुंबई, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Aarti Kanaskar",
                "date": "05.03.2026",
                "comment": "आश्चर्यकारक उत्पादन. यामुळे केस मऊ, रेशमी आणि चमकदार होतात. कोरड्या आणि विस्कटलेल्या केसांपासून सुटका मिळण्यास मदत होते. वापरल्यानंतर नैसर्गिक घटकांचा सुगंध जाणवतो. एकंदरीत, हे उत्पादन खरेदी करण्यायोग्य आहे.",
                "location": "ठाणे, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Anuja",
                "date": "04.03.2026",
                "comment": "माझी त्वचा मऊ आणि ओलसर ठेवते, कोरडेपणा अजिबात जाणवत नाही. यामुळे त्वचेवरील पुरळ कमी होण्यास मदत झाली आहे आणि रासायनिक साबणांपेक्षा खूप सौम्य वाटते.",
                "location": "नाशिक, महाराष्ट्र",
                "role": "नियमित ग्राहक"
        },
        {
                "name": "Adwait",
                "date": "28.02.2026",
                "comment": "आरोग्याच्या दृष्टीने अत्यंत फायदेशीर. तीन महिन्यांत मला अनेक चांगले अनुभव आले. हे जलद परिणाम दाखवते आणि रोजच्या वापरासाठी उत्कृष्ट आहे.",
                "location": "पुणे, महाराष्ट्र",
                "role": "एकनिष्ठ ग्राहक"
        },
        {
                "name": "Adv. Preeti Sharma",
                "date": "28.02.2026",
                "comment": "सुपर!",
                "location": "नागपूर, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Adv. Preeti Sharma",
                "date": "28.02.2026",
                "comment": "उत्कृष्ट.",
                "location": "नागपूर, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Preeti Sharma",
                "date": "28.02.2026",
                "comment": "चांगले.",
                "location": "नागपूर, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Anita Bhosale",
                "date": "26.02.2026",
                "comment": "उत्कृष्ट परिणामांसह अप्रतिम उत्पादन.",
                "location": "कोल्हापूर, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Archana Sabale",
                "date": "19.02.2026",
                "comment": "याने माझी केस गळती थांबवली. माझे केस मऊ आणि रेशमी झाले आहेत. उत्कृष्ट हर्बल साबण.",
                "location": "सोलापूर, महाराष्ट्र",
                "role": "नियमित ग्राहक"
        },
        {
                "name": "Omkar",
                "date": "12.02.2026",
                "comment": "मी गेल्या तीन महिन्यांपासून हर्बल साबण आणि बॉडी वॉश वापरत आहे आणि मी खूप प्रभावित झालो आहे. नैसर्गिक सुगंध अप्रतिम आहे, माझ्या त्वचेवर सौम्य वाटते आणि उत्पादने ताजी आणि अस्सल वाटतात.",
                "location": "सातारा, महाराष्ट्र",
                "role": "नियमित ग्राहक"
        },
        {
                "name": "Archana Ghodnadikar",
                "date": "12.02.2026",
                "comment": "उत्कृष्ट गुणवत्तेसह सुपर उत्पादन. हानिकारक रसायनांशिवाय १००% नैसर्गिक. केवळ नैसर्गिक घटक जे केसांना सुंदर चमक देतात.",
                "location": "पुणे, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Swati Kumbhar",
                "date": "10.02.2026",
                "comment": "खूप छान आणि प्रभावी. हे वापरल्यानंतर त्वचेच्या अनेक समस्या आणि पुरळ दूर झाले आहेत. रोजच्या वापरासाठी अत्यंत शिफारसीय.",
                "location": "सांगली, महाराष्ट्र",
                "role": "एकनिष्ठ ग्राहक"
        },
        {
                "name": "Qasim Khan",
                "date": "10.02.2026",
                "comment": "बॉडी सोप, हेअर सोप आणि शॅम्पू अप्रतिम आहेत. ते टाळूचा कोंडा, केस गळती आणि त्वचेचे डाग कमी करण्यास मदत करतात आणि त्वचा मऊ ठेवतात. मी दोन महिन्यांपासून हे वापरत आहे आणि या हर्बल उत्पादनांची नक्की शिफारस करतो.",
                "location": "पुंछ, काश्मीर",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Swati More",
                "date": "09.02.2026",
                "comment": "हर्बल बॉडी सोप हे एक उत्तम उत्पादन आहे. यामुळे त्वचा मऊ आणि लवचिक वाटते. सर्वात चांगली गोष्ट म्हणजे हे केमिकल-मुक्त आहे. मी या साबणाचा वापर करण्याची नक्कीच शिफारस करेन.",
                "location": "मुंबई, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Kanchan More",
                "date": "06.02.2026",
                "comment": "मला हे उत्पादन खरोखर आवडले. हे खूप चांगले आणि पूर्णपणे केमिकल-मुक्त आहे.",
                "location": "औरंगाबाद, महाराष्ट्र",
                "role": "नियमित ग्राहक"
        },
        {
                "name": "Kanchan Dolare",
                "date": "06.02.2026",
                "comment": "छान सुगंध, उत्कृष्ट त्वचा निगा उत्पादने, हर्बल घटक, कोणतीही रसायने नाहीत आणि त्वचेसाठी आश्चर्यकारक परिणाम.",
                "location": "जळगाव, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Ashwini Nerkar",
                "date": "04.02.2026",
                "comment": "हा हर्बल संग्रह पूर्णपणे गेम चेंजर आहे. साबण आणि बॉडी वॉश कठोर रसायनांशिवाय माझी त्वचा मऊ आणि ताजी ठेवतात. शॅम्पूने मेरे केसांची नैसर्गिक चमक परत आणली. ही उत्पादने घरीच टवटवीत स्पा अनुभव देतात.",
                "location": "नाशिक, महाराष्ट्र",
                "role": "एकनिष्ठ ग्राहक"
        },
        {
                "name": "Ashwini Mahesh Gaikwad",
                "date": "04.02.2026",
                "comment": "आयुर्वेदिक शॅम्पू हे एक अतिशय चांगले उत्पादन आहे. हे टाळूचे पोषण करते आणि केसांचे एकंदर आरोग्य सुधारते.",
                "location": "पुणे, महाराष्ट्र",
                "role": "नियमित ग्राहक"
        },
        {
                "name": "Gajanan Kumbhar",
                "date": "04.02.2026",
                "comment": "खूप चांगले उत्पादन.",
                "location": "अमरावती, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Jyoti Prashant Hadambar",
                "date": "04.02.2026",
                "comment": "हे खूप चांगले उत्पादन आहे. मला अप्रतिम निकाल मिळाले. सर्वांनी नक्की प्रयत्न केला पाहिजे.",
                "location": "नांदेड, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Santosh Gore",
                "date": "03.02.2026",
                "comment": "खूप छान साबण.",
                "location": "लातूर, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Ranvir Bayes",
                "date": "03.02.2026",
                "comment": "मला नुकतेच हे उत्पादन समजले आणि हा एक उत्कृष्ट हर्बल साबण आहे. सहा महिने वापरल्यानंतर माझी त्वचा मऊ, चमकदार आणि तरुण झाली आहे. हे त्वचेचे ॲलर्जीपासून देखील रक्षण करते. मी याची शिफारस करतो.",
                "location": "धुळे, महाराष्ट्र",
                "role": "एकनिष्ठ ग्राहक"
        },
        {
                "name": "Dhanshri",
                "date": "03.02.2026",
                "comment": "अप्रतिम बॉडी वॉश. याने शरीरावरील मुरुम, सुरकुत्या कमी करण्यास मदत केली आणि त्वचा निरोगी आणि चमकदार बनवली.",
                "location": "पुणे, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Mayuri",
                "date": "03.02.2026",
                "comment": "त्वचा आणि चेहऱ्यासाठी सर्वोत्तम नैसर्गिक सेंद्रिय साबणांपैकी एक. मी पहिल्यांदाच प्रयत्न केला आणि आता रोज वापरायला आवडते. माझी त्वचा ताजी आणि चमकदार झाली आहे.",
                "location": "मुंबई, महाराष्ट्र",
                "role": "नियमित ग्राहक"
        },
        {
                "name": "Rahul Mehta",
                "date": "02.02.2026",
                "comment": "अप्रतिम हर्बल सुगंध आणि यामुळे माझ्या त्वचेचा कोरडेपणा कमी झाला. अत्यंत शिफारसीय.",
                "location": "ठाणे, महाराष्ट्र",
                "role": "प्रमाणित खरेदीदार"
        },
        {
                "name": "Divya Menon",
                "date": "02.02.2026",
                "comment": "हर्बल घटकांमुळे माझा टाळू ताजा वाटतो आणि कोंडा कमी झाला आहे.",
                "location": "कोची, केरळ",
                "role": "नियमित ग्राहक"
        },
        {
                "name": "Ananya Sharma",
                "date": "02.02.2026",
                "comment": "हा साबण खूप नैसर्गिक आणि ताजेतवाने वाटतो. प्रत्येक वापरानंतर माझी त्वचा मऊ आणि चमकदार वाटते.",
                "location": "दिल्ली, भारत",
                "role": "नियमित ग्राहक"
        },
        {
                "name": "Priya Agarwal",
                "date": "01.02.2026",
                "comment": "सुआदि हर्बल शॅम्पू अप्रतिम आहे. केस गळणे थांबले आहे आणि माझे केस मऊ, पोषित आणि निरोगी वाटतात.",
                "location": "जयपूर, राजस्थान",
                "role": "प्रमाणित खरेदीदार"
        }
      ],
    },
    gallery: {
      tagline: "कार्यक्रम आणि गॅलरी",
      title: "चित्रांमधील आमचा प्रवास",
      desc: "हर्बल प्रदर्शनांपासून ते कार्यशाळांपर्यंत, आम्हाला आमच्या समुदायासोबत आयुर्वेदाचे ज्ञान शेअर करायला आवडते.",
      tags: {
        Exhibition: "प्रदर्शन",
        Workshop: "कार्यशाळा",
        Nature: "निसर्ग",
        Products: "उत्पादने",
        Ingredients: "घटक",
        Skincare: "त्वचा निगा",
      },
    },
    contact: {
      tagline: "संपर्क साधा",
      title: "संपर्क",
      visitUs: "भेट द्या",
      callUs: "कॉल करा",
      emailUs: "ईमेल करा",
      businessHours: "कामाची वेळ",
      formTitle: "निरोप पाठवा",
      firstName: "पहिले नाव",
      lastName: "आडनाव",
      email: "ईमेल पत्ता",
      subject: "विषय",
      message: "संदेश",
      send: "संदेश पाठवा",
      success: "संदेश पाठवला!",
      successSub: "आम्ही २४ तासांच्या आत तुमच्याशी संपर्क साधू.",
      addressLines: ["सुआदि हर्बल डिलाइट्स", "महाराष्ट्र, भारत"],
      hoursLines: ["सोम - शनि: सकाळी ९:०० - संध्याकाळी ७:००", "रविवार: सकाळी १०:०० - दुपारी ४:००"],
    },
    cart: {
      title: "तुमची कार्ट",
      emptyTitle: "तुमची कार्ट रिकामी आहे",
      emptyDesc: "आमची शुद्ध आयुर्वेदिक उत्पादने एक्सप्लोर करा आणि तुमच्या कार्टमध्ये चांगुलपणा जोडा.",
      startShopping: "खरेदी सुरू करा",
      summaryTitle: "ऑर्डरचा सारांश",
      subtotal: "एकूण किंमत",
      delivery: "वितरण शुल्क (डिलिव्हरी)",
      free: "मोफत",
      freeMessage: "मोफत वितरणासाठी अजून ₹{diff} ची खरेदी करा.",
      total: "एकूण देय रक्कम",
      infoTitle: "वितरण पत्ता",
      name: "पूर्ण नाव",
      phone: "फोन नंबर",
      address: "डिलिव्हरी पत्ता",
      pincode: "पिन कोड",
      checkout: "व्हाट्सएपद्वारे ऑर्डर करा",
      success: "ऑर्डर यशस्वी!",
    },
    modal: {
      storyTab: "उत्पादन कथा",
      reviewsTab: "ग्राहक अभिप्राय",
      hairSkinType: "केस/त्वचेचा प्रकार",
      pureRecipe: "शुद्ध आयुर्वेदिक कृती",
      pureRecipeDesc: "१००% नैसर्गिक तेले, सल्फेट नाही, पॅराबेन्स नाही.",
      ingredientsTitle: "मुख्य घटक आणि फायदे:",
      usageTitle: "कसे वापरावे:",
      addedToCart: "तुमच्या कार्टमध्ये {qty} {name} यशस्वीरित्या जोडले!",
      writeReview: "अभिप्राय लिहा",
      reviewSuccess: "तुमच्या सुंदर अभिप्रायासाठी धन्यवाद!",
      nameLabel: "तुमचे नाव",
      ratingLabel: "मूल्यांकन",
      commentLabel: "तुमचा अनुभव",
      submitReview: "अभिप्राय पाठवा",
      noReviews: "या उत्पादनाचे पुनरावलोकन करणारे पहिले व्हा!",
      brandOrigin: "सुआदि हर्बल डिलाइट्स • महाराष्ट्र",
    },
    videos: {
      tagline: "कृतीमध्ये शुद्धता पहा",
      title: "आमचा प्रवास आणि उत्पादने पहा",
      oilTitle: "सुआदि हर्बल हेअर ऑइलचा प्रवास",
      oilDesc: "आमचे पारंपारिक, सेंद्रिय भृंगराज आणि आवळा मिश्रित केसांचे तेल कसे तयार केले जाते ते पहा. हे तेल नैसर्गिकरित्या केस गळती कमी करण्यासाठी आणि मुळे मजबूत करण्यासाठी बनविलेले आहे.",
      oilBadge: "पारंपारिक कृती",
      rangeTitle: "आमची संपूर्ण हर्बल काळजी श्रेणी",
      rangeDesc: "आमची प्रीमियम हस्तनिर्मित तीन-चरण काळजी प्रणाली पहा: कडुनिंब आणि शिकाकाई शॅम्पू, हर्बल हेअर सोप, आणि मध आणि गुलाब बॉडी वॉश.",
      rangeBadge: "उत्पादन प्रात्यक्षिक",
    },
    search: {
      placeholder: "नाव, टॅग किंवा घटकांद्वारे उत्पादने शोधा...",
      sortBy: "क्रमवारी लावा",
      priceLowHigh: "किंमत: कमी ते जास्त",
      priceHighLow: "किंमत: जास्त ते कमी",
      rating: "ग्राहक मूल्यांकन",
      noResults: "तुमच्या शोधाशी जुळणारे कोणतेही उत्पादन आढळले नाही.",
    },
    tracking: {
      title: "तुमची ऑर्डर ट्रॅक करा",
      subtitle: "तुमच्या आयुर्वेदिक उत्पादनांच्या वितरणाची सद्य प्रगती आणि पावती तपासा.",
      orderIdLabel: "ऑर्डर आयडी",
      lookupPlaceholder: "ऑर्डर आयडी प्रविष्ट करा (उदा. ORD-1719245501000)",
      trackBtn: "ऑर्डर ट्रॅक करा",
      orderPlaced: "ऑर्डर नोंदवली",
      orderPlacedDesc: "आम्हाला तुमच्या ऑर्डरचे तपशील मिळाले आहेत आणि आम्ही पेमेंटची पडताळणी करत आहोत.",
      processing: "प्रक्रिया सुरू",
      processingDesc: "तुमची हस्तनिर्मित हर्बल उत्पादने काळजीपूर्वक पॅक केली जात आहेत.",
      dispatched: "पूर्ण / पाठवले (Dispatched)",
      dispatchedDesc: "तुमचे पॅकेज आमच्या कुरिअर भागीदाराद्वारे मार्गावर आहे.",
      delivered: "वितरित (Delivered)",
      deliveredDesc: "तुमचे पॅकेज तुमच्या दाराशी सुरक्षितपणे पोहोचवले गेले आहे.",
      estimatedDelivery: "अंदाजे वितरण: २-३ व्यावसायिक दिवस",
      summaryTitle: "ऑर्डर पावती",
      itemsPurchased: "खरेदी केलेल्या वस्तू",
      deliveryDetails: "वितरण तपशील पत्ता",
      needHelp: "ऑर्डरबद्दल काही मदत हवी आहे?",
      needHelpDesc: "व्हाट्सएपवर आमच्या ग्राहक सेवा प्रतिनिधीशी थेट चॅट करण्यासाठी येथे क्लिक करा.",
      orderNotFound: "ऑर्डर सापडली नाही",
      orderNotFoundDesc: "या आयडीशी जुळणारी कोणतीही ऑर्डर आम्हाला आढळली नाही. कृपया आयडी पुन्हा तपासा आणि प्रयत्न करा.",
      backToHome: "मुख्यपृष्ठावर जा",
      statusPending: "मंजुरी प्रलंबित",
      statusCompleted: "पाठवले / पूर्ण",
    },
    dosha: {
      guideTitle: "आयुर्वेदिक घटक आणि दोष मार्गदर्शक",
      guideSubtitle: "आयुर्वेदानुसार, प्रत्येक व्यक्ती आणि केस/त्वचेचा प्रकार तीन प्राथमिक जीवन शक्तींद्वारे (दोष) नियंत्रित केला जातो.",
      clickPrompt: "प्रत्येक दोषाची वैशिष्ट्ये, आहाराच्या टिप्स आणि उपयुक्त औषधी वनस्पती जाणून घेण्यासाठी वरील घटकांवर क्लिक करा.",
      vataTitle: "वात (हवा आणि आकाश)",
      vataSub: "पोषक आणि हायड्रेटिंग काळजी",
      vataTraits: "वात दोष असलेले केस सामान्यतः कोरडे, विस्कटलेले आणि दुभंगलेले असतात. वात त्वचा कोरडी वाटते आणि विशेषतः हिवाळ्यात नैसर्गिक तेलाची कमतरता असते.",
      vataDiet: "उष्ण, पौष्टिक अन्न जसे की तीळ, तूप, गोड फळे आणि शिजवलेल्या भाज्या आहारा समाविष्ट करा. भरपूर पाणी प्या.",
      vataHerbs: "आवळा, भृंगराज आणि तीळ तेल कोरड्या केसांना कंडिशन करण्यासाठी, मूळ मजबूत करण्यासाठी आणि त्वचेला खोलवर हायड्रेट करण्यासाठी उपयुक्त ठरतात.",
      pittaTitle: "पित्त (अग्नी आणि पाणी)",
      pittaSub: "शांत आणि सुखदायक संरक्षण",
      pittaTraits: "पित्त दोषामुळे टाळूमध्ये जास्त उष्णता निर्माण होते, ज्यामुळे केस अकाली पांढरे किंवा मुळे नाजूक होतात. पित्त त्वचा अत्यंत संवेदनशील असते, त्यावर लालसरपणा आणि पुरळ येण्याची शक्यता असते.",
      pittaDiet: "थंड अन्नपदार्थ जसे की नारळ, काकडी, गोड टरबूज आणि पालेभाज्यांना प्राधान्य द्या. तिखट आणि तळलेले पदार्थ टाळा.",
      pittaHerbs: "कोरफड, कडुनिंब आणि रानहळद नैसर्गिकरित्या टाळू थंड ठेवतात, त्वचेची जळजळ शांत करतात आणि जंतूनाशक संरक्षण देतात.",
      kaphaTitle: "कफ (पृथ्वी आणि पाणी)",
      kaphaSub: "शुद्धीकरण आणि संतुलित काळजी",
      kaphaTraits: "कफ दोष असलेले केस दाट असतात पण ते तेलकट असतात आणि टाळूवर कोंडा होण्याची शक्यता जास्त असते. कफ त्वचा तेलकट असते, त्यावर मोठे छिद्र आणि मुरुम असतात.",
      kaphaDiet: "हलके, उष्ण आणि पचनास सुलभ अन्न जसे की आले, लसूण, सफरचंद आणि मसूर डाळ निवडा. जड क्रीम, साखर आणि थंड डेअरी उत्पादने मर्यादित करा.",
      kaphaHerbs: "तुळशी, शिकाकाई आणि मेथी टाळू खोलवर स्वच्छ करतात, जास्त तेल निर्मिती नियंत्रित करतात आणि कोंडा पूर्णपणे दूर करतात.",
    },
  },
};
