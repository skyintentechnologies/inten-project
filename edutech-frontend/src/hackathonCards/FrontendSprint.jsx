import React, { useEffect } from "react";
import "./hackathonPageStyles.css";

export default function Frontend() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="hack-detail-container">
      <section className="hack-detail-hero">
        <h1 className="hack-detail-title">Frontend Development Sprint</h1>
        <p className="hack-detail-sub">
          Build clean, responsive, and high-performance interfaces using modern
          frontend tools.
        </p>
        <button className="hack-detail-btn">Pay Now</button>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">About the Hackathon</h2>
        <p className="hack-sec-text">
          This sprint focuses on creating polished user interfaces with
          efficient code, strong layout structure, and attention to detail.
          Participants work with component-based workflows, responsive design,
          and modern frontend practices to deliver production-ready UI.
        </p>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">Who Can Participate?</h2>
        <ul className="hack-list">
          <li>Students learning HTML, CSS, and JavaScript</li>
          <li>React, Vue, or Svelte developers</li>
          <li>Designers who want to bring interfaces to life</li>
          <li>Anyone building front-facing digital products</li>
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
