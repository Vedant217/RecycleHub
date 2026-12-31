import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Users, Building2, Eye, EyeOff, UserPlus } from "lucide-react";
import "../styles/Auth.css";

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("customer");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          city: form.city,
          password: form.password,
          role,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed.");
        return;
      }

      alert(`Registered successfully as ${role}! Please login.`);
      navigate("/login");
    } catch (err) {
      setError("Cannot connect to server. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-eco-bg register-bg">
      <div className="auth-eco-card">
        <div className="auth-top-icon">
          <UserPlus size={30} />
        </div>
        <h1>
          Create <span>Account</span>
        </h1>
        <p className="auth-sub">Join RecycleHub and start earning from waste</p>

        <div className="role-toggle-pill">
          <button
            type="button"
            className={`role-toggle-btn ${role === "customer" ? "active" : ""}`}
            onClick={() => setRole("customer")}
          >
            <Users size={16} /> Customer
          </button>
          <button
            type="button"
            className={`role-toggle-btn ${role === "center" ? "active" : ""}`}
            onClick={() => setRole("center")}
          >
            <Building2 size={16} /> Center
          </button>
        </div>

        {error && (
          <div
            style={{
              background: "#fee2e2",
              color: "#b91c1c",
              padding: "10px 14px",
              borderRadius: "10px",
              fontSize: "0.88rem",
              fontWeight: 600,
              marginBottom: "14px",
              textAlign: "center",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="auth-grid-two">
            <div className="auth-field">
              <label>{role === "center" ? "Center Name" : "Full Name"}</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="auth-field">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="auth-grid-two">
            <div className="auth-field">
              <label>Mobile Number</label>
              <input
                type="tel"
                placeholder="9876543210"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
            </div>
            <div className="auth-field">
              <label>City</label>
              <input
                type="text"
                placeholder="Enter your city"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="auth-grid-two">
            <div className="auth-field">
              <label>Password</label>
              <div className="input-eye-wrap">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Create a password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  required
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>
            <div className="auth-field">
              <label>Confirm Password</label>
              <div className="input-eye-wrap">
                <input
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={form.confirmPassword}
                  onChange={(e) =>
                    setForm({ ...form, confirmPassword: e.target.value })
                  }
                  required
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>
          </div>

          <button type="submit" className="auth-submit-pill" disabled={loading}>
            <UserPlus size={18} /> {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <div className="auth-or">OR</div>
        <div className="auth-bottom-link">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;