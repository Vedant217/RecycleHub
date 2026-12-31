import { Link } from "react-router-dom";
import { Recycle, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer
      style={{
        background: "#0f172a",
        color: "#e2e8f0",
        padding: "40px 20px 20px",
        marginTop: "auto",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "28px",
          paddingBottom: "28px",
          borderBottom: "1px solid #1e293b",
        }}
      >
        {/* Brand */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "1.3rem",
              fontWeight: 800,
              color: "#ffffff",
              marginBottom: "10px",
            }}
          >
            <Recycle size={24} color="#22c55e" />
            <span>RecycleHub</span>
          </div>
          <p style={{ margin: 0, fontSize: "0.9rem", color: "#94a3b8", lineHeight: 1.6 }}>
            Smart waste management & recycling platform. Sell your dry waste, earn
            cash & eco-points, and help build a cleaner India.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ margin: "0 0 12px", color: "#ffffff", fontSize: "1rem" }}>
            Quick Links
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.9rem" }}>
            <li><Link to="/" style={linkStyle}>Home</Link></li>
            <li><Link to="/rates" style={linkStyle}>Scrap Rates</Link></li>
            <li><Link to="/centers" style={linkStyle}>Centers</Link></li>
            <li><Link to="/guide" style={linkStyle}>Recycling Guide</Link></li>
            <li><Link to="/contact" style={linkStyle}>Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 style={{ margin: "0 0 12px", color: "#ffffff", fontSize: "1rem" }}>
            Contact Us
          </h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem", color: "#94a3b8" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Phone size={16} color="#22c55e" />
              <span>+91 98765 43210</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Mail size={16} color="#22c55e" />
              <span>support@recyclehub.in</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <MapPin size={16} color="#22c55e" />
              <span>Nashik, Maharashtra, India</span>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          paddingTop: "18px",
          fontSize: "0.85rem",
          color: "#64748b",
        }}
      >
        © 2026 RecycleHub. All rights reserved.
      </div>
    </footer>
  );
};

const linkStyle = {
  color: "#94a3b8",
  textDecoration: "none",
};

export default Footer;