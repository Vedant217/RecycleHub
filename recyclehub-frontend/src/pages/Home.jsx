import { Link } from "react-router-dom";
import { Leaf, ArrowRight, Users, Recycle, Trophy, Star } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/Home.css";

const Home = () => {
  const { lang } = useLanguage();

  const stats = [
    {
      icon: <Leaf size={24} />,
      num: "12,450+",
      txt: lang === "en" ? "Total Recycled (kg)" : "एकूण रिसायकल (किलो)",
    },
    {
      icon: <Users size={24} />,
      num: "340+",
      txt: lang === "en" ? "Active Customers" : "सक्रिय ग्राहक",
    },
    {
      icon: <Recycle size={24} />,
      num: "85+",
      txt: lang === "en" ? "Recycling Centers" : "रिसायकलिंग सेंटर्स",
    },
    {
      icon: <Trophy size={24} />,
      num: "₹1.8L+",
      txt: lang === "en" ? "Rewards Paid" : "वाटलेले रिवॉर्ड्स",
    },
  ];

  const categories = [
    {
      name: lang === "en" ? "Paper & Cardboard" : "पेपर व पुठ्ठे",
      price: "₹14",
      pts: "10 pts/kg",
      img: "/images/paper.png",
    },
    {
      name: lang === "en" ? "Plastic Bottles" : "प्लास्टिक बाटल्या",
      price: "₹12",
      pts: "12 pts/kg",
      img: "/images/plastic.png",
    },
    {
      name: lang === "en" ? "E-Waste" : "ई-वेस्ट",
      price: "₹35",
      pts: "25 pts/kg",
      img: "/images/ewaste.png",
    },
    {
      name: lang === "en" ? "Metal" : "मेटल (धातू)",
      price: "₹30",
      pts: "20 pts/kg",
      img: "/images/metal.png",
    },
    {
      name: lang === "en" ? "Glass" : "काच",
      price: "₹8",
      pts: "8 pts/kg",
      img: "/images/glass.png",
    },
  ];

  return (
    <main>
      {/* Hero Section with Full Background Image */}
      <section className="eco-hero">
        <div className="container eco-hero-grid">
          <div>
            <div className="eco-pill-badge">
              <Leaf size={16} />
              <span>
                {lang === "en"
                  ? "India's Smart Waste Management Platform"
                  : "भारतातील स्मार्ट कचरा व्यवस्थापन प्लॅटफॉर्म"}
              </span>
            </div>
            <h1 className="eco-hero-title">
              {lang === "en" ? "Recycle Today," : "आज रिसायकल करा,"}
              <span>
                {lang === "en" ? "Save Tomorrow." : "उद्याचे भविष्य वाचवा."}
              </span>
            </h1>
            <p className="eco-hero-sub">
              {lang === "en"
                ? "Turn your waste into value. Book pickups, earn rewards and help create a cleaner, greener India."
                : "तुमच्या कचऱ्याचे रूपांतर पैशात करा. पिकअप बुक करा, रिवॉर्ड्स मिळवा आणि स्वच्छ, हरित भारत घडवा."}
            </p>
            <div className="eco-hero-btns">
              <Link to="/register" className="btn-pill-dark">
                {lang === "en" ? "Book Pickup" : "पिकअप बुक करा"}{" "}
                <ArrowRight size={18} />
              </Link>
              <Link to="/rates" className="btn-pill-outline">
                {lang === "en" ? "Check Live Rates" : "आजचे दर पहा"}
              </Link>
            </div>
          </div>

          <div className="hero-earth-card">
            <div className="earth-tagline">
              {lang === "en"
                ? " "
                : " "}
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Stats Bar */}
      <section className="overlap-stats">
        <div className="container">
          <div className="stats-bar">
            {stats.map((s, i) => (
              <div className="stat-item" key={i}>
                <div className="stat-icon-box">{s.icon}</div>
                <div>
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-txt">{s.txt}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How RecycleHub Works */}
      <section className="eco-section" id="how-it-works">
        <div className="container">
          <div className="section-heading-lines">
            <h2>
              {lang === "en"
                ? "How RecycleHub Works"
                : "RecycleHub कसे काम करते?"}
            </h2>
          </div>

          <div className="how-grid">
            <div className="how-card">
              <div className="how-card-visual">
                <img src="/images/step-pickup.png" alt="Schedule Pickup" />
              </div>
              <div className="how-step-head">
                <span className="step-num-circle">1</span>
                <h3>{lang === "en" ? "Schedule Pickup" : "पिकअप बुक करा"}</h3>
              </div>
              <p>
                {lang === "en"
                  ? "Choose waste type, upload a photo, and select pickup date & address."
                  : "कचऱ्याचा प्रकार निवडा, फोटो अपलोड करा आणि तारीख व पत्ता द्या."}
              </p>
              <Link
                to="/register"
                className="btn-pill-dark"
                style={{
                  width: "fit-content",
                  padding: "8px 18px",
                  fontSize: "0.86rem",
                }}
              >
                {lang === "en" ? "Get Started" : "सुरू करा"}{" "}
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="how-arrow">
              <ArrowRight size={18} />
            </div>

            <div className="how-card">
              <div className="how-card-visual">
                <img
                  src="/images/step-weighing.png"
                  alt="Weighing & Verification"
                />
              </div>
              <div className="how-step-head">
                <span className="step-num-circle">2</span>
                <h3>
                  {lang === "en"
                    ? "Weighing & Verification"
                    : "वजन आणि पडताळणी"}
                </h3>
              </div>
              <p>
                {lang === "en"
                  ? "Our team collects and verifies your recyclable waste digitally."
                  : "आमची टीम कचरा गोळा करून त्याचे अचूक वजन आणि पडताळणी करते."}
              </p>
            </div>

            <div className="how-arrow">
              <ArrowRight size={18} />
            </div>

            <div className="how-card">
              <div className="how-card-visual">
                <img src="/images/step-wallet.png" alt="Earn Cash & Points" />
              </div>
              <div className="how-step-head">
                <span className="step-num-circle">3</span>
                <h3>
                  {lang === "en"
                    ? "Earn Cash & Points"
                    : "पैसे व पॉइंट्स मिळवा"}
                </h3>
              </div>
              <p>
                {lang === "en"
                  ? "Get instant money via UPI/wallet plus reward points for every recycled item."
                  : "UPI/वॉलेटद्वारे रोख पैसे आणि प्रत्येक रिसायकलवर Eco-Points मिळवा."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Waste Categories */}
      <section className="eco-section" style={{ paddingTop: "10px" }}>
        <div className="container">
          <div className="section-heading-lines">
            <h2>
              {lang === "en"
                ? "Waste Categories & Today's Rates"
                : "कचऱ्याचे प्रकार आणि आजचे दर"}
            </h2>
          </div>

          <div className="cat-five-grid">
            {categories.map((c, i) => (
              <div className="cat-eco-card" key={i}>
                <div className="cat-visual">
                  <img src={c.img} alt={c.name} />
                </div>
                <div className="cat-title">{c.name}</div>
                <div className="cat-price">{c.price}/kg</div>
                <div className="cat-pts-pill">
                  <Star size={13} fill="#b45309" /> {c.pts}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="eco-bottom-cta">
        <div className="container eco-cta-inner">
          <div className="eco-cta-left">
            <Leaf size={42} color="#86efac" />
            <div>
              <h3>
                {lang === "en" ? (
                  <>
                    Let&apos;s make India cleaner and{" "}
                    <span style={{ color: "#86efac" }}>greener</span> together!
                  </>
                ) : (
                  <>
                    चला, मिळून भारत स्वच्छ आणि{" "}
                    <span style={{ color: "#86efac" }}>हरित</span> बनवूया!
                  </>
                )}
              </h3>
              <p>
                {lang === "en"
                  ? "चला, मिळून भारत स्वच्छ आणि हरित बनवूया!"
                  : "Let's make India cleaner and greener together!"}
              </p>
            </div>
          </div>
          <Link to="/register" className="btn-cta-white">
            {lang === "en" ? "Join RecycleHub" : "RecycleHub मध्ये सामील व्हा"}{" "}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;