import React from "react";
import "../styles/footer.css";
import { FaLinkedin, FaEnvelope, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <h2>SkyInten</h2>
          <p>
            Accelerate your tech career with high-quality, hands-on learning
            experiences.
          </p>
          <div className="social-icons">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
            <a href="mailto:skyinten58@gmail.com">
              <FaEnvelope />
            </a>
            <a href="https://www.instagram.com/skyinten?igsh=cXQ4c3E5aW91dDgx">
              <FaInstagram />
            </a>
          </div>
        </div>

        <div className="footer-links">
          <div>
            <h4>About</h4>
            <a href="#">Our Story</a>
            <a href="#">Mentor Program</a>
            <a href="#">Contact Us</a>
          </div>
          <div>
            <h4>Platform</h4>
            <a href="#">Courses</a>
            <a href="#">Hackathons</a>
            <a href="#">Community</a>
          </div>
          <div>
            <h4>Resources</h4>
            <a href="#">Blog</a>
            <a href="#">FAQs</a>
            <a href="#">Support</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Skyinten Technologies Pvt. Ltd.</p>
        <div className="policies">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Services</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
