import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function ContactForm() {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (!form.subject) e.subject = "Please choose a topic";
    if (form.message.trim().length < 10) e.message = "Message too short (min 10 characters)";
    return e;
  }

  function handleChange(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus("loading");
    try {
      await addDoc(collection(db, "contact_messages"), {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        subject: form.subject,
        message: form.message,
        submittedAt: serverTimestamp(),
      });
      setStatus("success");
    } catch (err) {
      console.error("Firebase error:", err);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="success-box">
        <div className="success-icon">✅</div>
        <h3>Message Sent!</h3>
        <p>Thanks, {form.firstName}! We will reply to <strong>{form.email}</strong> within 24 hours.</p>
        <button className="btn btn-outline" onClick={() => { setForm({ firstName: "", lastName: "", email: "", subject: "", message: "" }); setStatus("idle"); }}>Send Another</button>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="success-box">
        <div className="success-icon">❌</div>
        <h3>Something went wrong</h3>
        <p>We could not send your message. Please try again.</p>
        <button className="btn btn-outline" onClick={() => setStatus("idle")}>Try Again</button>
      </div>
    );
  }

  return (
    <form className="contact-form-inner" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">First Name</label>
          <input className={`form-input ${errors.firstName ? "input-error" : ""}`} name="firstName" placeholder="John" value={form.firstName} onChange={handleChange} />
          {errors.firstName && <span className="field-error">{errors.firstName}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Last Name</label>
          <input className={`form-input ${errors.lastName ? "input-error" : ""}`} name="lastName" placeholder="Smith" value={form.lastName} onChange={handleChange} />
          {errors.lastName && <span className="field-error">{errors.lastName}</span>}
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Email Address</label>
        <input className={`form-input ${errors.email ? "input-error" : ""}`} name="email" type="email" placeholder="john@example.com" value={form.email} onChange={handleChange} />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </div>
      <div className="form-group">
        <label className="form-label">Subject</label>
        <select className={`form-input form-select ${errors.subject ? "input-error" : ""}`} name="subject" value={form.subject} onChange={handleChange}>
          <option value="">Choose a topic...</option>
          <option>Course Inquiry</option>
          <option>Technical Support</option>
          <option>Billing and Payments</option>
          <option>Instructor Application</option>
          <option>Partnership</option>
          <option>Other</option>
        </select>
        {errors.subject && <span className="field-error">{errors.subject}</span>}
      </div>
      <div className="form-group">
        <label className="form-label">Message</label>
        <textarea className={`form-input ${errors.message ? "input-error" : ""}`} name="message" rows={5} placeholder="Tell us how we can help..." value={form.message} onChange={handleChange} />
        {errors.message && <span className="field-error">{errors.message}</span>}
      </div>
      <button type="submit" className="btn btn-primary form-submit-btn" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
