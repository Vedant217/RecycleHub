import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Users, Building2, Eye, EyeOff, LogIn, UserCheck } from "lucide-react";
import "../styles/Auth.css";

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("customer");
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Invalid login credentials.");
        return;
      }

      // Save token & user info in localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (data.user.role === "customer") navigate("/customer");
      else if (data.user.role === "center") navigate("/center");
      else navigate("/admin");
    } catch (err) {
      setError("Cannot connect to server. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-eco-bg login-bg">
      <div className="auth-eco-card login">
        <div className="auth-top-icon">
          <UserCheck size={32} />
        </div>
        <h1>
          Welcome <span>Back</span>
        </h1>
        <p className="auth-sub">Login to your RecycleHub account</p>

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
          <div className="auth-field">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label>Password</label>
            <div className="input-eye-wrap">
              <input
                type={showPass ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="auth-submit-pill" disabled={loading}>
            <LogIn size={18} /> {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="auth-or">OR</div>
        <div className="auth-bottom-link">
          Don&apos;t have an account? <Link to="/register">Register here</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;