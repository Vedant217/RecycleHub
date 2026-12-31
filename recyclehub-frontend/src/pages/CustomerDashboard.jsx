import { useState } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  CheckSquare,
  Calendar,
  Truck,
  History,
  Wallet,
  User,
} from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import { useLanguage } from "../context/LanguageContext";

const CollectorDashboard = () => {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState("overview");

  const [jobs, setJobs] = useState([
    {
      id: "REQ-201",
      customer: "Rohan Deshmukh",
      area: "College Road, Nashik",
      category: "Paper & Cardboard",
      weight: 12,
      date: "2026-12-26",
      slot: "10:00 AM - 12:00 PM",
      status: "Pending",
      earning: 60,
    },
    {
      id: "REQ-202",
      customer: "Sneha Kulkarni",
      area: "Gangapur Road, Nashik",
      category: "E-Waste",
      weight: 4,
      date: "2026-12-26",
      slot: "02:00 PM - 04:00 PM",
      status: "Accepted",
      earning: 45,
    },
    {
      id: "REQ-203",
      customer: "Amit Patil",
      area: "Panchavati, Nashik",
      category: "Plastic Bottles",
      weight: 7,
      date: "2026-12-25",
      slot: "04:00 PM - 06:00 PM",
      status: "Completed",
      earning: 35,
    },
  ]);

  const menuItems = [
    {
      id: "overview",
      label: lang === "en" ? "Dashboard Overview" : "डॅशबोर्ड सारांश",
      icon: <LayoutDashboard size={18} />,
    },
    {
      id: "available",
      label: lang === "en" ? "Available Requests" : "उपलब्ध रिक्वेस्ट्स",
      icon: <ClipboardList size={18} />,
    },
    {
      id: "accepted",
      label: lang === "en" ? "Accepted Requests" : "स्वीकारलेल्या रिक्वेस्ट्स",
      icon: <CheckSquare size={18} />,
    },
    {
      id: "schedule",
      label: lang === "en" ? "Today's Schedule" : "आजचे वेळापत्रक",
      icon: <Calendar size={18} />,
    },
    {
      id: "update",
      label: lang === "en" ? "Update Status" : "स्टेटस अपडेट करा",
      icon: <Truck size={18} />,
    },
    {
      id: "history",
      label: lang === "en" ? "Collection History" : "संकलन इतिहास",
      icon: <History size={18} />,
    },
    {
      id: "earnings",
      label: lang === "en" ? "Earnings" : "कमाई",
      icon: <Wallet size={18} />,
    },
    {
      id: "profile",
      label: lang === "en" ? "Profile" : "प्रोफाईल",
      icon: <User size={18} />,
    },
  ];

  const updateJobStatus = (id, newStatus) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === id ? { ...job, status: newStatus } : job))
    );
  };

  const availableJobs = jobs.filter((j) => j.status === "Pending");
  const acceptedJobs = jobs.filter(
    (j) => j.status === "Accepted" || j.status === "OnTheWay"
  );
  const completedJobs = jobs.filter((j) => j.status === "Completed");
  const totalEarnings = completedJobs.reduce((sum, j) => sum + j.earning, 0);

  return (
    <DashboardLayout
      roleTitle={lang === "en" ? "Collector Portal" : "कलेक्टर पोर्टल"}
      menuItems={menuItems}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      <div className="dashboard-header">
        <div>
          <h1>{lang === "en" ? "Collector Dashboard" : "कलेक्टर डॅशबोर्ड"}</h1>
          <p>
            {lang === "en"
              ? "Accept nearby pickups, update collection status, and track earnings."
              : "जवळचे पिकअप स्वीकारा, स्टेटस अपडेट करा आणि कमाई पहा."}
          </p>
        </div>
      </div>

      {/* Overview */}
      {activeTab === "overview" && (
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">
              {lang === "en" ? "Available Jobs" : "उपलब्ध कामे"}
            </div>
            <div className="kpi-value amber">{availableJobs.length}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">
              {lang === "en" ? "Accepted / Active" : "स्वीकारलेली कामे"}
            </div>
            <div className="kpi-value">{acceptedJobs.length}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">
              {lang === "en" ? "Completed Pickups" : "पूर्ण पिकअप"}
            </div>
            <div className="kpi-value green">{completedJobs.length}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">
              {lang === "en" ? "Total Earnings" : "एकूण कमाई"}
            </div>
            <div className="kpi-value green">₹{totalEarnings}</div>
          </div>
        </div>
      )}

      {/* Available Pickup Requests */}
      {(activeTab === "overview" || activeTab === "available") && (
        <div className="dash-card">
          <h2>
            {lang === "en" ? "Available Pickup Requests" : "उपलब्ध पिकअप रिक्वेस्ट्स"}
          </h2>
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>{lang === "en" ? "Customer" : "ग्राहक"}</th>
                  <th>{lang === "en" ? "Area" : "परिसर"}</th>
                  <th>{lang === "en" ? "Category" : "प्रकार"}</th>
                  <th>{lang === "en" ? "Est. Weight" : "वजन"}</th>
                  <th>{lang === "en" ? "Action" : "कृती"}</th>
                </tr>
              </thead>
              <tbody>
                {availableJobs.length === 0 ? (
                  <tr>
                    <td colSpan="6">
                      {lang === "en"
                        ? "No pending requests right now."
                        : "सध्या कोणतीही नवीन रिक्वेस्ट नाही."}
                    </td>
                  </tr>
                ) : (
                  availableJobs.map((job) => (
                    <tr key={job.id}>
                      <td><strong>{job.id}</strong></td>
                      <td>{job.customer}</td>
                      <td>{job.area}</td>
                      <td>{job.category}</td>
                      <td>{job.weight} kg</td>
                      <td>
                        <div className="dash-actions">
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => updateJobStatus(job.id, "Accepted")}
                          >
                            {lang === "en" ? "Accept" : "स्वीकारा"}
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => updateJobStatus(job.id, "Rejected")}
                          >
                            {lang === "en" ? "Reject" : "नाकारा"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Accepted / Schedule / Update Status */}
      {(activeTab === "accepted" ||
        activeTab === "schedule" ||
        activeTab === "update") && (
        <div className="dash-card">
          <h2>
            {activeTab === "schedule"
              ? lang === "en"
                ? "Today's Schedule"
                : "आजचे वेळापत्रक"
              : lang === "en"
              ? "Active Pickups & Status Update"
              : "सक्रिय पिकअप व स्टेटस अपडेट"}
          </h2>
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>{lang === "en" ? "Customer" : "ग्राहक"}</th>
                  <th>{lang === "en" ? "Time Slot" : "वेळ"}</th>
                  <th>{lang === "en" ? "Status" : "स्थिती"}</th>
                  <th>{lang === "en" ? "Update" : "अपडेट"}</th>
                </tr>
              </thead>
              <tbody>
                {acceptedJobs.length === 0 ? (
                  <tr>
                    <td colSpan="5">
                      {lang === "en"
                        ? "No active pickups assigned."
                        : "कोणतेही सक्रिय पिकअप नाही."}
                    </td>
                  </tr>
                ) : (
                  acceptedJobs.map((job) => (
                    <tr key={job.id}>
                      <td><strong>{job.id}</strong></td>
                      <td>{job.customer}</td>
                      <td>{job.slot}</td>
                      <td>
                        <span
                          className={`status-badge status-${job.status.toLowerCase()}`}
                        >
                          {job.status}
                        </span>
                      </td>
                      <td>
                        <div className="dash-actions">
                          {job.status === "Accepted" && (
                            <button
                              className="btn btn-outline btn-sm"
                              onClick={() => updateJobStatus(job.id, "OnTheWay")}
                            >
                              {lang === "en" ? "On The Way" : "निघालो"}
                            </button>
                          )}
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => updateJobStatus(job.id, "Completed")}
                          >
                            {lang === "en" ? "Mark Collected" : "गोळा केले"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* History */}
      {activeTab === "history" && (
        <div className="dash-card">
          <h2>{lang === "en" ? "Collection History" : "संकलन इतिहास"}</h2>
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>{lang === "en" ? "Date" : "तारीख"}</th>
                  <th>{lang === "en" ? "Category" : "प्रकार"}</th>
                  <th>{lang === "en" ? "Weight" : "वजन"}</th>
                  <th>{lang === "en" ? "Earning" : "कमाई"}</th>
                  <th>{lang === "en" ? "Status" : "स्थिती"}</th>
                </tr>
              </thead>
              <tbody>
                {completedJobs.map((job) => (
                  <tr key={job.id}>
                    <td><strong>{job.id}</strong></td>
                    <td>{job.date}</td>
                    <td>{job.category}</td>
                    <td>{job.weight} kg</td>
                    <td>₹{job.earning}</td>
                    <td>
                      <span className="status-badge status-completed">
                        {job.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Earnings */}
      {activeTab === "earnings" && (
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">
              {lang === "en" ? "Total Earned" : "एकूण कमाई"}
            </div>
            <div className="kpi-value green">₹{totalEarnings}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">
              {lang === "en" ? "Completed Jobs" : "पूर्ण कामे"}
            </div>
            <div className="kpi-value">{completedJobs.length}</div>
          </div>
        </div>
      )}

      {/* Profile */}
      {activeTab === "profile" && (
        <div className="dash-card">
          <h2>{lang === "en" ? "Collector Profile" : "कलेक्टर प्रोफाईल"}</h2>
          <p><strong>{lang === "en" ? "Name:" : "नाव:"}</strong> Rahul Jadhav</p>
          <p><strong>{lang === "en" ? "City:" : "शहर:"}</strong> Nashik, Maharashtra</p>
          <p><strong>{lang === "en" ? "Status:" : "स्थिती:"}</strong> <span className="status-badge status-approved">Verified</span></p>
        </div>
      )}
    </DashboardLayout>
  );
};

export default CollectorDashboard;