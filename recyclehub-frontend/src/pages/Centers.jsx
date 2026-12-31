import { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Clock,
  Phone,
  Search,
  ShieldCheck,
  Leaf,
  Globe2,
  Recycle,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/Pages.css";
import "../styles/Rates.css";
import "../styles/Home.css";

const centersList = [
  { id: 1, name: "GreenEarth Recycling Hub", city: "Nashik", address: "College Road, Near Big Bazaar, Nashik - 422005", time: "9:00 AM - 7:00 PM", phone: "+91 9882011223", cats: ["Paper & Cardboard", "Plastic Bottles", "E-Waste"], img: "/images/center-nashik1.png" },
  { id: 2, name: "EcoCycle Waste Center", city: "Pune", address: "Kothrud Depot Road, Pune - 411038", time: "8:30 AM - 6:30 PM", phone: "+91 98500 44556", cats: ["Metal", "Glass", "Paper & Cardboard"], img: "/images/center-pune.png" },
  { id: 3, name: "CleanMumbai Recycle Point", city: "Mumbai", address: "Andheri East, MIDC Area, Mumbai - 400093", time: "9:00 AM - 8:00 PM", phone: "+91 98190 77889", cats: ["E-Waste", "Plastic Bottles", "Metal", "Glass"], img: "/images/center-mumbai.png" },
  { id: 4, name: "Panchavati Scrap & Eco Hub", city: "Nashik", address: "Panchavati Karanja, Nashik - 422003", time: "9:30 AM - 6:30 PM", phone: "+91 97640 22334", cats: ["Paper & Cardboard", "Plastic Bottles", "Metal"], img: "/images/center-nashik2.png" },
];

const Centers = () => {
  const { lang } = useLanguage();
  const [search, setSearch] = useState("");

  const filtered = centersList.filter(
    (c) =>
      c.city.toLowerCase().includes(search.toLowerCase()) ||
      c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <section className="page-eco-banner">
        <div className="container banner-inner">
          <div>
            <div className="eco-pill-badge">
              <MapPin size={15} /> {lang === "en" ? "Find Recycling Centers Near You" : "तुमच्या जवळचे रिसायकलिंग सेंटर शोधा"}
            </div>
            <h1 className="banner-title">
              {lang === "en" ? "Recycling " : "रिसायकलिंग "}<span>{lang === "en" ? "Centers" : "सेंटर्स"}</span>
            </h1>
            <p className="banner-sub">
              {lang === "en" ? "Find verified drop-off recycling centers near your city." : "तुमच्या शहरातील जवळची प्रमाणित रिसायकलिंग सेंटर्स शोधा."}
            </p>
            <div className="search-pill-bar">
              <Search size={18} color="#64748b" />
              <input
                type="text"
                placeholder="Search by city (e.g. Nashik, Pune, Mumbai)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button className="btn-pill-dark" style={{ padding: "9px 20px" }}>Search</button>
            </div>
          </div>
          <div className="banner-slogan">Together for a Greener India</div>
        </div>
      </section>

      <div className="container">
        <div className="centers-three-grid">
          {filtered.map((c) => (
            <div className="center-photo-card" key={c.id}>
              <div className="center-img-placeholder" style={{ height: "135px" }}>
                <img src={c.img} alt={c.name} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "12px" }} />
              </div>
              <h3>{c.name}</h3>
              <div className="center-meta-row"><MapPin size={15} color="#166534" /><span>{c.address}</span></div>
              <div className="center-meta-row"><Clock size={15} color="#166534" /><span>{c.time}</span></div>
              <div className="center-meta-row"><Phone size={15} color="#166534" /><span>{c.phone}</span></div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {c.cats.map((cat) => (
                  <span key={cat} style={{ background: "#dcfce7", color: "#166534", fontSize: "0.78rem", fontWeight: 700, padding: "4px 10px", borderRadius: "999px" }}>
                    {cat}
                  </span>
                ))}
              </div>
              <Link to="/register" className="btn-pill-dark" style={{ justifyContent: "center", marginTop: "6px" }}>
                <MapPin size={15} /> Book Drop-off <ArrowRight size={15} />
              </Link>
            </div>
          ))}
        </div>

        <div className="why-choose-box">
          <h2>Why Choose Our <span style={{ color: "#166534" }}>Recycling Centers?</span></h2>
          <div className="why-choose-grid">
            <div className="why-item"><ShieldCheck size={30} /><span>Verified Centers</span></div>
            <div className="why-item"><Leaf size={30} /><span>Eco-Friendly Process</span></div>
            <div className="why-item"><Globe2 size={30} /><span>Across India</span></div>
            <div className="why-item"><Recycle size={30} /><span>Support a Greener Planet</span></div>
          </div>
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

export default Centers;