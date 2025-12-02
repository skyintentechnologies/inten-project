import React, { useEffect } from "react";
import "./hackathonPageStyles.css";

export default function MobileApp() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="hack-detail-container">
      <section className="hack-detail-hero">
        <h1 className="hack-detail-title">Mobile App Challenge</h1>
        <p className="hack-detail-sub">
          Build functional and user-ready mobile applications that solve
          practical problems.
        </p>
        <button className="hack-detail-btn">Pay Now</button>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">About the Hackathon</h2>
        <p className="hack-sec-text">
          This challenge focuses on designing and developing mobile apps using
          modern frameworks. Participants create apps that address clear needs,
          deliver a smooth user experience, and demonstrate solid technical
          execution.
        </p>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">Who Can Participate?</h2>
        <ul className="hack-list">
          <li>Students learning mobile development</li>
          <li>
            Developers working with React Native, Flutter, or native tools
          </li>
          <li>Designers who want to explore app interfaces</li>
          <li>Anyone interested in building practical mobile solutions</li>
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
