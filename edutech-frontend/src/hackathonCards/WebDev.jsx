import React, { useEffect } from "react";
import "./hackathonPageStyles.css";

export default function WebDev() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="hack-detail-container">
      <section className="hack-detail-hero">
        <h1 className="hack-detail-title">Web Development Challenge</h1>
        <p className="hack-detail-sub">
          Build fast, reliable, and user-ready web applications using modern
          development practices.
        </p>
        <button className="hack-detail-btn">Pay Now</button>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">About the Hackathon</h2>
        <p className="hack-sec-text">
          This challenge focuses on building functional web solutions using
          current frameworks, clean code, and practical problem-solving.
          Participants create websites or web apps that demonstrate clear
          structure, responsiveness, and a solid understanding of core web
          technologies.
        </p>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">Who Can Participate?</h2>
        <ul className="hack-list">
          <li>Students learning web development</li>
          <li>Developers working with React, Vue, or other frameworks</li>
          <li>Designers who want to build interactive interfaces</li>
          <li>Anyone interested in modern web applications</li>
        </ul>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">Hackathon Timeline</h2>
        <div className="hack-timeline">
          <div>
            <strong>Registration Starts:</strong> Today
          </div>
          <div>
            <strong>Hackathon Start:</strong> 10 Dec 2025
          </div>
          <div>
            <strong>Submission Deadline:</strong> 18 Dec 2025
          </div>
          <div>
            <strong>Results Announcement:</strong> 25 Dec 2025
          </div>
        </div>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">Rewards</h2>
        <ul className="hack-list">
          <li>📜 Certificates for all participants</li>
          <li>💼 Internship opportunity for top performers</li>
        </ul>
      </section>
    </div>
  );
}
