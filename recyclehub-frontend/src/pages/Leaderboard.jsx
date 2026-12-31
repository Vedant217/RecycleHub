import { Trophy, Sparkles, Clock } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const Leaderboard = () => {
  const { lang } = useLanguage();

  return (
    <main
      style={{
        minHeight: "75vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 20px",
        background: "linear-gradient(135deg, #f0fdf4 0%, #ffffff 50%, #fefce8 100%)",
      }}
    >
      <div
        style={{
          maxWidth: "560px",
          width: "100%",
          background: "#ffffff",
          border: "1px solid #dcfce7",
          borderRadius: "28px",
          padding: "48px 34px",
          textAlign: "center",
          boxShadow: "0 20px 50px rgba(22, 101, 52, 0.08)",
        }}
      >
        <div
          style={{
            width: "84px",
            height: "84px",
            borderRadius: "24px",
            background: "linear-gradient(135deg, #fef3c7, #fde68a)",
            color: "#b45309",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 22px",
            boxShadow: "0 10px 24px rgba(180, 83, 9, 0.18)",
          }}
        >
          <Trophy size={42} />
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background: "#dcfce7",
            color: "#166534",
            padding: "6px 16px",
            borderRadius: "999px",
            fontSize: "0.84rem",
            fontWeight: 700,
            marginBottom: "14px",
          }}
        >
          <Clock size={15} />
          <span>{lang === "en" ? "COMING SOON" : "लवकरच येत आहे"}</span>
        </div>

        <h1
          style={{
            margin: "0 0 12px",
            fontSize: "2.3rem",
            fontWeight: 800,
            color: "#0f172a",
          }}
        >
          {lang === "en" ? "Eco " : "इको "}
          <span style={{ color: "#166534" }}>
            {lang === "en" ? "Leaderboard" : "लीडरबोर्ड"}
          </span>
        </h1>

        <p
          style={{
            margin: "0 0 24px",
            color: "#475569",
            fontSize: "1.02rem",
            lineHeight: 1.6,
          }}
        >
          {lang === "en"
            ? "Top recyclers in your city, monthly Eco-Points rankings, and exciting green rewards are launching very soon!"
            : "तुमच्या शहरातील टॉप रिसायकलर्स, मासिक इको-पॉइंट्स रँकिंग आणि खास बक्षिसे लवकरच सुरू होत आहेत!"}
        </p>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "#166534",
            fontWeight: 700,
            fontSize: "0.92rem",
          }}
        >
          <Sparkles size={18} />
          <span>
            {lang === "en"
              ? "Keep recycling to climb the ranks!"
              : "रँकिंगमध्ये पुढे जाण्यासाठी रिसायकलिंग सुरू ठेवा!"}
          </span>
        </div>
      </div>
    </main>
  );
};

export default Leaderboard;