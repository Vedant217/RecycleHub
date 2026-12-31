import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Leaf, CalendarPlus, CheckCircle2, Building2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/Pages.css";
import "../styles/Rates.css";
import "../styles/Home.css";

const SCRAP_RATES = {
  paper: { label: "Paper & Cardboard", price: 14, pts: 10 },
  plastic: { label: "Plastic Bottles", price: 12, pts: 12 },
  ewaste: { label: "E-Waste", price: 35, pts: 25 },
  metal: { label: "Metal", price: 30, pts: 20 },
  glass: { label: "Glass Bottles", price: 8, pts: 8 },
};

const CENTER_OPTIONS = [
  "GreenEarth Recycling Hub",
  "EcoCycle Waste Solutions",
  "CleanCity Scrap & E-Waste",
];

const SellScrap = () => {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedCenter = searchParams.get("center") || CENTER_OPTIONS[0];

  const [form, setForm] = useState({
    wasteCategory: "paper",
    estimatedWeight: 5,
    centerName: preselectedCenter,
    pickupDate: "",
    address: "",
    city: "Nashik",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const selectedRate = SCRAP_RATES[form.wasteCategory];
  const estCash = Math.round((Number(form.estimatedWeight) || 0) * selectedRate.price);
  const estPts = Math.round((Number(form.estimatedWeight) || 0) * selectedRate.pts);

  const handleSubmit = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    // Save locally so Collector/Center Dashboard shows it immediately even in demo mode
    const existing = JSON.parse(localStorage.getItem("recyclehub_requests") || "[]");
    const newReq = {
      id: `REQ-${Math.floor(300 + Math.random() * 699)}`,
      customer: JSON.parse(localStorage.getItem("user") || "{}")?.name || "Guest Seller",
      area: `${form.address}, ${form.city}`,
      category: selectedRate.label,
      weight: `${form.estimatedWeight} kg`,
      centerName: form.centerName,
      pickupDate: form.pickupDate,
      estCash,
      estPts,
      status: "available",
    };
    localStorage.setItem("recyclehub_requests", JSON.stringify([newReq, ...existing]));

    setSubmitted(true);
    if (token) {
      // If logged in, user can also check their Customer Dashboard
      console.log("Pickup request linked with center:", form.centerName);
    }
  };

  return (
    <main>
      <section className="page-eco-banner rates-banner">
        <div className="container banner-inner">
          <div>
            <div className="eco-pill-badge">
              <Leaf size={15} />{" "}
              {lang === "en" ? "Doorstep Pickup" : "घरपोच पिकअप सेवा"}
            </div>
            <h1 className="banner-title">
              {lang === "en" ? "Sell Your " : "तुमचा कचरा "}
              <span>{lang === "en" ? "Scrap" : "विका"}</span>
            </h1>
            <p className="banner-sub">
              {lang === "en"
                ? "Select your scrap type, choose a nearby recycling center, and schedule a pickup in seconds."
                : "कचऱ्याचा प्रकार निवडा, जवळचे रिसायकलिंग सेंटर निवडा आणि काही सेकंदात पिकअप बुक करा."}
            </p>
          </div>
          <div className="banner-slogan">Earn Cash & Eco-Points!</div>
        </div>
      </section>

      <div className="container" style={{ maxWidth: "760px", padding: "44px 20px" }}>
        {submitted ? (
          <div
            style={{
              background: "#f0fdf4",
              border: "2px solid #86efac",
              borderRadius: "20px",
              padding: "36px",
              textAlign: "center",
            }}
          >
            <CheckCircle2 size={54} color="#16a34a" style={{ marginBottom: "12px" }} />
            <h2 style={{ margin: "0 0 8px", color: "#14532d" }}>
              {lang === "en" ? "Pickup Request Sent!" : "पिकअप विनंती पाठवली गेली!"}
            </h2>
            <p style={{ color: "#166534", marginBottom: "22px" }}>
              Sent to <strong>{form.centerName}</strong> for{" "}
              <strong>
                {form.estimatedWeight} kg ({selectedRate.label})
              </strong>
              . Estimated value: <strong>₹{estCash}</strong> &{" "}
              <strong>{estPts} pts</strong>.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <button
                type="button"
                className="btn-pill-dark"
                onClick={() => navigate("/profile")}
                style={{ cursor: "pointer" }}
              >
                View on Collector Dashboard
              </button>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                style={{
                  background: "#ffffff",
                  border: "1.5px solid #16a34a",
                  color: "#166534",
                  padding: "11px 22px",
                  borderRadius: "999px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Sell More Scrap
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "20px",
              padding: "32px",
              boxShadow: "0 12px 32px rgba(15, 23, 42, 0.06)",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <h2 style={{ margin: 0, display: "flex", alignItems: "center", gap: "8px", color: "#0f172a" }}>
              <CalendarPlus size={22} color="#166534" />
              {lang === "en" ? "Book Scrap Pickup" : "कचरा पिकअप बुक करा"}
            </h2>

            {/* Connected Recycling Center Selector */}
            <div>
              <label style={labelStyle}>
                <Building2 size={14} style={{ verticalAlign: "middle", marginRight: "5px" }} />
                Select Recycling Center
              </label>
              <select
                value={form.centerName}
                onChange={(e) => setForm({ ...form, centerName: e.target.value })}
                style={inputStyle}
              >
                {CENTER_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px" }}>
              <div>
                <label style={labelStyle}>Scrap Category</label>
                <select
                  value={form.wasteCategory}
                  onChange={(e) => setForm({ ...form, wasteCategory: e.target.value })}
                  style={inputStyle}
                >
                  {Object.entries(SCRAP_RATES).map(([key, val]) => (
                    <option key={key} value={key}>
                      {val.label} (₹{val.price}/kg)
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Estimated Weight (kg)</label>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={form.estimatedWeight}
                  onChange={(e) => setForm({ ...form, estimatedWeight: e.target.value })}
                  required
                  style={inputStyle}
                />
              </div>
            </div>

            {/* Live Estimate Box */}
            <div
              style={{
                background: "#f0fdf4",
                border: "1px solid #bbf7d0",
                borderRadius: "14px",
                padding: "14px 18px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              <span style={{ color: "#166534", fontWeight: 600 }}>Estimated Value:</span>
              <div style={{ display: "flex", gap: "16px", fontWeight: 800, fontSize: "1.1rem" }}>
                <span style={{ color: "#166534" }}>₹{estCash}</span>
                <span style={{ color: "#b45309" }}>{estPts} Eco-Points</span>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px" }}>
              <div>
                <label style={labelStyle}>Pickup Date</label>
                <input
                  type="date"
                  value={form.pickupDate}
                  onChange={(e) => setForm({ ...form, pickupDate: e.target.value })}
                  required
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>City</label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  required
                  style={inputStyle}
                />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Full Pickup Address</label>
              <input
                type="text"
                placeholder="e.g., College Road, Near Big Bazaar"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
                style={inputStyle}
              />
            </div>

            <button
              type="submit"
              className="btn-pill-dark"
              style={{ justifyContent: "center", cursor: "pointer", marginTop: "6px" }}
            >
              <Leaf size={18} /> Confirm Pickup Request
            </button>
          </form>
        )}
      </div>
    </main>
  );
};

const labelStyle = {
  display: "block",
  fontSize: "0.86rem",
  fontWeight: 700,
  color: "#334155",
  marginBottom: "6px",
};

const inputStyle = {
  width: "100%",
  padding: "11px 14px",
  border: "1.5px solid #cbd5e1",
  borderRadius: "10px",
  fontSize: "0.95rem",
  boxSizing: "border-box",
};

export default SellScrap;