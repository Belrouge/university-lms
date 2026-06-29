import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <NavLink to="/" className="nav-logo">
          <div className="logo-icon">🎓</div>
          <div>
            <span className="logo-text">EduSphere</span>
            <span className="logo-sub"> LMS</span>
          </div>
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => `nav-btn ${isActive ? "active" : ""}`}>Home</NavLink>
          <NavLink to="/courses" className={({ isActive }) => `nav-btn ${isActive ? "active" : ""}`}>Courses</NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-btn ${isActive ? "active" : ""}`}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-btn ${isActive ? "active" : ""}`}>Contact</NavLink>
        </div>
      </div>
    </nav>
  );
}
