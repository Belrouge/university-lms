import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-icon">🎓</span>
            <span className="logo-text">EduSphere</span>
          </div>
          <p className="footer-tagline">
            Empowering learners worldwide with expert-led courses.
          </p>
        </div>
        <div className="footer-links-group">
          <h4>Navigate</h4>
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-links-group">
          <h4>Support</h4>
          <span>Help Center</span>
          <span>FAQ</span>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 EduSphere LMS. All rights reserved.</p>
      </div>
    </footer>
  );
}
