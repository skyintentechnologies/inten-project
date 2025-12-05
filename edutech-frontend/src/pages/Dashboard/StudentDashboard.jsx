import React, { useContext, useState } from "react";
import "../../styles/studentDashboard.css";
import { AppContext } from "../../context/Appcontext";
import { Link, useNavigate } from "react-router-dom";
import {
  FaBook,
  FaVideo,
  FaCheckCircle,
  FaQuestionCircle,
  FaClock,
  FaTasks,
} from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";

const StatCard = ({ Icon, label, value, color }) => (
  <div className="stat-card">
    <div className="stat-icon" style={{ backgroundColor: color }}>
      <Icon style={{ fontSize: "20px" }} />
    </div>
    <div className="stat-info">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
    </div>
  </div>
);

const PerformanceMetrics = () => {
  return (
    <div className="performance-metrics">
      <div className="metric-left">
        <span className="metric-title">Overall performance</span>
        <span className="metric-subtitle">course completion rate</span>

        <div className="progress-circle">
          <svg viewBox="0 0 36 36" className="circular-chart">
            <path
              className="circle-bg"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="circle"
              strokeDasharray="0, 100"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>

          <div className="progress-text">
            <strong>0</strong>
            <small>Skill Up</small>
          </div>
        </div>
      </div>

      <div className="metric-right">
        <StatCard
          label="Total enroll courses"
          value="0"
          color="#e0f7fa"
          Icon={FaBook}
        />
        <StatCard
          label="Live class attended"
          value="0"
          color="#fce4ec"
          Icon={FaVideo}
        />
        <StatCard
          label="Course completed"
          value="0"
          color="#f1f8e9"
          Icon={FaCheckCircle}
        />
        <StatCard
          label="Quiz practised"
          value="0"
          color="#f3e5f5"
          Icon={FaQuestionCircle}
        />
        <StatCard
          label="Hours spent"
          value="0 hrs"
          color="#fff8e1"
          Icon={FaClock}
        />
        <StatCard
          label="Assignment done"
          value="0/0"
          color="#e8f5e9"
          Icon={FaTasks}
        />
      </div>
    </div>
  );
};

const PremiumBanner = () => {
  const { userData } = useContext(AppContext);

  return (
    <div className="premium-banner">
      <div className="banner-content">
        <h1>
          Welcome, {userData ? userData.name : "empty"} The Problem-Solver!
        </h1>
        <p>
          Learn from industry experts with exclusive content designed to boost
          your skills.
        </p>
        <Link to="/courses" className="buy-courses-btn">
          Explore Our Courses
        </Link>
      </div>

      <div className="banner-image">
        <img src="src/assets/student-hero.webp" alt="Student Hero" />
      </div>
    </div>
  );
};

const RecommendedCourses = () => (
  <div className="recommended-box">
    <h2>Recommended for You</h2>
    <div className="course-cards">
      <Link to="/course/dataanalyst" className="card tech-card">
        Data Analyst
      </Link>
      <Link to="/course/fullstack" className="card tech-card">
        Full-Stack Bootcamp
      </Link>
      <Link to="/course/cybersecurity" className="card tech-card">
        Cyber Security
      </Link>
      <Link to="/course/cloudcomputing" className="card tech-card">
        Cloud Computing
      </Link>
    </div>
  </div>
);

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const { userData, backendUrl, setUserData, setIsLoggedin } =
    useContext(AppContext);
  const navigate = useNavigate();

  const sendVerificationOtp = async () => {
    try {
      axios.defaults.withCredentials = true;

      const { data } = await axios.post(backendUrl + "/api/sendOtp");
      if (data.success) {
        navigate("/verifyMail");
        toast.success(data.message);
      } else {
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const logout = async () => {
    try {
      axios.defaults.withCredentials = true;

      const { data } = await axios.post(backendUrl + "/api/logout");
      data.success && setIsLoggedin(false);
      data.success && setUserData(false);
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="mobile-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✖" : "☰"}
      </div>

      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <ul>
          <li
            className={activeTab === "home" ? "active" : ""}
            onClick={() => {
              setActiveTab("home");
              setMenuOpen(false);
            }}
          >
            Home
          </li>

          <li
            className={activeTab === "courses" ? "active" : ""}
            onClick={() => {
              setActiveTab("courses");
              setMenuOpen(false);
            }}
          >
            My Courses
          </li>

          <li
            className={activeTab === "assignments" ? "active" : ""}
            onClick={() => {
              setActiveTab("assignments");
              setMenuOpen(false);
            }}
          >
            My Assignments
          </li>

          <li
            className={activeTab === "hackathons" ? "active" : ""}
            onClick={() => {
              setActiveTab("hackathons");
              setMenuOpen(false);
            }}
          >
            My Hackathons
          </li>

          <li
            className={activeTab === "details" ? "active" : ""}
            onClick={() => {
              setActiveTab("details");
              setMenuOpen(false);
            }}
          >
            My Details
          </li>

          {userData.verifiedStatus ? (
            <li
              className={activeTab === "verified" ? "active" : ""}
              onClick={() => {
                setActiveTab("verified");
                setMenuOpen(false);
              }}
            >
              Account Verified
            </li>
          ) : (
            <li
              className={activeTab === "verifyMail" ? "active" : ""}
              onClick={() => {
                setActiveTab("verifyMail");
                setMenuOpen(false);
              }}
            >
              Verify Mail
            </li>
          )}

          <li
            className={activeTab === "logout" ? "active" : ""}
            onClick={logout}
          >
            Logout
          </li>

          <Link to="/contact" className="help">
            Help ⓘ
          </Link>
        </ul>
      </aside>

      <main className="dashboard-main">
        {activeTab === "home" && (
          <div className="home-section">
            <PremiumBanner />
            <PerformanceMetrics />
            <RecommendedCourses />
          </div>
        )}

        {activeTab === "courses" && (
          <div className="page-section">
            <h2>My Courses</h2>
            <p>Your enrolled courses appear here.</p>
          </div>
        )}

        {activeTab === "assignments" && (
          <div className="page-section">
            <h2>My Assignments</h2>
            <p>Track and complete your assignments.</p>
          </div>
        )}

        {activeTab === "hackathons" && (
          <div className="page-section">
            <h2>My Hackathons</h2>
            <p>Your hackathon participation shows here.</p>
          </div>
        )}

        {activeTab === "details" && (
          <div className="page-section">
            <h2>My Details</h2>
            <p>Manage your account and profile info.</p>
          </div>
        )}

        {activeTab === "verifyMail" && (
          <div>
            <h1>Click Send Otp To Verify Your Account</h1>
            <button className="submitBtn" onClick={sendVerificationOtp}>
              Send Otp
            </button>
          </div>
        )}

        {activeTab === "verified" && (
          <div>
            <h1>Your Account is Verified</h1>
          </div>
        )}
      </main>
    </div>
  );
}
