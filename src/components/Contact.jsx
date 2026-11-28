import { useState } from "react";
import { personalInfo } from "../data/portfolioData";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorDetail, setErrorDetail] = useState("");

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Please enter your name.";
    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) nextErrors.message = "Please include a brief message.";
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("sending");
    setErrorDetail("");

    const payload = new FormData();
    payload.append("access_key", "bd83e653-3bab-4b18-b453-dd2ac6a27a2a");
    payload.append("subject", `New Portfolio Inquiry from ${formData.name}`);
    payload.append("from_name", "Prince Chinonso Portfolio");
    payload.append("name", formData.name);
    payload.append("email", formData.email);
    payload.append("message", formData.message);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setErrorDetail(result.message || "Submission rejected by server.");
      }
    } catch {
      setStatus("error");
      setErrorDetail("Network error — check your internet connection and try again.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  return (
    <footer id="contact" className="onyx-footer">
      <div className="onyx-contact-grid container">
        <div className="onyx-left">
          <span className="editorial-eyebrow">CONTACT</span>
          <h2>Have a problem worth solving?</h2>
          <p>
            Whether you're hiring for a frontend engineering role or building a practical digital product,
            send a message and I'll respond promptly.
          </p>
        </div>

        <form className="onyx-form" onSubmit={handleSubmit} noValidate>
          <div className={`onyx-field ${errors.name ? "error" : ""}`}>
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <span className="onyx-error" role="alert">{errors.name}</span>}
          </div>

          <div className={`onyx-field ${errors.email ? "error" : ""}`}>
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className="onyx-error" role="alert">{errors.email}</span>}
          </div>

          <div className={`onyx-field ${errors.message ? "error" : ""}`}>
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="4"
              placeholder="Tell me about the role, project, or problem..."
              value={formData.message}
              onChange={handleChange}
            />
            {errors.message && <span className="onyx-error" role="alert">{errors.message}</span>}
          </div>

          {status === "success" && (
            <p className="onyx-success" role="status">
              ✓ Message sent! Thank you for reaching out — I'll reply soon.
            </p>
          )}
          {status === "error" && (
            <p className="onyx-error" role="alert">
              {errorDetail || "Something went wrong sending your message. Please try again."}
            </p>
          )}

          <button type="submit" className="onyx-submit-btn" disabled={status === "sending"}>
            {status === "sending" ? "SENDING..." : "LET'S TALK"} <span aria-hidden="true">→</span>
          </button>
        </form>
      </div>

      <div className="onyx-bottom container">
        <span className="onyx-brand">{personalInfo.brandName}</span>
        <div className="onyx-socials">
          <a href={personalInfo.socials.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={personalInfo.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={personalInfo.socials.twitter} target="_blank" rel="noreferrer">Twitter</a>
        </div>
      </div>
    </footer>
  );
}
