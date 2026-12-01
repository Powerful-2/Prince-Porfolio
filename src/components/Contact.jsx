import { useState } from "react";
import { personalInfo } from "../data/portfolioData";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [errorDetail, setErrorDetail] = useState("");

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Please enter your name.";
    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim())
      nextErrors.message = "Please include a brief message.";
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
      const response = await fetch("https://web3forms.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "bd83e653-3bab-4b18-b453-dd2ac6a27a2a",
          subject: `New Portfolio Inquiry from ${formData.name}`,
          from_name: "Prince Chinonso Portfolio",
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setErrorDetail(result.message || "Submission rejected by server.");
      }
    } catch (err) {
      setStatus("error");
      setErrorDetail(
        `Connection failed (${err.message}). Check your internet and try again.`,
      );
    }

    try {
      const response = await fetch("https://web3forms.com", {
        method: "POST",
        body: payload,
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
      setErrorDetail(
        "Network error — check your internet connection and try again.",
      );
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
        {/* LEFT COLUMN: Clean Headline & Copy */}
        <div className="onyx-left">
          <span className="editorial-eyebrow">CONTACT</span>
          <h2>Have a project? Let's talk.</h2>
          <p>
            Whether you're hiring for a frontend role or building a practical
            web application, send a message here or connect via the links in the
            footer below.
          </p>
        </div>

        {/* RIGHT COLUMN: Inquiry Form */}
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
            {errors.name && (
              <span className="onyx-error" role="alert">
                {errors.name}
              </span>
            )}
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
            {errors.email && (
              <span className="onyx-error" role="alert">
                {errors.email}
              </span>
            )}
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
            {errors.message && (
              <span className="onyx-error" role="alert">
                {errors.message}
              </span>
            )}
          </div>

          {status === "success" && (
            <p className="onyx-success" role="status">
              ✓ Message sent! Thank you for reaching out — I'll reply soon.
            </p>
          )}
          {status === "error" && (
            <p className="onyx-error" role="alert">
              {errorDetail ||
                "Something went wrong sending your message. Please try again."}
            </p>
          )}

          <button
            type="submit"
            className="onyx-submit-btn"
            disabled={status === "sending"}
          >
            {status === "sending" ? "SENDING..." : "LET'S TALK"}{" "}
            <span aria-hidden="true">→</span>
          </button>
        </form>
      </div>

      {/* BOTTOM FOOTER BAR: Clickable PRINCE + Icons + Copyright */}
      <div className="onyx-bottom container">
        <a
          href="#home"
          className="onyx-brand"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            window.history.pushState(null, "", window.location.pathname);
          }}
        >
          {personalInfo.brandName}
        </a>

        <div className="footer-right-group">
          <div
            className="footer-icon-links"
            aria-label="Social and direct contact links"
          >
            {/* Email */}
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send Email"
              title="Email"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>

            {/* WhatsApp */}
            <a
              href={personalInfo.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
              </svg>
            </a>
          </div>

          <span className="onyx-copy">
            © {new Date().getFullYear()} {personalInfo.fullName}
          </span>
        </div>
      </div>
    </footer>
  );
}
