import React, { useEffect } from "react";
import "./hackathonPageStyles.css";

export default function UIUX() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="hack-detail-container">
      <section className="hack-detail-hero">
        <h1 className="hack-detail-title">UI/UX Design Challenge</h1>
        <p className="hack-detail-sub">
          Create intuitive, visually clear, and user-focused designs that
          improve real user experiences.
        </p>
        <button className="hack-detail-btn">Pay Now</button>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">About the Hackathon</h2>
        <p className="hack-sec-text">
          This challenge focuses on solving real usability problems through
          strong design thinking, clear information architecture, and polished
          interface design. Participants produce wireframes, prototypes, and
          design systems that showcase practical problem-solving and attention
          to detail.
        </p>
      </section>

      <section className="hack-section">
        <h2 className="hack-sec-title">Who Can Participate?</h2>
        <ul className="hack-list">
          <li>UI/UX beginners building a portfolio</li>
          <li>Designers refining their workflow and process</li>
          <li>Developers interested in understanding user-centric design</li>
          <li>Anyone who wants to design better digital products</li>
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
