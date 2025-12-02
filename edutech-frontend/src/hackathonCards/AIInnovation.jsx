import React, { useEffect } from "react";
import "./hackathonPageStyles.css";

export default function AIInnovation() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="hack-detail-container">
      <section className="hack-detail-hero">
        <h1 className="hack-detail-title">AI Innovation Challenge</h1>
        <p className="hack-detail-sub">
          Build AI-powered solutions for real-world industry challenges and push
          the limits of creativity.
        </p>
        <button className="hack-detail-btn">Pay Now</button>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">About the Hackathon</h2>
        <p className="hack-sec-text">
          The AI Innovation Challenge is designed for developers, innovators,
          and AI enthusiasts to build practical, impactful AI solutions.
          Participants will work with real datasets, apply machine learning
          techniques, and build deployable models that solve real-world
          problems.
        </p>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">Who Can Participate?</h2>
        <ul className="hack-list">
          <li>Students who want hands-on AI experience</li>
          <li>Developers interested in AI or ML</li>
          <li>Professionals shifting into AI roles</li>
          <li>Anyone who loves solving real-world problems</li>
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
          <li>📜 Certificate for all participants</li>
          <li>💼 Internship opportunity for top performers</li>
        </ul>
      </section>
    </div>
  );
}
