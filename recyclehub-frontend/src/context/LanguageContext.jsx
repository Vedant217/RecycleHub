import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

export const translations = {
  en: {
    brand: "RecycleHub",
    nav: {
      home: "Home",
      rates: "Scrap Rates",
      centers: "Centers",
      guide: "Guide",
      login: "Login",
      register: "Register",
    },
    hero: {
      badge: "India's Smart Waste Management Platform",
      title: "Turn Your Waste into Cash & Eco-Rewards",
      subtitle:
        "Book doorstep pickups or drop off recyclable waste like Paper, Plastic, E-Waste, Metal, and Glass at verified centers across India.",
      ctaPrimary: "Book Pickup",
      ctaSecondary: "Check Live Rates",
    },
    stats: {
      recycled: "Total Recycled (kg)",
      collectors: "Active Collectors",
      centers: "Recycling Centers",
      rewards: "Rewards Paid (₹)",
    },
    howTitle: "How RecycleHub Works",
    howSteps: [
      {
        title: "1. Schedule Pickup",
        desc: "Select waste category, upload a photo, and choose doorstep pickup or center drop-off.",
      },
      {
        title: "2. Weighing & Verification",
        desc: "Our verified Waste Collector weighs your scrap digitally and sends it to a Recycling Center.",
      },
      {
        title: "3. Earn Cash & Points",
        desc: "Get instant money via UPI/Wallet plus Eco-Points you can redeem for rewards.",
      },
    ],
    catTitle: "Waste Categories & Today's Rates",
    perKg: "/ kg",
    footer: "© 2026 RecycleHub India. Making recycling smart and rewarding.",
  },
  mr: {
    brand: "RecycleHub",
    nav: {
      home: "मुख्य पृष्ठ",
      rates: "आजचे दर",
      centers: "सेंटर्स",
      guide: "मार्गदर्शन",
      login: "लॉगिन",
      register: "नोंदणी",
    },
    hero: {
      badge: "भारतातील स्मार्ट कचरा व्यवस्थापन प्लॅटफॉर्म",
      title: "तुमच्या कचऱ्याचे रूपांतर पैसे आणि रिवॉर्ड्समध्ये करा",
      subtitle:
        "पेपर, प्लास्टिक, ई-वेस्ट, मेटल आणि काच रिसायकल करण्यासाठी घरातून पिकअप बुक करा किंवा जवळच्या सेंटरवर कचरा द्या.",
      ctaPrimary: "पिकअप बुक करा",
      ctaSecondary: "आजचे दर पहा",
    },
    stats: {
      recycled: "एकूण रिसायकल (किलो)",
      collectors: "सक्रिय कलेक्टर्स",
      centers: "रिसायकलिंग सेंटर्स",
      rewards: "वाटलेले रिवॉर्ड्स (₹)",
    },
    howTitle: "RecycleHub कसे काम करते?",
    howSteps: [
      {
        title: "१. पिकअप बुक करा",
        desc: "कचऱ्याचा प्रकार निवडा, फोटो अपलोड करा आणि घरपोच पिकअप किंवा सेंटर ड्रॉप-ऑफ निवडा.",
      },
      {
        title: "२. वजन आणि पडताळणी",
        desc: "आमचे वेस्ट कलेक्टर कचऱ्याचे अचूक वजन करून तो रिसायकलिंग सेंटरला जमा करतील.",
      },
      {
        title: "३. पैसे आणि पॉइंट्स मिळवा",
        desc: "UPI/वॉलेटद्वारे रोख पैसे आणि विविध रिवॉर्ड्ससाठी Eco-Points त्वरित मिळवा.",
      },
    ],
    catTitle: "कचऱ्याचे प्रकार आणि आजचे दर",
    perKg: "/ किलो",
    footer: "© 2026 RecycleHub India. स्मार्ट आणि फायदेशीर रिसायकलिंग.",
  },
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("en");

  const toggleLanguage = () => {
    setLang((prev) => (prev === "en" ? "mr" : "en"));
  };

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);