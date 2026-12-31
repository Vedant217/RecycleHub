import { useState } from "react";
import {
  BarChart3,
  Users,
  Truck,
  Building2,
  UserCheck,
  Tags,
  ClipboardList,
  Coins,
  CreditCard,
  MessageSquare,
} from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import { useLanguage } from "../context/LanguageContext";

const AdminDashboard = () => {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState("analytics");

  const [approvals, setApprovals] = useState([
    {
      id: "USR-401",
      name: "EcoCycle Center Pune",
      role: "Recycling Center",
      city: "Pune",
      status: "Pending",
    },
    {
      id: "USR-402",
      name: "Vikas Shinde",
      role: "Collector",
      city: "Nashik",
      status: "Pending",
    },
  ]);

  const menuItems = [
    {
      id: "analytics",
      label: lang === "en" ? "Dashboard Analytics" : "अॅनालिटिक्स",
      icon: <BarChart3 size={18} />,
    },
    {
      id: "users",
      label: lang === "en" ? "Manage Users" : "ग्राहक व्यवस्थापन",
      icon: <Users size={18} />,
    },
    {
      id: "collectors",
      label: lang === "en" ? "Manage Collectors" : "कलेक्टर व्यवस्थापन",
      icon: <Truck size={18} />,
    },
    {
      id: "centers",
      label: lang === "en" ? "Manage Centers" : "सेंटर व्यवस्थापन",
      icon: <Building2 size={18} />,
    },
    {
      id: "approvals",
      label: lang === "en" ? "Approvals" : "मंजुरी (Approvals)",
      icon: <UserCheck size={18} />,
    },
    {
      id: "categories",
      label: lang === "en" ? "Waste Categories" : "कचऱ्याचे प्रकार",
      icon: <Tags size={18} />,
    },
    {
      id: "requests",
      label: lang === "en" ? "Pickup Requests" : "सर्व रिक्वेस्ट्स",
      icon: <ClipboardList size={18} />,
    },
    {
      id: "rewards",
      label: lang === "en" ? "Reward Rates" : "रिवॉर्ड दर",
      icon: <Coins size={18} />,
    },
    {
      id: "payments",
      label: lang === "en" ? "Manage Payments" : "पेमेंट्स",
      icon: <CreditCard size={18} />,
    },
    {
      id: "feedback",
      label: lang === "en" ? "Reports & Feedback" : "रिपोर्ट्स व फीडबॅक",
      icon: <MessageSquare size={18} />,
    },
  ];

  const handleApproval = (id, status) => {
    setApprovals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  return (
    <DashboardLayout
      roleTitle={lang === "en" ? "Admin Portal" : "अॅडमिन पोर्टल"}
      menuItems={menuItems}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      <div className="dashboard-header">
        <div>
          <h1>{lang === "en" ? "Admin Dashboard" : "अॅडमिन डॅशबोर्ड"}</h1>
          <p>
            {lang === "en"
              ? "Manage users, approvals, waste categories, reward rates, and analytics."
              : "सर्व युझर्स, मंजुरी, कचरा प्रकार, रिवॉर्ड दर आणि अॅनालिटिक्स व्यवस्थापित करा."}
          </p>
        </div>
      </div>

      {/* Analytics KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">
            {lang === "en" ? "Total Users" : "एकूण युझर्स"}
          </div>
          <div className="kpi-value">1,240</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">
            {lang === "en" ? "Pending Approvals" : "प्रलंबित मंजुरी"}
          </div>
          <div className="kpi-value amber">
            {approvals.filter((a) => a.status === "Pending").length}
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">
            {lang === "en" ? "Total Recycled" : "एकूण रिसायकल"}
          </div>
          <div className="kpi-value green">12,450 kg</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">
            {lang === "en" ? "Total Payouts" : "एकूण पेमेंट्स"}
          </div>
          <div className="kpi-value green">₹1,80,400</div>
        </div>
      </div>

      {/* Approvals Table */}
      {(activeTab === "analytics" || activeTab === "approvals") && (
        <div className="dash-card">
          <h2>
            {lang === "en"
              ? "Approve / Reject Registrations"
              : "नोंदणी मंजूर / नाकारा"}
          </h2>
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>{lang === "en" ? "Name" : "नाव"}</th>
                  <th>{lang === "en" ? "Role" : "रोल"}</th>
                  <th>{lang === "en" ? "City" : "शहर"}</th>
                  <th>{lang === "en" ? "Status" : "स्थिती"}</th>
                  <th>{lang === "en" ? "Action" : "कृती"}</th>
                </tr>
              </thead>
              <tbody>
                {approvals.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.id}</strong></td>
                    <td>{item.name}</td>
                    <td>{item.role}</td>
                    <td>{item.city}</td>
                    <td>
                      <span
                        className={`status-badge status-${item.status.toLowerCase()}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td>
                      {item.status === "Pending" ? (
                        <div className="dash-actions">
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleApproval(item.id, "Approved")}
                          >
                            {lang === "en" ? "Approve" : "मंजूर"}
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleApproval(item.id, "Rejected")}
                          >
                            {lang === "en" ? "Reject" : "नाकारा"}
                          </button>
                        </div>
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

      {/* Other Tabs Placeholder Card */}
      {activeTab !== "analytics" && activeTab !== "approvals" && (
        <div className="dash-card">
          <h2 style={{ textTransform: "capitalize" }}>{activeTab} Management</h2>
          <p>
            {lang === "en"
              ? `Ready to connect with Backend APIs (/api/admin/${activeTab}).`
              : `Backend API (/api/admin/${activeTab}) जोडण्यासाठी हा सेक्शन तयार आहे.`}
          </p>
        </div>
      )}
    </DashboardLayout>
  );
};

export default AdminDashboard;