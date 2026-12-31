import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Building2,
  LogOut,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
} from "lucide-react";

const CenterDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [pickups, setPickups] = useState([]);
  const [weights, setWeights] = useState({});
  const token = localStorage.getItem("token");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!token || !storedUser) {
      navigate("/login");
      return;
    }
    const parsedUser = JSON.parse(storedUser);
    if (parsedUser.role !== "center" && parsedUser.role !== "admin") {
      navigate("/login");
      return;
    }
    setUser(parsedUser);
    fetchPickups();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchPickups = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/pickups", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setPickups(data.pickups || []);
    } catch (err) {
      console.error("Error fetching pickups:", err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:5000/api/pickups/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status,
          actualWeight: weights[id] || undefined,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        fetchPickups();
      } else {
        alert(data.message || "Update failed.");
      }
    } catch (err) {
      alert("Server error while updating status.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <main style={{ background: "#f8fafc", minHeight: "90vh", padding: "32px 20px" }}>
      <div className="container" style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Building2 size={32} color="#166534" />
            <div>
              <h1 style={{ margin: 0, color: "#0f172a" }}>{user?.name}</h1>
              <p style={{ margin: 0, color: "#64748b" }}>
                Recycling Center Dashboard • {user?.city}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              background: "#fee2e2",
              color: "#b91c1c",
              border: "none",
              padding: "10px 18px",
              borderRadius: "999px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            <LogOut size={16} /> Logout
          </button>
        </div>

        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "18px",
            padding: "24px",
          }}
        >
          <h3 style={{ margin: "0 0 16px" }}>All Pickup Requests ({pickups.length})</h3>

          {pickups.length === 0 ? (
            <p style={{ color: "#64748b" }}>No pickup requests available right now.</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {pickups.map((p) => (
                <div
                  key={p._id}
                  style={{
                    border: "1px solid #e2e8f0",
                    borderRadius: "14px",
                    padding: "16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "14px",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "1.02rem", textTransform: "capitalize" }}>
                      {p.wasteCategory} — {p.actualWeight || p.estimatedWeight} kg
                    </div>
                    <div style={{ fontSize: "0.86rem", color: "#475569", marginTop: "3px" }}>
                      Customer: <strong>{p.customer?.name}</strong> ({p.customer?.phone})
                    </div>
                    <div style={{ fontSize: "0.84rem", color: "#64748b" }}>
                      {p.pickupDate} • {p.address}, {p.city}
                    </div>
                    <div style={{ fontSize: "0.84rem", color: "#166534", fontWeight: 700, marginTop: "2px" }}>
                      Value: ₹{p.cashEarned} | {p.pointsEarned} pts
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                    {p.status === "pending" && (
                      <button
                        onClick={() => updateStatus(p._id, "accepted")}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px",
                          background: "#2563eb",
                          color: "#fff",
                          border: "none",
                          padding: "8px 14px",
                          borderRadius: "8px",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        <Truck size={15} /> Accept
                      </button>
                    )}

                    {(p.status === "pending" || p.status === "accepted") && (
                      <>
                        <input
                          type="number"
                          min="0.5"
                          step="0.5"
                          placeholder="Actual kg"
                          value={weights[p._id] || ""}
                          onChange={(e) =>
                            setWeights({ ...weights, [p._id]: e.target.value })
                          }
                          style={{
                            width: "90px",
                            padding: "7px 10px",
                            border: "1px solid #cbd5e1",
                            borderRadius: "8px",
                            fontSize: "0.85rem",
                          }}
                        />
                        <button
                          onClick={() => updateStatus(p._id, "completed")}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "5px",
                            background: "#166534",
                            color: "#fff",
                            border: "none",
                            padding: "8px 14px",
                            borderRadius: "8px",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          <CheckCircle2 size={15} /> Complete
                        </button>
                        <button
                          onClick={() => updateStatus(p._id, "cancelled")}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "5px",
                            background: "#fee2e2",
                            color: "#b91c1c",
                            border: "none",
                            padding: "8px 12px",
                            borderRadius: "8px",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          <XCircle size={15} /> Cancel
                        </button>
                      </>
                    )}

                    {p.status === "completed" && (
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px",
                          background: "#dcfce7",
                          color: "#166534",
                          padding: "6px 14px",
                          borderRadius: "999px",
                          fontWeight: 700,
                          fontSize: "0.84rem",
                        }}
                      >
                        <CheckCircle2 size={15} /> Completed
                      </span>
                    )}

                    {p.status === "cancelled" && (
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px",
                          background: "#fee2e2",
                          color: "#b91c1c",
                          padding: "6px 14px",
                          borderRadius: "999px",
                          fontWeight: 700,
                          fontSize: "0.84rem",
                        }}
                      >
                        <Clock size={15} /> Cancelled
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default CenterDashboard;