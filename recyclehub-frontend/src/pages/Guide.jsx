import { useState } from "react";
import { ArrowRight, CheckCircle2, X, Leaf, Recycle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/Pages.css";
import "../styles/Rates.css";
import "../styles/Home.css";

const GUIDE_ITEMS = [
  {
    id: "paper",
    img: "/images/paper.png",
    titleEn: "Paper & Cardboard",
    titleMr: "कागद आणि पुठ्ठे",
    shortEn: [
      "Old newspapers, magazines, and books",
      "Clean cardboard boxes and notebooks",
      "Keep paper dry and tied in bundles",
    ],
    shortMr: [
      "जुनी वर्तमानपत्रे, मासिके आणि पुस्तके",
      "स्वच्छ पुठ्ठ्याचे खोके आणि वह्या",
      "कागद कोरडा ठेवा आणि गठ्ठे बांधून द्या",
    ],
    rate: "₹14 / kg",
    points: "10 Eco-Points / kg",
    detailsEn:
      "Recycling 1 ton of paper saves 17 trees and thousands of litres of water. Make sure paper is free from oil stains, food waste, or heavy plastic lamination before handing it over.",
    detailsMr:
      "१ टन कागद रिसायकल केल्याने १७ झाडे आणि हजारो लिटर पाणी वाचते. कागदावर तेलाचे डाग, अन्नाचा कचरा किंवा प्लास्टिक लॅमिनेशन नसल्याची खात्री करा.",
    tipsEn: [
      "Remove plastic covers from notebooks and magazines.",
      "Flatten cardboard boxes to save pickup space.",
      "Never mix wet tissue papers or food-stained pizza boxes.",
    ],
    tipsMr: [
      "वह्या आणि मासिकांचे प्लास्टिक कव्हर काढून टाका.",
      "पुठ्ठ्याचे खोके घडी घालून ठेवा.",
      "ओले टिश्यू पेपर किंवा तेलकट पिझ्झा बॉक्स यात मिसळू नका.",
    ],
  },
  {
    id: "plastic",
    img: "/images/plastic.png",
    titleEn: "Plastic Bottles",
    titleMr: "प्लास्टिक बाटल्या",
    shortEn: [
      "Water bottles, cold drink bottles, milk pouches",
      "Rinse bottles before handing over",
      "Crush bottles to save space",
    ],
    shortMr: [
      "पाण्याच्या बाटल्या, कोल्ड ड्रिंक बाटल्या, दुधाच्या पिशव्या",
      "देण्यापूर्वी बाटल्या स्वच्छ धुवा",
      "जागा वाचवण्यासाठी बाटल्या चुरगळून ठेवा",
    ],
    rate: "₹12 / kg",
    points: "12 Eco-Points / kg",
    detailsEn:
      "PET and HDPE plastics can be recycled into fibres, furniture, and new containers. Rinsing removes odours and increases the scrap quality and value.",
    detailsMr:
      "पीईटी (PET) आणि एचडीपीई (HDPE) प्लास्टिकपासून नवीन वस्तू, फर्निचर आणि धागे बनवले जातात. बाटल्या धुवून दिल्याने दुर्गंधी येत नाही आणि चांगला दर मिळतो.",
    tipsEn: [
      "Empty all liquid and rinse with plain water.",
      "Cut milk pouches from the corner cleanly (don't cut off tiny strips).",
      "Keep caps on or collect them in a separate bag.",
    ],
    tipsMr: [
      "बाटल्यांमधील सर्व पाणी किंवा द्रव काढून स्वच्छ धुवा.",
      "दुधाच्या पिशव्यांचा छोटा कोपरा पूर्ण कापून वेगळा करू नका.",
      "झाकणे बाटलीला लावून किंवा वेगळ्या पिशवीत द्या.",
    ],
  },
  {
    id: "ewaste",
    img: "/images/ewaste.png",
    titleEn: "E-Waste",
    titleMr: "ई-कचरा (इलेक्ट्रॉनिक)",
    shortEn: [
      "Old mobile phones, chargers, earphones",
      "Broken laptops, keyboards, cables",
      "Never throw batteries in normal dustbins",
    ],
    shortMr: [
      "जुने मोबाईल फोन, चार्जर, इअरफोन्स",
      "तुटलेले लॅपटॉप, कीबोर्ड, केबल्स",
      "बॅटरी कधीही सामान्य कचराकुंडीत टाकू नका",
    ],
    rate: "₹35 / kg",
    points: "25 Eco-Points / kg",
    detailsEn:
      "Electronic waste contains hazardous metals like lead and mercury alongside valuable gold and copper. Authorized recycling safely recovers these materials without polluting soil or groundwater.",
    detailsMr:
      "ई-कचऱ्यामध्ये घातक धातूंसोबतच तांबे आणि इतर मौल्यवान धातू असतात. अधिकृत रिसायकलिंगमुळे जमीन आणि पाण्याचे प्रदूषण टळते.",
    tipsEn: [
      "Erase all personal data from old phones and laptops first.",
      "Pack loose wires and chargers together in one bag.",
      "Do not break CRT screens or open swollen batteries.",
    ],
    tipsMr: [
      "जुने फोन किंवा लॅपटॉप देण्यापूर्वी त्यातील वैयक्तिक डेटा डिलीट करा.",
      "सर्व केबल्स आणि चार्जर एका पिशवीत एकत्र ठेवा.",
      "फुगलेल्या बॅटरी किंवा स्क्रीन फोडू नका.",
    ],
  },
  {
    id: "glass",
    img: "/images/glass.png",
    titleEn: "Metal & Glass",
    titleMr: "धातू आणि काच",
    shortEn: [
      "Iron, aluminium cans, copper wires",
      "Clean glass bottles and jars",
      "Wrap broken glass safely in newspaper",
    ],
    shortMr: [
      "लोखंड, अॅल्युमिनियम कॅन, तांब्याच्या तारा",
      "स्वच्छ काचेच्या बाटल्या आणि बरण्या",
      "फुटलेली काच वर्तमानपत्रात सुरक्षित गुंडाळा",
    ],
    rate: "Metal ₹30 / kg | Glass ₹8 / kg",
    points: "8 - 20 Eco-Points / kg",
    detailsEn:
      "Both metal and glass are 100% recyclable endlessly without losing quality. Safe handling ensures pickup staff and sorting workers are protected from cuts.",
    detailsMr:
      "धातू आणि काच १००% पुन्हा-पुन्हा रिसायकल होऊ शकतात. ते सुरक्षितपणे पॅक केल्यास कचरा वेचकांना इजा होत नाही.",
    tipsEn: [
      "Wash food jars and aluminium cans before storing.",
      "Keep heavy scrap metal separated from glass items.",
      "Label bags containing broken glass clearly.",
    ],
    tipsMr: [
      "काचेच्या बरण्या आणि कॅन धुवून कोरडे करा.",
      "जड लोखंडी साहित्य आणि काच वेगवेगळे ठेवा.",
      "फुटलेली काच असलेल्या पिशवीवर स्पष्ट लेबल लावा.",
    ],
  },
  {
    id: "dos",
    img: "/images/dos.png",
    titleEn: "Do's (हे करा)",
    titleMr: "Do's (हे करा)",
    shortEn: [
      "Separate dry waste, plastic, and e-waste before pickup",
      "Empty and dry bottles and containers",
    ],
    shortMr: [
      "पिकअपपूर्वी सुका कचरा, प्लास्टिक आणि ई-कचरा वेगळा करा",
      "बाटल्या आणि डबे रिकामे व कोरडे करा",
    ],
    rate: "Best Practice",
    points: "Bonus Eco-Points",
    detailsEn:
      "Segregating waste at home is the single most effective step to help India's recycling ecosystem work faster and pay you higher rates.",
    detailsMr:
      "घरीच कचरा वेगळा करणे हे रिसायकलिंग प्रक्रियेतील सर्वात महत्त्वाचे पाऊल आहे. यामुळे तुम्हाला चांगले दर आणि बोनस पॉइंट्स मिळतात.",
    tipsEn: [
      "Maintain separate bins for dry recyclables and wet kitchen waste.",
      "Tie paper and cardboard bundles tightly.",
      "Schedule pickups once you have at least 3–5 kg for better value.",
    ],
    tipsMr: [
      "सुका आणि ओला कचऱ्यासाठी घरी वेगवेगळ्या कचराकुंड्या ठेवा.",
      "कागद आणि पुठ्ठ्याचे गठ्ठे घट्ट बांधून ठेवा.",
      "किमान ३ ते ५ किलो कचरा झाल्यावर पिकअप बुक करा.",
    ],
  },
  {
    id: "donts",
    img: "/images/donts.png",
    titleEn: "Don'ts (हे टाळा)",
    titleMr: "Don'ts (हे टाळा)",
    shortEn: [
      "Do not mix wet food waste with recyclable paper",
      "Do not mix medical or hazardous waste",
    ],
    shortMr: [
      "रिसायकल होणाऱ्या कागदात ओला अन्नाचा कचरा मिसळू नका",
      "वैद्यकीय किंवा घातक कचरा मिसळू नका",
    ],
    rate: "Safety Rule",
    points: "Keep Workers Safe",
    detailsEn:
      "Contaminated waste ruins entire batches of paper and plastic, sending them straight to landfills. Hazardous and medical waste require special disposal.",
    detailsMr:
      "ओला किंवा घातक कचरा मिसळल्याने चांगला कागद आणि प्लास्टिकही खराब होते. वैद्यकीय कचऱ्याची विल्हेवाट विशेष पद्धतीने लावावी लागते.",
    tipsEn: [
      "Never put syringes, expired medicines, or diapers in recycling bags.",
      "Avoid dumping oil, paint cans, or chemical bottles with dry scrap.",
      "Do not burn plastic or e-waste in open areas.",
    ],
    tipsMr: [
      "इंजेक्शन, मुदत संपलेली औषधे किंवा डायपर सुक्या कचऱ्यात टाकू नका.",
      "तेल, रंगाचे डबे किंवा केमिकल बाटल्या मिसळू नका.",
      "प्लास्टिक किंवा ई-कचरा उघड्यावर जाळू नका.",
    ],
  },
];

const Guide = () => {
  const { lang } = useLanguage();
  const [selected, setSelected] = useState(null);

  return (
    <main>
      {/* Top Banner */}
      <section className="page-eco-banner guide-banner">
        <div className="container banner-inner">
          <div>
            <div className="eco-pill-badge">
              <Leaf size={15} />{" "}
              {lang === "en"
                ? "Learn. Recycle. Make a Difference."
                : "शिका. रिसायकल करा. बदल घडवा."}
            </div>
            <h1 className="banner-title">
              {lang === "en" ? "Recycling " : "रिसायकलिंग "}
              <span>{lang === "en" ? "Guide" : "मार्गदर्शिका"}</span>
            </h1>
            <p className="banner-sub">
              {lang === "en"
                ? "Learn how to properly sort your household and business waste to earn maximum value."
                : "जास्तीत जास्त दर मिळवण्यासाठी घरगुती आणि व्यावसायिक कचरा योग्य प्रकारे कसा वेगळा करावा हे शिका."}
            </p>
          </div>
          <div className="banner-slogan">
            <Recycle size={42} color="#166534" />
          </div>
        </div>
      </section>

      {/* Cards Grid */}
      <div className="container" style={{ padding: "48px 20px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "22px",
          }}
        >
          {GUIDE_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelected(item)}
              style={{
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "18px",
                padding: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                cursor: "pointer",
                boxShadow: "0 6px 18px rgba(15, 23, 42, 0.04)",
                transition: "transform 0.2s, box-shadow 0.2s, border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.borderColor = "#16a34a";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "#e2e8f0";
              }}
            >
              <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <img
                  src={item.img}
                  alt={item.titleEn}
                  style={{
                    width: "84px",
                    height: "84px",
                    borderRadius: "14px",
                    objectFit: "cover",
                    flexShrink: 0,
                  }}
                />
                <div>
                  <h3 style={{ margin: "0 0 8px", color: "#0f172a" }}>
                    {lang === "en" ? item.titleEn : item.titleMr}
                  </h3>
                  <ul
                    style={{
                      margin: 0,
                      padding: 0,
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      fontSize: "0.86rem",
                      color: "#475569",
                    }}
                  >
                    {(lang === "en" ? item.shortEn : item.shortMr).map(
                      (line, idx) => (
                        <li
                          key={idx}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          <CheckCircle2 size={14} color="#16a34a" />
                          <span>{line}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "#dcfce7",
                  color: "#166534",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <ArrowRight size={18} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sub-page Detail Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#ffffff",
              borderRadius: "22px",
              maxWidth: "560px",
              width: "100%",
              padding: "28px",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.25)",
              position: "relative",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <button
              onClick={() => setSelected(null)}
              style={{
                position: "absolute",
                top: "18px",
                right: "18px",
                width: "34px",
                height: "34px",
                borderRadius: "50%",
                border: "none",
                background: "#f1f5f9",
                color: "#334155",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <X size={18} />
            </button>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                marginBottom: "18px",
              }}
            >
              <img
                src={selected.img}
                alt={selected.titleEn}
                style={{
                  width: "76px",
                  height: "76px",
                  borderRadius: "14px",
                  objectFit: "cover",
                }}
              />
              <div>
                <h2 style={{ margin: 0, color: "#0f172a" }}>
                  {lang === "en" ? selected.titleEn : selected.titleMr}
                </h2>
                <div
                  style={{
                    marginTop: "6px",
                    display: "flex",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      background: "#dcfce7",
                      color: "#166534",
                      padding: "4px 10px",
                      borderRadius: "999px",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                    }}
                  >
                    {selected.rate}
                  </span>
                  <span
                    style={{
                      background: "#fef3c7",
                      color: "#b45309",
                      padding: "4px 10px",
                      borderRadius: "999px",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                    }}
                  >
                    {selected.points}
                  </span>
                </div>
              </div>
            </div>

            <p style={{ color: "#334155", lineHeight: 1.6, marginBottom: "18px" }}>
              {lang === "en" ? selected.detailsEn : selected.detailsMr}
            </p>

            <h4 style={{ margin: "0 0 10px", color: "#166534" }}>
              {lang === "en" ? "Helpful Tips:" : "महत्त्वाच्या टिप्स:"}
            </h4>
            <ul
              style={{
                margin: "0 0 22px",
                padding: 0,
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                color: "#475569",
                fontSize: "0.94rem",
              }}
            >
              {(lang === "en" ? selected.tipsEn : selected.tipsMr).map(
                (tip, idx) => (
                  <li
                    key={idx}
                    style={{ display: "flex", alignItems: "center", gap: "8px" }}
                  >
                    <CheckCircle2 size={16} color="#16a34a" />
                    <span>{tip}</span>
                  </li>
                )
              )}
            </ul>

            <button
              onClick={() => setSelected(null)}
              className="btn-pill-dark"
              style={{ width: "100%", justifyContent: "center", cursor: "pointer" }}
            >
              {lang === "en" ? "Close Guide" : "बंद करा"}
            </button>
          </div>
        </div>
      )}
    </main>
  );
};

export default Guide;