import { useState } from "react";
import { Link } from "react-router-dom";
import { Leaf, Calculator, ArrowRight, Star } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/Rates.css";
import "../styles/Home.css";

const scrapList = [
  { id: "paper", en: "Paper & Cardboard (Newspaper)", mr: "पेपर व पुठ्ठे (वर्तमानपत्र)", price: 14, pts: 10, img: "/images/paper.png" },
  { id: "plastic", en: "Plastic Bottles", mr: "प्लास्टिक बाटल्या", price: 12, pts: 12, img: "/images/plastic.png" },
  { id: "ewaste", en: "E-Waste (Electronics)", mr: "ई-वेस्ट (इलेक्ट्रॉनिक्स)", price: 35, pts: 25, img: "/images/ewaste.png" },
  { id: "metal", en: "Metal (Iron, Aluminium)", mr: "मेटल (लोखंड, अॅल्युमिनियम)", price: 30, pts: 20, img: "/images/metal.png" },
  { id: "glass", en: "Glass Bottles", mr: "काचेच्या बाटल्या", price: 8, pts: 8, img: "/images/glass.png" },
];

const Rates = () => {
  const { lang } = useLanguage();
  const [selectedId, setSelectedId] = useState("paper");
  const [weight, setWeight] = useState("");

  const current = scrapList.find((item) => item.id === selectedId);
  const w = Number(weight) || 0;

  return (
    <main>
      <section className="page-eco-banner">
        <div className="container banner-inner">
          <div>
            <div className="eco-pill-badge">
              <Leaf size={15} /> {lang === "en" ? "Know Your Waste Value" : "कचऱ्याचे मूल्य जाणा"}
            </div>
            <h1 className="banner-title">
              {lang === "en" ? "Live " : "आजचे "}<span>{lang === "en" ? "Scrap Rates" : "कचरा दर"}</span>
            </h1>
            <p className="banner-sub">
              {lang === "en"
                ? "Estimate how much cash and Eco-Points you can earn before booking a pickup."
                : "पिकअप बुक करण्यापूर्वी तुम्हाला किती पैसे आणि Eco-Points मिळतील ते तपासा."}
            </p>
          </div>
          <div className="banner-slogan"> </div>
        </div>
      </section>

      <div className="container">
        <div className="calc-overlap-card">
          <div className="calc-row">
            <div className="calc-icon-big"><Calculator size={34} /></div>

            <div className="calc-field">
              <label>{lang === "en" ? "Waste Category" : "कचऱ्याचा प्रकार"}</label>
              <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                {scrapList.map((item) => (
                  <option key={item.id} value={item.id}>{lang === "en" ? item.en : item.mr}</option>
                ))}
              </select>
            </div>

            <div className="calc-field">
              <label>{lang === "en" ? "Estimated Weight (kg)" : "अंदाजित वजन (किलो)"}</label>
              <div className="weight-input-wrap">
                <input
                  type="number"
                  min="0"
                  placeholder={lang === "en" ? "Enter weight in kg" : "वजन टाका"}
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
                <span className="weight-unit">kg</span>
              </div>
            </div>

            <div className="calc-output-pair">
              <div className="output-pill cash">
                <span>{lang === "en" ? "Estimated Cash" : "अंदाजित रक्कम"}</span>
                <strong>₹{w * current.price}</strong>
              </div>
              <div className="output-pill pts">
                <span>{lang === "en" ? "Eco-Points" : "इको-पॉइंट्स"}</span>
                <strong>{w * current.pts} pts</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="eco-table-card">
          <table className="eco-table">
            <thead>
              <tr>
                <th>{lang === "en" ? "Waste Category" : "कचऱ्याचा प्रकार"}</th>
                <th>{lang === "en" ? "Price per kg" : "प्रति किलो दर"}</th>
                <th>{lang === "en" ? "Eco-Points per kg" : "प्रति किलो पॉइंट्स"}</th>
              </tr>
            </thead>
            <tbody>
              {scrapList.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="cat-cell">
                      <div className="cat-mini-icon" style={{ overflow: "hidden" }}>
                        <img src={item.img} alt={item.en} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                      <span>{lang === "en" ? item.en : item.mr}</span>
                    </div>
                  </td>
                  <td className="price-green">₹{item.price} / kg</td>
                  <td>
                    <span className="cat-pts-pill">
                      <Star size={12} fill="#b45309" /> {item.pts} pts / kg
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <section className="eco-bottom-cta">
        <div className="container eco-cta-inner">
          <div className="eco-cta-left">
            <Leaf size={42} color="#86efac" />
            <div>
              <h3>Let&apos;s make India cleaner and <span style={{ color: "#86efac" }}>greener</span> together!</h3>
              <p>चला, मिळून भारत स्वच्छ आणि हरित बनवूया!</p>
            </div>
          </div>
          <Link to="/register" className="btn-cta-white">
            Join RecycleHub <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Rates;