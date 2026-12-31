import { NavLink, Link } from "react-router-dom";
import { Recycle, Globe, LogIn, User } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/Navbar.css";

const Navbar = () => {
  const { lang, toggleLanguage } = useLanguage();

  return (
    <header className="navbar">
      <div className="container nav-inner">
        {/* Brand Logo */}
        <Link to="/" className="nav-logo">
          <Recycle size={26} className="logo-icon" />
          <span>RecycleHub</span>
        </Link>

        {/* Navigation Links */}
        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {lang === "en" ? "Home" : "मुख्यपृष्ठ"}
          </NavLink>
          <NavLink
            to="/rates"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {lang === "en" ? "Scrap Rates" : "कचरा दर"}
          </NavLink>
          <NavLink
            to="/sell"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {lang === "en" ? "Sell Scrap" : "कचरा विका"}
          </NavLink>
          <NavLink
            to="/centers"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {lang === "en" ? "Centers" : "सेंटर्स"}
          </NavLink>
          <NavLink
            to="/leaderboard"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {lang === "en" ? "Leaderboard" : "लीडरबोर्ड"}
          </NavLink>
          <NavLink
            to="/guide"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {lang === "en" ? "Guide" : "मार्गदर्शिका"}
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {lang === "en" ? "Contact" : "संपर्क"}
          </NavLink>
        </nav>

        {/* Right Actions: Language Switch, Profile & Login */}
        <div className="nav-actions">
          <button
            type="button"
            className="lang-toggle-btn"
            onClick={toggleLanguage}
            title="Switch Language"
          >
            <Globe size={16} />
            <span>English | मराठी</span>
          </button>

          <Link to="/profile" className="btn-profile-nav">
            <User size={16} />
            <span>{lang === "en" ? "Profile" : "प्रोफाईल"}</span>
          </Link>

          <Link to="/login" className="btn-login-nav">
            <LogIn size={16} />
            <span>{lang === "en" ? "Login" : "लॉगिन"}</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;