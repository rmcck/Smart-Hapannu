import { useState, useEffect } from "react";
import axios from "axios";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    type: "Feedback",
  });
  const [darkMode, setDarkMode] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:8000/api/contact",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );
      alert(res.data.message);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        type: "Feedback",
      });
    } catch (err) {
      console.error("❌ Full error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Error sending message");
    }
  };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }
        body {
          margin: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background-color: #e6f0ff;
          color: #004a99;
          transition: background-color 0.3s, color 0.3s;
        }
        body.dark {
          background-color: #0a1a33;
          color: #99ccff;
        }
        .contact-container {
          max-width: 500px;
          margin: 4rem auto 6rem;
          background: #ffffffcc;
          padding: 2.5rem 3rem;
          border-radius: 12px;
          box-shadow: 0 6px 15px rgba(0, 75, 150, 0.2);
          transition: background 0.3s, color 0.3s;
        }
        body.dark .contact-container {
          background: #1c2a50cc;
          box-shadow: 0 6px 15px rgba(153, 204, 255, 0.3);
        }
        h2 {
          margin-bottom: 1.8rem;
          text-align: center;
          font-weight: 700;
          letter-spacing: 0.1em;
        }
        label {
          display: block;
          margin-bottom: 0.4rem;
          font-weight: 600;
          font-size: 0.95rem;
        }
        input[type="text"],
        input[type="email"],
        input[type="tel"],
        select,
        textarea {
          width: 100%;
          padding: 0.6rem 0.9rem;
          font-size: 1rem;
          border: 2px solid #0099ff;
          border-radius: 8px;
          margin-bottom: 1.4rem;
          outline-offset: 2px;
          transition: border-color 0.3s, background-color 0.3s;
          background: #f0f8ff;
          color: #004a99;
          resize: vertical;
        }
        input:focus,
        select:focus,
        textarea:focus {
          border-color: #005ce6;
          background: #e6f0ff;
        }
        body.dark input[type="text"],
        body.dark input[type="email"],
        body.dark input[type="tel"],
        body.dark select,
        body.dark textarea {
          background: #274975;
          color: #cce6ff;
          border-color: #3399ff;
        }
        body.dark input:focus,
        body.dark select:focus,
        body.dark textarea:focus {
          border-color: #99ccff;
          background: #1a365d;
        }
        textarea {
          min-height: 100px;
        }
        button {
          width: 100%;
          padding: 0.75rem 0;
          background-color: #007acc;
          border: none;
          border-radius: 8px;
          color: white;
          font-weight: 700;
          font-size: 1.1rem;
          cursor: pointer;
          transition: background-color 0.3s;
        }
        button:hover {
          background-color: #005ea3;
        }
        body.dark button {
          background-color: #3399ff;
          color: #003d66;
        }
        body.dark button:hover {
          background-color: #80bfff;
        }
        .toggle-container {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          user-select: none;
          gap: 0.6rem;
          color: #004a99;
        }
        body.dark .toggle-container {
          color: #99ccff;
        }
        .toggle-switch {
          position: relative;
          width: 46px;
          height: 24px;
        }
        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }
        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #ccc;
          border-radius: 24px;
          transition: 0.4s;
        }
        .slider:before {
          position: absolute;
          content: "";
          height: 18px;
          width: 18px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          border-radius: 50%;
          transition: 0.4s;
        }
        input:checked + .slider {
          background-color: #007acc;
        }
        input:checked + .slider:before {
          transform: translateX(22px);
        }
      `}</style>

      <div className="contact-container">
        <h2>Contact Us</h2>

        <div className="toggle-container" title="Toggle Light/Dark Mode">
          <label htmlFor="modeToggle">Dark Mode</label>
          <label className="toggle-switch">
            <input
              id="modeToggle"
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            <span className="slider"></span>
          </label>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="phone">Phone Number </label>
          <input
            id="phone"
            type="tel"
            name="phone"
            placeholder="Your Phone"
            value={formData.phone}
            onChange={handleChange}
          />

          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
          />

          <label htmlFor="type">Type</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="Feedback">Feedback</option>
            <option value="Suggestion">Suggestion</option>
            <option value="Problem">Problem</option>
            <option value="Other">Other</option>
          </select>

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Send Message</button>
        </form>
      </div>
    </>
  );
}

export default ContactUs;
