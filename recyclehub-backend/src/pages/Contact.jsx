import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Leaf } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/Pages.css";
import "../styles/Rates.css";
import "../styles/Home.css";

const Contact = () => {
  const { lang } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg({ type: "", text: "" });

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatusMsg({
          type: "error",
          text: data.message || "Failed to send message.",
        });
        return;
      }

      setStatusMsg({
        type: "success",
        text:
          lang === "en"
            ? "Message sent successfully! We will contact you soon."
            : "तुमचा संदेश यशस्वीरित्या पाठवला गेला आहे! आम्ही लवकरच संपर्क करू.",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: "Cannot connect to server. Make sure backend is running.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <section className="page-eco-banner contact-banner">
        <div className="container banner-inner">
          <div>
            <div className="eco-pill-badge">
              <Leaf size={15} />{" "}
              {lang === "en" ? "We're Here to Help" : "आम्ही मदतीसाठी येथे आहोत"}
            </div>
            <h1 className="banner-title">
              {lang === "en" ? "Contact " : "संपर्क "}
              <span>{lang === "en" ? "Us" : "साधा"}</span>
            </h1>
            <p className="banner-sub">
              {lang === "en"
                ? "Have questions about pickups, scrap rates, or partnering as a recycling center? Reach out to us."
                : "पिकअप, कचऱ्याचे दर किंवा रिसायकलिंग सेंटर म्हणून जोडण्याबद्दल काही प्रश्न आहेत का? आम्हाला संपर्क करा."}
            </p>
          </div>
          <div className="banner-slogan">Clean India, Green India!</div>
        </div>
      </section>

      <div className="container" style={{ padding: "48px 20px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "32px",
            alignItems: "start",
          }}
        >
          {/* Contact Info Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "16px",
                padding: "22px",
                display: "flex",
                gap: "16px",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "#dcfce7",
                  color: "#166534",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Phone size={22} />
              </div>
              <div>
                <h4 style={{ margin: 0, color: "#0f172a" }}>Phone</h4>
                <p style={{ margin: "4px 0 0", color: "#475569" }}>
                  +91 98765 43210
                </p>
              </div>
            </div>

            <div
              style={{
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "16px",
                padding: "22px",
                display: "flex",
                gap: "16px",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "#dcfce7",
                  color: "#166534",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Mail size={22} />
              </div>
              <div>
                <h4 style={{ margin: 0, color: "#0f172a" }}>Email</h4>
                <p style={{ margin: "4px 0 0", color: "#475569" }}>
                  support@recyclehub.in
                </p>
              </div>
            </div>

            <div
              style={{
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "16px",
                padding: "22px",
                display: "flex",
                gap: "16px",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "#dcfce7",
                  color: "#166534",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <MapPin size={22} />
              </div>
              <div>
                <h4 style={{ margin: 0, color: "#0f172a" }}>Office</h4>
                <p style={{ margin: "4px 0 0", color: "#475569" }}>
                  College Road, Nashik, Maharashtra - 422005
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "20px",
              padding: "30px",
              boxShadow: "0 10px 28px rgba(15, 23, 42, 0.05)",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <h2 style={{ margin: "0 0 6px", color: "#0f172a" }}>
              {lang === "en" ? "Send us a Message" : "आम्हाला संदेश पाठवा"}
            </h2>

            {statusMsg.text && (
              <div
                style={{
                  padding: "10px 14px",
                  borderRadius: "10px",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background:
                    statusMsg.type === "success" ? "#dcfce7" : "#fee2e2",
                  color: statusMsg.type === "success" ? "#166534" : "#b91c1c",
                }}
              >
                {statusMsg.type === "success" && <CheckCircle2 size={18} />}
                <span>{statusMsg.text}</span>
              </div>
            )}

            <input
              type="text"
              placeholder={lang === "en" ? "Your Name" : "तुमचे नाव"}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              style={{
                padding: "12px 14px",
                border: "1.5px solid #cbd5e1",
                borderRadius: "10px",
                fontSize: "0.95rem",
              }}
            />
            <input
              type="email"
              placeholder={lang === "en" ? "Your Email" : "तुमचा ईमेल"}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              style={{
                padding: "12px 14px",
                border: "1.5px solid #cbd5e1",
                borderRadius: "10px",
                fontSize: "0.95rem",
              }}
            />
            <input
              type="text"
              placeholder={lang === "en" ? "Subject" : "विषय"}
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              style={{
                padding: "12px 14px",
                border: "1.5px solid #cbd5e1",
                borderRadius: "10px",
                fontSize: "0.95rem",
              }}
            />
            <textarea
              rows="4"
              placeholder={lang === "en" ? "Your Message..." : "तुमचा संदेश..."}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
              style={{
                padding: "12px 14px",
                border: "1.5px solid #cbd5e1",
                borderRadius: "10px",
                fontSize: "0.95rem",
                resize: "vertical",
              }}
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-pill-dark"
              style={{ justifyContent: "center", cursor: "pointer" }}
            >
              <Send size={17} /> {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default Contact;