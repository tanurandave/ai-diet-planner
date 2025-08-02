import React, { useState } from "react";
import "../styles/ContactForm.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact-section">
      <div className="contact-info">
        <h2>Contact Information</h2>
        <p>Feel free to reach out to us using the information below or by filling out the form.</p>
        <div className="info-block">
          <h4>Email:</h4>
          <p>randavetanuja@gmail.com</p>
        </div>
        <div className="info-block">
          <h4>Phone:</h4>
          <p>+91 9022690165</p>
        </div>
        <div className="info-block">
          <h4>Address:</h4>
          <p>At Post Hiware, Mohol, Solapur</p>
        </div>
      </div>

      <div className="contact-form-container">
        <h2>Get in Touch</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            value={formData.subject}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            value={formData.message}
            onChange={handleChange}
          ></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
