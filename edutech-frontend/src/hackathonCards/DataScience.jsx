import React, { useEffect } from "react";
import "./hackathonPageStyles.css";

export default function DataScience() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="hack-detail-container">
      <section className="hack-detail-hero">
        <h1 className="hack-detail-title">Data Science Challenge</h1>
        <p className="hack-detail-sub">
          Work with real datasets and build predictive models that address
          meaningful problems.
        </p>
        <button className="hack-detail-btn">Pay Now</button>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">About the Hackathon</h2>
        <p className="hack-sec-text">
          This challenge focuses on applying data analysis, statistical methods,
          and machine learning to extract insights from complex datasets.
          Participants build end-to-end solutions with measurable impact.
        </p>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">Who Can Participate?</h2>
        <ul className="hack-list">
          <li>Students interested in data analytics</li>
          <li>Developers learning ML workflows</li>
          <li>Professionals transitioning into data roles</li>
          <li>Anyone who enjoys working with real-world data</li>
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
