import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/Dashboard.css";

const DashboardLayout = ({ roleTitle, menuItems, activeTab, setActiveTab, children }) => {
  const { lang } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="dashboard-wrapper">
      <aside className="sidebar">
        <div className="sidebar-role">{roleTitle}</div>
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-btn ${activeTab === item.id ? "active" : ""}`}
            onClick={() => setActiveTab(item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}

        <button
          className="sidebar-btn sidebar-logout"
          onClick={() => navigate("/login")}
        >
          <LogOut size={18} />
          <span>{lang === "en" ? "Logout" : "लॉगआउट"}</span>
        </button>
      </aside>

      <main className="dashboard-main">{children}</main>
    </div>
  );
};

export default DashboardLayout;