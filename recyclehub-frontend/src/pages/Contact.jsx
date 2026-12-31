import { useState } from "react";
import { Mail, Phone, MapPin, Send, Leaf } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/Rates.css";
import "../styles/Pages.css";
import "../styles/Home.css";

const Contact = () => {
  const { lang } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      lang === "en"
        ? "Thank you! Your message has been sent."
        : "धन्यवाद! तुमचा संदेश पाठवला गेला आहे."
    );
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <main>
      <section className="page-eco-banner">
        <div className="container banner-inner">
          <div>
            <div className="eco-pill-badge">
              <Leaf size={15} /> {lang === "en" ? "We're Here to Help" : "आम्ही मदतीसाठी तयार आहोत"}
            </div>
            <h1 className="banner-title">
              {lang === "en" ? "Contact " : "संपर्क "}
              <span>{lang === "en" ? "Us" : "साधा"}</span>
            </h1>
            <p className="banner-sub">
              {lang === "en"
                ? "Have questions about pickups, scrap rates, or recycling centers? Reach out to our team."
                : "पिकअप, कचरा दर किंवा रिसायकलिंग सेंटरबद्दल काही प्रश्न असल्यास आमच्याशी संपर्क साधा."}
            </p>
          </div>
          <div className="banner-slogan">Together for a Greener India</div>
        </div>
      </section>

      <div className="container" style={{ margin: "40px auto 60px" }}>
        <div className="guide-two-grid" style={{ margin: 0 }}>
          {/* Contact Info */}
          <div className="center-photo-card" style={{ padding: "28px", gap: "18px" }}>
            <h2>{lang === "en" ? "Get in Touch" : "संपर्क माहिती"}</h2>
            <div className="center-meta-row" style={{ fontSize: "1rem" }}>
              <Mail size={20} color="#166534" />
              <span>support@recyclehub.in</span>
            </div>
            <div className="center-meta-row" style={{ fontSize: "1rem" }}>
              <Phone size={20} color="#166534" />
              <span>+91 98230 11223</span>
            </div>
            <div className="center-meta-row" style={{ fontSize: "1rem" }}>
              <MapPin size={20} color="#166534" />
              <span>College Road, Nashik, Maharashtra - 422005</span>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="center-photo-card"
            style={{ padding: "28px", gap: "14px" }}
          >
            <h2>{lang === "en" ? "Send a Message" : "संदेश पाठवा"}</h2>
            <div className="calc-field">
              <label>{lang === "en" ? "Your Name" : "तुमचे नाव"}</label>
              <input
                type="text"
                placeholder={lang === "en" ? "Enter your name" : "तुमचे नाव टाका"}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                style={{
                  width: "100%",
                  padding: "11px 14px",
                  border: "1.5px solid #cbd5e1",
                  borderRadius: "10px",
                  fontSize: "0.95rem",
                  outline: "none",
                }}
              />
            </div>

            <div className="calc-field">
              <label>{lang === "en" ? "Email Address" : "ईमेल पत्ता"}</label>
              <input
                type="email"
                placeholder={lang === "en" ? "Enter your email" : "ईमेल टाका"}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                style={{
                  width: "100%",
                  padding: "11px 14px",
                  border: "1.5px solid #cbd5e1",
                  borderRadius: "10px",
                  fontSize: "0.95rem",
                  outline: "none",
                }}
              />
            </div>

            <div className="calc-field">
              <label>{lang === "en" ? "Message" : "संदेश"}</label>
              <textarea
                rows="4"
                placeholder={lang === "en" ? "Write your message..." : "तुमचा संदेश लिहा..."}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                style={{
                  width: "100%",
                  padding: "11px 14px",
                  border: "1.5px solid #cbd5e1",
                  borderRadius: "10px",
                  fontSize: "0.95rem",
                  fontFamily: "inherit",
                  outline: "none",
                  resize: "vertical",
                }}
              />
            </div>

            <button type="submit" className="btn-pill-dark" style={{ justifyContent: "center" }}>
              <Send size={16} /> {lang === "en" ? "Send Message" : "संदेश पाठवा"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default Contact;