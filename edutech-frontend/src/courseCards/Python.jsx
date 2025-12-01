import React, { useEffect } from "react";
import "./coursePageStyles.css";
import { useNavigate } from "react-router-dom";

export default function Python() {
  const navigate = useNavigate();
  const handleEnroll = () => {
    navigate("/payment", {
      state: {
        courseName: "Python Development Bootcamp",
        price: 699,
      },
    });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="coursepage-layout">
      {/* --- Hero Section --- */}
      <section className="coursepage-hero">
        <h1 className="coursepage-title">Python Development Bootcamp</h1>
        <p className="coursepage-sub">
          Learn Python from fundamentals to advanced concepts including
          automation, APIs, data analysis, and backend development.
        </p>
        <button className="coursepage-enroll-btn" onClick={handleEnroll}>Enroll Now</button>
        {/* --- stats Section --- */}
        <div className="coursepage-stats">
          <div className="coursepage-stat-item">
            <span className="coursepage-stat-main">4.9 ★</span>
            <span className="coursepage-stat-sub">210+ reviews</span>
          </div>
          <div className="coursepage-stat-item">
            <span className="coursepage-stat-main">2–3 months</span>
            <span className="coursepage-stat-sub">Beginner friendly</span>
          </div>
          <div className="coursepage-stat-item">
            <span className="coursepage-stat-main">
              Hands-on Python Projects
            </span>
            <span className="coursepage-stat-sub">Automation + APIs</span>
          </div>
        </div>
      </section>

      {/* --- What you'll learn  --- */}
      <section className="coursepage-section">
        <h2 className="coursepage-heading">What you'll learn</h2>

        <ul className="coursepage-list">
          <li>
            Master Python fundamentals, syntax, data types, and control
            structures.
          </li>
          <li>
            Work with Python libraries for automation, data processing, and
            scripting.
          </li>
          <li>Build backend applications using Flask and Django frameworks.</li>
          <li>Interact with APIs, JSON, and external services.</li>
          <li>
            Use Python for file handling, automation, and task scheduling.
          </li>
          <li>Analyze data using Pandas, NumPy, and Matplotlib.</li>
        </ul>
      </section>

      {/* --- Skills Section --- */}
      <section className="coursepage-section">
        <h2 className="coursepage-heading">Skills you'll gain</h2>

        <div className="coursepage-skills">
          {[
            "Python",
            "Flask",
            "Django",
            "APIs",
            "Pandas",
            "NumPy",
            "Automation",
            "JSON",
            "File Handling",
            "Scripting",
            "Data Analysis",
            "Backend Development",
          ].map((skill, index) => (
            <span key={index} className="coursepage-skill">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* --- Description Section --- */}
      <section className="coursepage-section">
        <h2 className="coursepage-heading">Description</h2>

        <p className="coursepage-desc">
          The Python Development Bootcamp teaches you everything from basic
          Python programming to backend development, automation, and data
          analysis. You’ll build real-world applications, automate workflows,
          and use Python’s powerful libraries to solve practical problems like
          APIs, file operations, and data visualization.
        </p>

        <div className="coursepage-columns">
          <ul>
            <li>Python Basics</li>
            <li>Variables & Data Types</li>
            <li>Loops & Conditions</li>
            <li>Functions & Modules</li>
            <li>OOP in Python</li>
            <li>Error Handling</li>
          </ul>

          <ul>
            <li>Flask Backend</li>
            <li>Django Framework</li>
            <li>API Integration</li>
            <li>JSON Parsing</li>
            <li>Web Scraping</li>
            <li>File Automation</li>
          </ul>

          <ul>
            <li>Pandas Data Analysis</li>
            <li>NumPy Arrays</li>
            <li>Matplotlib Charts</li>
            <li>Data Cleaning</li>
            <li>Deployment Basics</li>
            <li>Real Python Projects</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
