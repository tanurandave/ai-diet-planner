import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Logo or Brand */}
        <div className="footer-brand">
          <h2>NutriWise</h2>
          <p>Your AI-Powered Nutrition Assistant</p>
        </div>

        {/* Navigation Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="about.js">About</a></li>
            <li><a href="SignIn.js">SignIn</a></li>
            <li><a href="ContactForm.js">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: randavetanuja@gmail.com</p>
          <p>Phone: +91 902 269 0165</p>
          <p>Address: AT Post, Hiware, Mohol Solapur</p>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} randavetanuja. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
