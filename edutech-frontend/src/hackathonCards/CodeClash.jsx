import React, { useEffect } from "react";
import "./hackathonPageStyles.css";

export default function CodeClash() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="hack-detail-container">
      <section className="hack-detail-hero">
        <h1 className="hack-detail-title">Full-Stack Code Clash</h1>
        <p className="hack-detail-sub">
          Build complete end-to-end applications that combine strong frontend,
          backend, and database skills.
        </p>
        <button className="hack-detail-btn">Pay Now</button>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">About the Hackathon</h2>
        <p className="hack-sec-text">
          This challenge pushes participants to deliver real, production-style
          applications. You work across the full stack: frontend interfaces,
          backend logic, APIs, authentication, and data persistence. The focus
          is clean architecture, reliable performance, and practical
          problem-solving.
        </p>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">Who Can Participate?</h2>
        <ul className="hack-list">
          <li>Developers comfortable with both frontend and backend</li>
          <li>Students learning full-stack workflows</li>
          <li>Backend developers expanding into client-side work</li>
          <li>Anyone who wants to test complete development abilities</li>
        </ul>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">Hackathon Timeline</h2>
        <div className="hack-timeline">
          <div>
            <strong>Registration Starts:</strong> Soon
          </div>
          <div>
            <strong>Hackathon Start:</strong> Soon
          </div>
          <div>
            <strong>Submission Deadline:</strong> Soon
          </div>
          <div>
            <strong>Results Announcement:</strong> Soon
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
