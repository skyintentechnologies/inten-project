import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./coursePageStyles.css";

export default function Devops() {
  const navigate = useNavigate();
    const handleEnroll = () => {
    navigate("/payment", {
      state: {
        courseName: "DevOps",
        price: 699
      }
    });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="coursepage-layout">
      {/* --- Hero Section --- */}
      <section className="coursepage-hero">
        <h1 className="coursepage-title">DevOps Engineering Bootcamp</h1>
        <p className="coursepage-sub">
          Learn CI/CD pipelines, cloud automation, containers, Kubernetes,
          monitoring, and modern DevOps workflows.
        </p>
        <button className="coursepage-enroll-btn" onClick={handleEnroll}>Enroll Now</button>
        {/* --- stats Section --- */}
        <div className="coursepage-stats">
          <div className="coursepage-stat-item">
            <span className="coursepage-stat-main">4.7 ★</span>
            <span className="coursepage-stat-sub">170+ reviews</span>
          </div>
          <div className="coursepage-stat-item">
            <span className="coursepage-stat-main">3 months</span>
            <span className="coursepage-stat-sub">Intermediate</span>
          </div>
          <div className="coursepage-stat-item">
            <span className="coursepage-stat-main">Real DevOps Projects</span>
            <span className="coursepage-stat-sub">CI/CD + Kubernetes</span>
          </div>
        </div>
      </section>

      {/* --- What you'll learn  --- */}
      <section className="coursepage-section">
        <h2 className="coursepage-heading">What you'll learn</h2>

        <ul className="coursepage-list">
          <li>
            Build CI/CD pipelines using Jenkins, GitHub Actions, or GitLab CI.
          </li>
          <li>Work with Docker containers and Kubernetes orchestration.</li>
          <li>Automate cloud infrastructure using Terraform and Ansible.</li>
          <li>
            Monitor systems using Prometheus, Grafana, and cloud monitoring
            tools.
          </li>
          <li>Manage Linux servers, networking, and shell scripting.</li>
          <li>
            Implement DevOps culture, workflows, and deployment strategies.
          </li>
        </ul>
      </section>

      {/* --- Skills Section --- */}
      <section className="coursepage-section">
        <h2 className="coursepage-heading">Skills you'll gain</h2>

        <div className="coursepage-skills">
          {[
            "DevOps",
            "CI/CD",
            "Linux",
            "Docker",
            "Kubernetes",
            "Terraform",
            "Ansible",
            "GitHub Actions",
            "Prometheus",
            "Grafana",
            "Cloud Automation",
            "Shell Scripting",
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
          This DevOps Engineering Bootcamp trains you in automation, CI/CD,
          cloud deployment, and container orchestration. You will learn how to
          build reliable pipelines, manage cloud infrastructure, and deploy
          applications at scale using the same tools used by top tech companies.
        </p>

        <div className="coursepage-columns">
          <ul>
            <li>Linux Administration</li>
            <li>Shell Scripting</li>
            <li>Git & Version Control</li>
            <li>CI/CD Pipeline Setup</li>
            <li>GitHub Actions</li>
            <li>Docker Containers</li>
          </ul>

          <ul>
            <li>Kubernetes Clusters</li>
            <li>Cloud Deployments</li>
            <li>Networking Basics</li>
            <li>Monitoring Tools</li>
            <li>Alerting Systems</li>
            <li>Load Balancing</li>
          </ul>

          <ul>
            <li>Scaling Strategies</li>
            <li>Real DevOps Projects</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
