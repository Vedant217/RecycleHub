import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Leaf,
  Wallet,
  Star,
  CalendarPlus,
  Package,
  LogOut,
  CheckCircle2,
  Clock,
} from "lucide-react";

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [pickups, setPickups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [form, setForm] = useState({
    wasteCategory: "paper",
    estimatedWeight: "",
    pickupDate: "",
    address: "",
    city: "Nashik",
    notes: "",
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!token || !storedUser) {
      navigate("/login");
      return;
    }
    const parsedUser = JSON.parse(storedUser);
    if (parsedUser.role !== "customer") {
      navigate("/login");
      return;
    }
    setUser(parsedUser);
    fetchMyPickups();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchMyPickups = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/pickups/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setPickups(data.pickups || []);
    } catch (err) {
      console.error("Error fetching pickups:", err);
    }
  };

  const handleBookPickup = async (e) => {
    e.preventDefault();
    setMsg({ type: "", text: "" });

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/pickups", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setMsg({ type: "error", text: data.message || "Booking failed." });
        return;
      }

      setMsg({ type: "success", text: "Pickup scheduled successfully!" });
      setForm({
        wasteCategory: "paper",
        estimatedWeight: "",
        pickupDate: "",
        address: "",
        city: user?.city || "Nashik",
        notes: "",
      });
      fetchMyPickups();
    } catch (err) {
      setMsg({
        type: "error",
        text: "Cannot connect to server. Make sure backend is running.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const totalCash = pickups
    .filter((p) => p.status === "completed")
    .reduce((sum, p) => sum + (p.cashEarned || 0), 0);

  const totalPoints = pickups
    .filter((p) => p.status === "completed")
    .reduce((sum, p) => sum + (p.pointsEarned || 0), 0);

  return (
    <main style={{ background: "#f8fafc", minHeight: "90vh", padding: "32px 20px" }}>
      <div className="container" style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header */}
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
          <div>
            <h1 style={{ margin: 0, color: "#0f172a" }}>
              Welcome, <span style={{ color: "#166534" }}>{user?.name}</span>
            </h1>
            <p style={{ margin: "4px 0 0", color: "#64748b" }}>
              Customer Dashboard • {user?.city}
            </p>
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

        {/* Stats Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "18px",
            marginBottom: "28px",
          }}
        >
          <div style={cardStatStyle}>
            <Wallet size={28} color="#166534" />
            <div>
              <div style={{ fontSize: "0.85rem", color: "#64748b" }}>Wallet Balance</div>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#166534" }}>
                ₹{totalCash || user?.walletBalance || 0}
              </div>
            </div>
          </div>
          <div style={cardStatStyle}>
            <Star size={28} color="#b45309" />
            <div>
              <div style={{ fontSize: "0.85rem", color: "#64748b" }}>Eco-Points</div>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#b45309" }}>
                {totalPoints || user?.ecoPoints || 0} pts
              </div>
            </div>
          </div>
          <div style={cardStatStyle}>
            <Package size={28} color="#2563eb" />
            <div>
              <div style={{ fontSize: "0.85rem", color: "#64748b" }}>Total Pickups</div>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f172a" }}>
                {pickups.length}
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "24px",
            alignItems: "start",
          }}
        >
          {/* Book Pickup Form */}
          <form
            onSubmit={handleBookPickup}
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "18px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <h3 style={{ margin: "0 0 6px", display: "flex", alignItems: "center", gap: "8px" }}>
              <CalendarPlus size={20} color="#166534" /> Schedule New Pickup
            </h3>

            {msg.text && (
              <div
                style={{
                  padding: "10px 12px",
                  borderRadius: "10px",
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  background: msg.type === "success" ? "#dcfce7" : "#fee2e2",
                  color: msg.type === "success" ? "#166534" : "#b91c1c",
                }}
              >
                {msg.text}
              </div>
            )}

            <select
              value={form.wasteCategory}
              onChange={(e) => setForm({ ...form, wasteCategory: e.target.value })}
              style={inputStyle}
            >
              <option value="paper">Paper & Cardboard (₹14/kg)</option>
              <option value="plastic">Plastic Bottles (₹12/kg)</option>
              <option value="ewaste">E-Waste (₹35/kg)</option>
              <option value="metal">Metal (₹30/kg)</option>
              <option value="glass">Glass Bottles (₹8/kg)</option>
            </select>

            <input
              type="number"
              min="0.5"
              step="0.5"
              placeholder="Estimated Weight (kg)"
              value={form.estimatedWeight}
              onChange={(e) => setForm({ ...form, estimatedWeight: e.target.value })}
              required
              style={inputStyle}
            />

            <input
              type="date"
              value={form.pickupDate}
              onChange={(e) => setForm({ ...form, pickupDate: e.target.value })}
              required
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="Pickup Address"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              required
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              required
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="Notes (optional)"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              style={inputStyle}
            />

            <button
              type="submit"
              disabled={loading}
              className="btn-pill-dark"
              style={{ justifyContent: "center", cursor: "pointer", marginTop: "6px" }}
            >
              <Leaf size={17} /> {loading ? "Booking..." : "Book Pickup"}
            </button>
          </form>

          {/* My Pickups List */}
          <div
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "18px",
              padding: "24px",
            }}
          >
            <h3 style={{ margin: "0 0 14px" }}>My Pickup History</h3>
            {pickups.length === 0 ? (
              <p style={{ color: "#64748b" }}>No pickups scheduled yet.</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {pickups.map((p) => (
                  <div
                    key={p._id}
                    style={{
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      padding: "14px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, textTransform: "capitalize" }}>
                        {p.wasteCategory} ({p.actualWeight || p.estimatedWeight} kg)
                      </div>
                      <div style={{ fontSize: "0.84rem", color: "#64748b" }}>
                        {p.pickupDate} • {p.address}, {p.city}
                      </div>
                      <div style={{ fontSize: "0.84rem", color: "#166534", fontWeight: 600 }}>
                        ₹{p.cashEarned} | {p.pointsEarned} pts
                      </div>
                    </div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        textTransform: "capitalize",
                        background:
                          p.status === "completed"
                            ? "#dcfce7"
                            : p.status === "accepted"
                            ? "#dbeafe"
                            : p.status === "cancelled"
                            ? "#fee2e2"
                            : "#fef3c7",
                        color:
                          p.status === "completed"
                            ? "#166534"
                            : p.status === "accepted"
                            ? "#1d4ed8"
                            : p.status === "cancelled"
                            ? "#b91c1c"
                            : "#b45309",
                      }}
                    >
                      {p.status === "completed" ? (
                        <CheckCircle2 size={14} />
                      ) : (
                        <Clock size={14} />
                      )}
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

const cardStatStyle = {
  background: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "16px",
  padding: "20px",
  display: "flex",
  alignItems: "center",
  gap: "14px",
};

const inputStyle = {
  padding: "11px 14px",
  border: "1.5px solid #cbd5e1",
  borderRadius: "10px",
  fontSize: "0.94rem",
};

export default CustomerDashboard;