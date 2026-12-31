import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Leaf, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/Pages.css";
import "../styles/Rates.css";
import "../styles/Home.css";

const CENTERS = [
  {
    id: "center-1",
    name: "GreenEarth Recycling Hub",
    area: "College Road, Nashik",
    phone: "+91 98220 11223",
    hours: "9:00 AM - 7:00 PM",
    types: ["Paper", "Plastic", "E-Waste", "Metal"],
    image: "/images/center1.png",
  },
  {
    id: "center-2",
    name: "EcoCycle Waste Solutions",
    area: "Indira Nagar, Nashik",
    phone: "+91 97654 33445",
    hours: "8:30 AM - 6:30 PM",
    types: ["Paper", "Plastic", "Glass"],
    image: "/images/center2.png",
  },
  {
    id: "center-3",
    name: "CleanCity Scrap & E-Waste",
    area: "Panchavati, Nashik",
    phone: "+91 99210 55667",
    hours: "9:00 AM - 8:00 PM",
    types: ["E-Waste", "Metal", "Paper", "Glass"],
    image: "/images/center3.png",
  },
];

const Centers = () => {
  const { lang } = useLanguage();

  return (
    <main>
      {/* Top Banner */}
      <section className="page-eco-banner centers-banner">
        <div className="container banner-inner">
          <div>
            <div className="eco-pill-badge">
              <Leaf size={15} />{" "}
              {lang === "en"
                ? "Verified Recycling Partners"
                : "प्रमाणित रिसायकलिंग सेंटर्स"}
            </div>
            <h1 className="banner-title">
              {lang === "en" ? "Recycling " : "रिसायकलिंग "}
              <span>{lang === "en" ? "Centers" : "सेंटर्स"}</span>
            </h1>
            <p className="banner-sub">
              {lang === "en"
                ? "Choose a nearby recycling center and sell your dry waste with doorstep pickup."
                : "जवळचे रिसायकलिंग सेंटर निवडा आणि घरपोच पिकअपसह तुमचा सुका कचरा विका."}
            </p>
          </div>
          <div className="banner-slogan">Clean India, Green India!</div>
        </div>
      </section>

      {/* Centers Grid */}
      <div className="container" style={{ padding: "48px 20px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
            gap: "24px",
          }}
        >
          {CENTERS.map((center) => (
            <div
              key={center.id}
              style={{
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 8px 24px rgba(15, 23, 42, 0.05)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Center Image */}
              <div style={{ height: "190px", background: "#dcfce7", overflow: "hidden" }}>
                <img
                  src={center.image}
                  alt={center.name}
                  onError={(e) => {
                    e.currentTarget.src = "/images/rates-banner.png";
                  }}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              {/* Center Info */}
              <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
                <h3 style={{ margin: 0, color: "#0f172a", fontSize: "1.2rem" }}>
                  {center.name}
                </h3>

                <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#475569", fontSize: "0.9rem" }}>
                  <MapPin size={16} color="#166534" />
                  <span>{center.area}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#475569", fontSize: "0.9rem" }}>
                  <Phone size={16} color="#166534" />
                  <span>{center.phone}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#475569", fontSize: "0.9rem" }}>
                  <Clock size={16} color="#166534" />
                  <span>{center.hours}</span>
                </div>

                {/* Accepted Waste Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "4px" }}>
                  {center.types.map((t) => (
                    <span
                      key={t}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        background: "#f0fdf4",
                        color: "#166534",
                        border: "1px solid #bbf7d0",
                        padding: "4px 10px",
                        borderRadius: "999px",
                        fontSize: "0.78rem",
                        fontWeight: 600,
                      }}
                    >
                      <CheckCircle2 size={12} /> {t}
                    </span>
                  ))}
                </div>

                {/* Direct Connection to Sell Scrap */}
                <Link
                  to={`/sell?center=${encodeURIComponent(center.name)}`}
                  className="btn-pill-dark"
                  style={{
                    marginTop: "auto",
                    justifyContent: "center",
                    textDecoration: "none",
                    padding: "11px 16px",
                    fontSize: "0.92rem",
                  }}
                >
                  <span>
                    {lang === "en" ? "Sell Scrap Here" : "येथे कचरा विका"}
                  </span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Centers;