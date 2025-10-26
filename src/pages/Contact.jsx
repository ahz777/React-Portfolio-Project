import { useState } from "react";
import axios from "axios";
import "./Contact.css";

const FORM_ENDPOINT = "";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: null, message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: "error", message: "Please fill out all fields." });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }

    try {
      setSubmitting(true);
      setStatus({ type: null, message: "" });
      await axios.post(FORM_ENDPOINT, formData);
      setFormData({ name: "", email: "", message: "" });
      setStatus({ type: "success", message: "Thanks for reaching out! I'll be in touch soon." });
    } catch (error) {
      setStatus({ type: "error", message: "Submission failed. Please try again later." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact">
      <header className="contact-header">
        <h2>Let&apos;s Build Something Together</h2>
        <p>
          Have a project in mind or want to collaborate? Drop a message and I&apos;ll get back to you within 1-2
          business days.
        </p>
      </header>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
        noValidate>
        <div className="form-row">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Jane Doe"
          />
        </div>

        <div className="form-row">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
        </div>

        <div className="form-row">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me a little about your project..."
          />
        </div>

        <button
          className="btn btn--primary"
          type="submit"
          disabled={submitting}>
          {submitting ? "Sending..." : "Send Message"}
        </button>

        {status.type && <p className={`form-status form-status--${status.type}`}>{status.message}</p>}
      </form>
    </section>
  );
};

export default Contact;
