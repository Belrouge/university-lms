import { useNavigate } from "react-router-dom";
import ContactForm from "../components/ContactForm";

const INFO = [
  { icon: "📧", label: "Email", value: "hello@edusphere.io" },
  { icon: "📞", label: "Phone", value: "+1 (555) 234-5678" },
  { icon: "📍", label: "Address", value: "123 Innovation Drive, San Francisco, CA 94105" },
  { icon: "🕐", label: "Support Hours", value: "Mon–Fri, 9am–6pm PST" },
];

export default function ContactPage() {
  const navigate = useNavigate();
  return (
    <div className="page fade-in">
      <div className="section-header">
        <div>
          <h2 className="section-title">Contact Us</h2>
          <p className="section-sub">We would love to hear from you. Send us a message!</p>
        </div>
      </div>
      <div className="contact-layout">
        <div className="contact-left">
          <div className="contact-info-card">
            <h3>Get in Touch</h3>
            {INFO.map((i) => (
              <div key={i.label} className="info-item">
                <div className="info-icon">{i.icon}</div>
                <div>
                  <div className="info-label">{i.label}</div>
                  <div className="info-val">{i.value}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="contact-info-card" style={{ marginTop: "1rem" }}>
            <h3>Quick Links</h3>
            <div className="quick-links">
              <button onClick={() => navigate("/courses")}>Browse all courses</button>
              <button onClick={() => navigate("/about")}>Meet our team</button>
              <span>FAQ and Help Center</span>
              <span>Become an instructor</span>
            </div>
          </div>
        </div>
        <div className="contact-form-card">
          <h3>Send a Message</h3>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
