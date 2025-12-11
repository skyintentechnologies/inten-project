import React, {useEffect} from "react";
import "../styles/courses.css";
import { Link } from "react-router-dom";
import courseHero from "../assets/course-hero.svg";
import courseImg1 from "../assets/course1.webp";
import courseImg2 from "../assets/course2.webp";
import courseImg3 from "../assets/course3.webp";
import courseImg4 from "../assets/course4.webp";
import courseImg5 from "../assets/course5.webp";
import courseImg6 from "../assets/course6.webp";
import courseImg7 from "../assets/course7.webp";
import courseImg8 from "../assets/course8.webp";
import courseImg9 from "../assets/course9.webp";
import courseImg10 from "../assets/course10.webp";
import courseImg11 from "../assets/course11.webp";

function Courses() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleScroll = () => {
    const section = document.querySelector(".top-courses");
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 70,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <section className="courses-page">
        <div className="courses-content">
          <h1>
            Education That <br />
            <span>Moves With You —</span> <br />
            Anytime, Anywhere.
          </h1>

          <p>
            Learn from anywhere, anytime — with expert-led courses, flexible
            schedules, and global access.
          </p>

          <button className="courses-btn" onClick={handleScroll}>
            Start Learning Now
          </button>
        </div>

        <div className="courses-image float-node">
          <img src={courseHero} alt="Online Learning" />
        </div>
      </section>

      {/* --- TopCourses Section --- */}
      <section className="top-courses">
        <h2>Our Top Courses for You</h2>
        <p className="top-subtext">
          Skill up and achieve your career goals with our most popular programs.
        </p>

        <div className="course-section-grid">
          <div className="course-section-card">
            <img src={courseImg2} alt="Data Analyst" loading="lazy" />
            <div className="course-section-info">
              <h4>Data Analyst</h4>
              <div className="course-rating">
                <span className="rating">⭐ 4.5 (133)</span>
              </div>
              <div className="course-section-footer">
                <span className="course-price">699.00 INR</span>
                <Link to="/course/dataanalyst" className="enroll-btn">
                  Know More
                </Link>
              </div>
            </div>
          </div>

          <div className="course-section-card">
            <img src={courseImg3} alt="AI Robotics" loading="lazy" />
            <div className="course-section-info">
              <h4>AI Robotics</h4>
              <div className="course-rating">
                <span className="rating">⭐ 4.5 (133)</span>
              </div>
              <div className="course-section-footer">
                <span className="course-price">649.00 INR</span>
                <Link to="/course/airobotics" className="enroll-btn">
                  Know More
                </Link>
              </div>
            </div>
          </div>

          <div className="course-section-card">
            <img
              src={courseImg1}
              alt="Web Development Bootcamp"
              loading="lazy"
            />
            <div className="course-section-info">
              <h4>Full-Stack Web Development Bootcamp</h4>
              <div className="course-rating">
                <span className="rating">⭐ 4.5 (133)</span>
              </div>
              <div className="course-section-footer">
                <span className="course-price">599.00 INR</span>
                <Link to="/course/fullstack" className="enroll-btn">
                  Know More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- OurAll Courses Section --- */}
      <section className="our-courses">
        <h2>Our All Courses</h2>
        <p className="our-subtext">
          Discover your potential and unlock new career opportunities.
        </p>

        <div className="course-section-grid">
          <div className="course-section-card">
            <img src={courseImg7} alt="Devops" loading="lazy" />
            <div className="course-section-info">
              <h4>Devops</h4>
              <div className="course-rating">
                <span className="rating">⭐ 4.5 (133)</span>
              </div>
              <div className="course-section-footer">
                <span className="course-price">699.00 INR</span>
                {/* <button className="enroll-btn">Enroll Now</button> */}
                <Link to="/course/devops" className="enroll-btn">
                  Know More
                </Link>
              </div>
            </div>
          </div>

          <div className="course-section-card">
            <img src={courseImg8} alt="Cloud computing" loading="lazy" />
            <div className="course-section-info">
              <h4>Cloud Computing</h4>
              <div className="course-rating">
                <span className="rating">⭐ 4.5 (133)</span>
              </div>
              <div className="course-section-footer">
                <span className="course-price">649.00 INR</span>
                <Link to="/course/cloudcomputing" className="enroll-btn">
                  Know More
                </Link>
              </div>
            </div>
          </div>

          <div className="course-section-card">
            <img
              src={courseImg9}
              alt="Start up entrepreneurship"
              loading="lazy"
            />
            <div className="course-section-info">
              <h4>StartUp Entrepreneurship</h4>
              <div className="course-rating">
                <span className="rating">⭐ 4.5 (133)</span>
              </div>
              <div className="course-section-footer">
                <span className="course-price">599.00 INR</span>
                <Link to="/course/startup" className="enroll-btn">
                  Know More
                </Link>
              </div>
            </div>
          </div>

          <div className="course-section-card">
            <img src={courseImg10} alt="Java Programming" loading="lazy" />
            <div className="course-section-info">
              <h4>Java Programming</h4>
              <div className="course-rating">
                <span className="rating">⭐ 4.5 (133)</span>
              </div>
              <div className="course-section-footer">
                <span className="course-price">599.00 INR</span>
                <Link to="/course/java" className="enroll-btn">
                  Know More
                </Link>
              </div>
            </div>
          </div>

          <div className="course-section-card">
            <img src={courseImg2} alt="Data Analyst" loading="lazy" />
            <div className="course-section-info">
              <h4>Data Analyst</h4>
              <div className="course-rating">
                <span className="rating">⭐ 4.5 (133)</span>
              </div>
              <div className="course-section-footer">
                <span className="course-price">699.00 INR</span>
                <Link to="/course/dataanalyst" className="enroll-btn">
                  Know More
                </Link>
              </div>
            </div>
          </div>

          <div className="course-section-card">
            <img src={courseImg3} alt="AI Robotics" loading="lazy" />
            <div className="course-section-info">
              <h4>AI Robotics</h4>
              <div className="course-rating">
                <span className="rating">⭐ 4.5 (133)</span>
              </div>
              <div className="course-section-footer">
                <span className="course-price">649.00 INR</span>
                <Link to="/course/airobotics" className="enroll-btn">
                  Know More
                </Link>
              </div>
            </div>
          </div>

          <div className="course-section-card">
            <img src={courseImg11} alt="Python Programming" loading="lazy" />
            <div className="course-section-info">
              <h4>Python Programming</h4>
              <div className="course-rating">
                <span className="rating">⭐ 4.5 (133)</span>
              </div>
              <div className="course-section-footer">
                <span className="course-price">599.00 INR</span>
                <Link to="/course/python" className="enroll-btn">
                  Know More
                </Link>
              </div>
            </div>
          </div>

          <div className="course-section-card">
            <img
              src={courseImg1}
              alt="Web Development Bootcamp"
              loading="lazy"
            />
            <div className="course-section-info">
              <h4>Full-Stack Web Development Bootcamp</h4>
              <div className="course-rating">
                <span className="rating">⭐ 4.5 (133)</span>
              </div>
              <div className="course-section-footer">
                <span className="course-price">599.00 INR</span>
                <Link to="/course/fullstack" className="enroll-btn">
                  Know More
                </Link>
              </div>
            </div>
          </div>

          <div className="course-section-card">
            <img src={courseImg4} alt="Cyber Security" loading="lazy" />
            <div className="course-section-info">
              <h4>Cyber Security</h4>
              <div className="course-rating">
                <span className="rating">⭐ 4.5 (133)</span>
              </div>
              <div className="course-section-footer">
                <span className="course-price">599.00 INR</span>
                <Link to="/course/cybersecurity" className="enroll-btn">
                  Know More
                </Link>
              </div>
            </div>
          </div>

          <div className="course-section-card">
            <img
              src={courseImg6}
              alt="Backend Development Bootcamp"
              loading="lazy"
            />
            <div className="course-section-info">
              <h4>Backend Development Bootcamp</h4>
              <div className="course-rating">
                <span className="rating">⭐ 4.5 (133)</span>
              </div>
              <div className="course-section-footer">
                <span className="course-price">599.00 INR</span>
                <Link to="/course/backend" className="enroll-btn">
                  Know More
                </Link>
              </div>
            </div>
          </div>

          <div className="course-section-card">
            <img src={courseImg5} alt="Digital Marketing" loading="lazy" />
            <div className="course-section-info">
              <h4>Digital Marketing</h4>
              <div className="course-rating">
                <span className="rating">⭐ 4.5 (133)</span>
              </div>
              <div className="course-section-footer">
                <span className="course-price">599.00 INR</span>
                <Link to="/course/marketing" className="enroll-btn">
                  Know More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Courses;
