import React, {useEffect} from "react";
import "../styles/contact.css";
import { Link } from "react-router-dom";
import contactBannerImg from "../assets/contactBanner.webp";

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToInfo = () => {
    const contactSection = document.querySelector(".contact-section");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section className="contact-banner">
        <img
          src={contactBannerImg}
          alt="Contact Banner"
          className="contact-banner-img"
        />
        <div className="contact-banner-overlay">
          <h4>Skyinten.</h4>
          <button className="scroll-down-btn" onClick={scrollToInfo}>
            ↓ Scroll Down
          </button>
        </div>
      </section>

      {/* --- ContactForm Section --- */}
      <section className="contact-section">
        <div className="contact-container">
          <h2>Get in Touch</h2>
          <p>Need assistance? Our team is just a message away.</p>

          <form className="contact-form">
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
            <input type="text" placeholder="Phone Number" required />
            <textarea
              placeholder="What do you have in mind?"
              rows="3"
              required
            ></textarea>
            {/* <button type="submit">Submit</button> */}
            <Link to="/HackathonExam/ExamInstructions" className="submit">
              Submit
            </Link>
          </form>
        </div>
      </section>
    </>
  );
};

export default Contact;
