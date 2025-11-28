import React from "react";
import "../styles/hackathons.css";
import hackImg1 from "../assets/hack1.webp";
import hackImg2 from "../assets/hack2.webp";
import hackImg3 from "../assets/hack3.webp";
import hackathonHero from "../assets/hackathon-hero.webp";

function Hackathons() {
  return (
    <div className="hackathon-page">
      {/* ---- Hero Section ----- */}
      <section className="hero-section">
        <img src={hackathonHero} alt="Hackathon Hero" className="hero-img" />

        <div className="hero-content">
          <h1 className="hero-title shake-text">
            Code <span>Create</span> Conquer!
          </h1>

          <button className="hero-btn">Register Now</button>
        </div>
      </section>

      {/* ---- Why Section ----- */}
      <section className="why-center-section">
        <div className="section-header">
          <h2 className="main-title">Your Next Leap Forward</h2>
          <p className="subtitle">
            Unlock unparalleled growth and opportunity.
          </p>
        </div>

        <div className="why-pillar-grid">
          <div className="pillar-card yellow-gradient">
            <h3 className="pillar-title">Real-World Impact</h3>
            <p className="pillar-description">
              Challenge yourself by developing solutions for genuine industry
              needs, building a portfolio-ready project.
            </p>
          </div>

          <div className="pillar-card green-gradient">
            <h3 className="pillar-title">Collaborative Growth</h3>
            <p className="pillar-description">
              Enhance teamwork, master agile methodologies, and sharpen
              essential problem-solving skills in a high-energy environment.
            </p>
          </div>

          <div className="pillar-card orange-gradient">
            <h3 className="pillar-title">Connect with Leaders</h3>
            <p className="pillar-description">
              Gain exclusive exposure direct visibility with top tech employers
              and industry leaders.
            </p>
          </div>
        </div>
      </section>

      {/* --- Present Hackathon Section ----- */}
      <section className="hackathon-list">
        <h2 className="section-title">Present Hackathons</h2>
        <p className="section-sub">
          Participate in hackathons to build skills and showcase your abilities.
        </p>

        <div className="hackathon-cards">
          <div className="hackathon-card">
            <img src={hackImg1} className="hackathon-img" />
            <h3>AI Innovation Challenge</h3>
            <p>Develop innovative AI solutions to solve real-world problems.</p>
            <button className="register-btn">Register</button>
          </div>

          <div className="hackathon-card">
            <img src={hackImg2} className="hackathon-img" />
            <h3>Data Science Sprint</h3>
            <p>Work with datasets and build impactful analytics projects.</p>
            <button className="register-btn">Register</button>
          </div>

          <div className="hackathon-card">
            <img src={hackImg3} className="hackathon-img" />
            <h3>Web Dev Marathon</h3>
            <p>Collaborate with teams to create modern, responsive web apps.</p>
            <button className="register-btn">Register</button>
          </div>
        </div>
      </section>

      {/* ---- Upcoming Hackathon Section ----- */}
      <section className="hackathon-list">
        <h2 className="section-title">Upcoming Hackathons</h2>
        <p className="section-sub">
          Participate in hackathons to build skills and showcase your abilities.
        </p>

        <div className="hackathon-cards">
          <div className="hackathon-card">
            <img src={hackImg1} alt="" className="hackathon-img" />
            <h3>AI Innovation Challenge</h3>
            <p>Develop innovative AI solutions to solve real-world problems.</p>
            <button className="register-btn">Register</button>
          </div>

          <div className="hackathon-card">
            <img src={hackImg2} alt="" className="hackathon-img" />
            <h3>Data Science Sprint</h3>
            <p>Work with datasets and build impactful analytics projects.</p>
            <button className="register-btn">Register</button>
          </div>

          <div className="hackathon-card">
            <img src={hackImg3} alt="" className="hackathon-img" />
            <h3>Web Dev Marathon</h3>
            <p>Collaborate with teams to create modern, responsive web apps.</p>
            <button className="register-btn">Register</button>
          </div>

          <div className="hackathon-card">
            <img src={hackImg3} alt="" className="hackathon-img" />
            <h3>Web Dev Marathon</h3>
            <p>Collaborate with teams to create modern, responsive web apps.</p>
            <button className="register-btn">Register</button>
          </div>

          <div className="hackathon-card">
            <img src={hackImg3} alt="" className="hackathon-img" />
            <h3>Web Dev Marathon</h3>
            <p>Collaborate with teams to create modern, responsive web apps.</p>
            <button className="register-btn">Register</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hackathons;
