import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutGrid,
  ClipboardList,
  CheckSquare,
  Calendar,
  RefreshCw,
  History,
  Wallet,
  User,
  LogOut,
} from "lucide-react";

const INITIAL_REQUESTS = [
  {
    id: "REQ-201",
    customer: "Rohan Deshmukh",
    area: "College Road, Nashik",
    category: "Paper & Cardboard",
    weight: "12 kg",
    status: "available",
  },
];

const CollectorDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [acceptedCount, setAcceptedCount] = useState(1);
  const [completedCount, setCompletedCount] = useState(1);
  const [earnings, setEarnings] = useState(35);

  const handleAccept = (id) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
    setAcceptedCount((c) => c + 1);
    setEarnings((e) => e + 45);
    alert(`Request ${id} accepted successfully!`);
  };

  const handleReject = (id) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
    alert(`Request ${id} rejected.`);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const menuItems = [
    { key: "overview", label: "Dashboard Overview", icon: <LayoutGrid size={17} /> },
    { key: "available", label: "Available Requests", icon: <ClipboardList size={17} /> },
    { key: "accepted", label: "Accepted Requests", icon: <CheckSquare size={17} /> },
    { key: "schedule", label: "Today's Schedule", icon: <Calendar size={17} /> },
    { key: "status", label: "Update Status", icon: <RefreshCw size={17} /> },
    { key: "history", label: "Collection History", icon: <History size={17} /> },
    { key: "earnings", label: "Earnings", icon: <Wallet size={17} /> },
    { key: "profile", label: "Profile", icon: <User size={17} /> },
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "calc(100vh - 70px)",
        background: "#f8fafc",
      }}
    >
      {/* Left Sidebar */}
      <aside
        style={{
          width: "240px",
          background: "#ffffff",
          borderRight: "1px solid #e2e8f0",
          padding: "24px 14px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <div>
          <div
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              color: "#64748b",
              letterSpacing: "0.06em",
              padding: "0 12px",
              marginBottom: "16px",
            }}
          >
            COLLECTOR PORTAL
          </div>

          <nav style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {menuItems.map((item) => {
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "10px 12px",
                    borderRadius: "10px",
                    border: "none",
                    background: isActive ? "#dcfce7" : "transparent",
                    color: isActive ? "#166534" : "#334155",
                    fontWeight: isActive ? 700 : 500,
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "0.15s",
                  }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 12px",
            borderRadius: "10px",
            border: "none",
            background: "transparent",
            color: "#dc2626",
            fontWeight: 600,
            fontSize: "0.9rem",
            cursor: "pointer",
          }}
        >
          <LogOut size={17} />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "28px 34px", overflowX: "auto" }}>
        <h1 style={{ margin: 0, fontSize: "1.65rem", color: "#0f172a" }}>
          Collector Dashboard
        </h1>
        <p style={{ margin: "6px 0 24px", color: "#64748b", fontSize: "0.92rem" }}>
          Accept nearby pickups, update collection status, and track earnings.
        </p>

        {/* Stat Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
            gap: "16px",
            marginBottom: "26px",
          }}
        >
          <div style={statCardStyle}>
            <span style={statLabelStyle}>Available Jobs</span>
            <strong style={{ ...statValueStyle, color: "#ea580c" }}>
              {requests.length}
            </strong>
          </div>
          <div style={statCardStyle}>
            <span style={statLabelStyle}>Accepted / Active</span>
            <strong style={{ ...statValueStyle, color: "#0f172a" }}>
              {acceptedCount}
            </strong>
          </div>
          <div style={statCardStyle}>
            <span style={statLabelStyle}>Completed Pickups</span>
            <strong style={{ ...statValueStyle, color: "#15803d" }}>
              {completedCount}
            </strong>
          </div>
          <div style={statCardStyle}>
            <span style={statLabelStyle}>Total Earnings</span>
            <strong style={{ ...statValueStyle, color: "#047857" }}>
              ₹{earnings}
            </strong>
          </div>
        </div>

        {/* Available Pickup Requests Table */}
        <section
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "14px",
            padding: "22px 24px",
            boxShadow: "0 4px 16px rgba(15, 23, 42, 0.03)",
          }}
        >
          <h2 style={{ margin: "0 0 18px", fontSize: "1.1rem", color: "#0f172a" }}>
            Available Pickup Requests
          </h2>

          {requests.length === 0 ? (
            <p style={{ color: "#64748b", margin: 0 }}>
              No new pickup requests available right now.
            </p>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                  fontSize: "0.9rem",
                }}
              >
                <thead>
                  <tr
                    style={{
                      background: "#f8fafc",
                      color: "#475569",
                      borderBottom: "1px solid #e2e8f0",
                    }}
                  >
                    <th style={thStyle}>ID</th>
                    <th style={thStyle}>Customer</th>
                    <th style={thStyle}>Area</th>
                    <th style={thStyle}>Category</th>
                    <th style={thStyle}>Est. Weight</th>
                    <th style={thStyle}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((req) => (
                    <tr
                      key={req.id}
                      style={{ borderBottom: "1px solid #f1f5f9" }}
                    >
                      <td style={{ ...tdStyle, fontWeight: 700, color: "#0f172a" }}>
                        {req.id}
                      </td>
                      <td style={tdStyle}>{req.customer}</td>
                      <td style={tdStyle}>{req.area}</td>
                      <td style={tdStyle}>{req.category}</td>
                      <td style={tdStyle}>{req.weight}</td>
                      <td style={tdStyle}>
                        <div style={{ display: "flex", gap: "8px" }}>
                          <button
                            type="button"
                            onClick={() => handleAccept(req.id)}
                            style={{
                              background: "#16a34a",
                              color: "#ffffff",
                              border: "none",
                              padding: "6px 14px",
                              borderRadius: "6px",
                              fontWeight: 600,
                              fontSize: "0.84rem",
                              cursor: "pointer",
                            }}
                          >
                            Accept
                          </button>
                          <button
                            type="button"
                            onClick={() => handleReject(req.id)}
                            style={{
                              background: "#ef4444",
                              color: "#ffffff",
                              border: "none",
                              padding: "6px 14px",
                              borderRadius: "6px",
                              fontWeight: 600,
                              fontSize: "0.84rem",
                              cursor: "pointer",
                            }}
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

const statCardStyle = {
  background: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "14px",
  padding: "18px 20px",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  boxShadow: "0 2px 10px rgba(15, 23, 42, 0.03)",
};

const statLabelStyle = {
  fontSize: "0.84rem",
  color: "#64748b",
  fontWeight: 500,
};

const statValueStyle = {
  fontSize: "1.6rem",
  fontWeight: 800,
};

const thStyle = {
  padding: "12px 14px",
  fontWeight: 600,
};

const tdStyle = {
  padding: "14px",
  color: "#334155",
};

export default CollectorDashboard;