import { useState } from "react";
import {
  LayoutDashboard,
  Building2,
  Tags,
  Inbox,
  ShieldCheck,
  Boxes,
  FileBarChart,
} from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import { useLanguage } from "../context/LanguageContext";

const CenterDashboard = () => {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState("overview");

  const [acceptedTypes, setAcceptedTypes] = useState([
    "Paper & Cardboard",
    "Plastic Bottles",
    "E-Waste",
  ]);

  const [incoming, setIncoming] = useState([
    {
      id: "IN-301",
      collector: "Rahul Jadhav",
      category: "Paper & Cardboard",
      weight: 25,
      status: "Pending",
    },
    {
      id: "IN-302",
      collector: "Sagar Pawar",
      category: "E-Waste",
      weight: 10,
      status: "Verified",
    },
  ]);

  const allCategories = [
    "Paper & Cardboard",
    "Plastic Bottles",
    "E-Waste",
    "Metal",
    "Glass",
  ];

  const menuItems = [
    {
      id: "overview",
      label: lang === "en" ? "Center Dashboard" : "सेंटर डॅशबोर्ड",
      icon: <LayoutDashboard size={18} />,
    },
    {
      id: "profile",
      label: lang === "en" ? "Center Profile" : "सेंटर प्रोफाईल",
      icon: <Building2 size={18} />,
    },
    {
      id: "types",
      label: lang === "en" ? "Accepted Waste Types" : "स्वीकारलेले प्रकार",
      icon: <Tags size={18} />,
    },
    {
      id: "incoming",
      label: lang === "en" ? "Incoming Requests" : "येणाऱ्या रिक्वेस्ट्स",
      icon: <Inbox size={18} />,
    },
    {
      id: "verify",
      label: lang === "en" ? "Waste Verification" : "पडताळणी",
      icon: <ShieldCheck size={18} />,
    },
    {
      id: "inventory",
      label: lang === "en" ? "Waste Inventory" : "साठा (Inventory)",
      icon: <Boxes size={18} />,
    },
    {
      id: "reports",
      label: lang === "en" ? "Recycling Reports" : "रिसायकलिंग रिपोर्ट्स",
      icon: <FileBarChart size={18} />,
    },
  ];

  const toggleCategory = (cat) => {
    setAcceptedTypes((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const verifyWaste = (id) => {
    setIncoming((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "Verified" } : item))
    );
  };

  const totalInventory = incoming
    .filter((i) => i.status === "Verified")
    .reduce((sum, i) => sum + i.weight, 0);

  return (
    <DashboardLayout
      roleTitle={lang === "en" ? "Recycling Center" : "रिसायकलिंग सेंटर"}
      menuItems={menuItems}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      <div className="dashboard-header">
        <div>
          <h1>
            {lang === "en"
              ? "Recycling Center Dashboard"
              : "रिसायकलिंग सेंटर डॅशबोर्ड"}
          </h1>
          <p>
            {lang === "en"
              ? "Verify received waste, manage accepted categories, and track inventory."
              : "प्राप्त कचऱ्याची पडताळणी करा आणि साठा व्यवस्थापित करा."}
          </p>
        </div>
      </div>

      {/* Overview */}
      {activeTab === "overview" && (
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">
              {lang === "en" ? "Incoming Lots" : "येणारे लॉट्स"}
            </div>
            <div className="kpi-value">{incoming.length}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">
              {lang === "en" ? "Pending Verification" : "पडताळणी प्रलंबित"}
            </div>
            <div className="kpi-value amber">
              {incoming.filter((i) => i.status === "Pending").length}
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">
              {lang === "en" ? "Verified Inventory" : "एकूण साठा"}
            </div>
            <div className="kpi-value green">{totalInventory} kg</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">
              {lang === "en" ? "Accepted Types" : "स्वीकारलेले प्रकार"}
            </div>
            <div className="kpi-value">{acceptedTypes.length}</div>
          </div>
        </div>
      )}

      {/* Accepted Waste Types */}
      {activeTab === "types" && (
        <div className="dash-card">
          <h2>
            {lang === "en"
              ? "Accepted Waste Categories"
              : "स्वीकारत असलेले कचऱ्याचे प्रकार"}
          </h2>
          <div className="dash-actions">
            {allCategories.map((cat) => (
              <button
                key={cat}
                className={`btn btn-sm ${
                  acceptedTypes.includes(cat) ? "btn-primary" : "btn-outline"
                }`}
                onClick={() => toggleCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Incoming & Verify */}
      {(activeTab === "overview" ||
        activeTab === "incoming" ||
        activeTab === "verify") && (
        <div className="dash-card">
          <h2>
            {lang === "en"
              ? "Incoming Waste & Verification"
              : "येणारा कचरा आणि पडताळणी"}
          </h2>
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>{lang === "en" ? "Collector" : "कलेक्टर"}</th>
                  <th>{lang === "en" ? "Category" : "प्रकार"}</th>
                  <th>{lang === "en" ? "Weight" : "वजन"}</th>
                  <th>{lang === "en" ? "Status" : "स्थिती"}</th>
                  <th>{lang === "en" ? "Action" : "कृती"}</th>
                </tr>
              </thead>
              <tbody>
                {incoming.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.id}</strong></td>
                    <td>{item.collector}</td>
                    <td>{item.category}</td>
                    <td>{item.weight} kg</td>
                    <td>
                      <span
                        className={`status-badge status-${item.status.toLowerCase()}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td>
                      {item.status === "Pending" ? (
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => verifyWaste(item.id)}
                        >
                          {lang === "en" ? "Verify & Add" : "पडताळणी करा"}
                        </button>
                      ) : (
                        "—"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Inventory & Reports */}
      {(activeTab === "inventory" || activeTab === "reports") && (
        <div className="dash-card">
          <h2>
            {activeTab === "inventory"
              ? lang === "en"
                ? "Waste Inventory Summary"
                : "कचरा साठा सारांश"
              : lang === "en"
              ? "Recycling Reports"
              : "रिसायकलिंग रिपोर्ट्स"}
          </h2>
          <p>
            {lang === "en"
              ? `Total verified waste currently in stock: ${totalInventory} kg`
              : `सध्या स्टॉकमध्ये असलेला एकूण पडताळलेला कचरा: ${totalInventory} किलो`}
          </p>
        </div>
      )}

      {/* Profile */}
      {activeTab === "profile" && (
        <div className="dash-card">
          <h2>{lang === "en" ? "Center Profile" : "सेंटर प्रोफाईल"}</h2>
          <p><strong>{lang === "en" ? "Center Name:" : "सेंटरचे नाव:"}</strong> GreenEarth Recycling Hub</p>
          <p><strong>{lang === "en" ? "City:" : "शहर:"}</strong> Nashik, Maharashtra</p>
          <p><strong>{lang === "en" ? "Status:" : "स्थिती:"}</strong> <span className="status-badge status-approved">Approved</span></p>
        </div>
      )}
    </DashboardLayout>
  );
};

export default CenterDashboard;