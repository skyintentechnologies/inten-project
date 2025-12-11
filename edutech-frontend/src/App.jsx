import React, { Suspense, lazy } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FAQs from "./components/FAQs";
import Community from "./components/Community";
import "./index.css";
import { ToastContainer } from "react-toastify";

// Exam pages
import ExamInstructions from "./pages/HackathonExam/ExamInstructions";
import ExamInterface from "./pages/HackathonExam/ExamInterface";
import ExamInterfaceCode from "./pages/HackathonExam/ExamInterfaceCode";


// Existing Pages
const HomePage = lazy(() => import("./pages/HomePage"));
const Courses = lazy(() => import("./pages/Courses"));
const Hackathons = lazy(() => import("./pages/Hackathons"));
const Contact = lazy(() => import("./pages/Contact"));
const About = lazy(() => import("./pages/About"));
const LoginSignup = lazy(() => import("./components/LoginSignup"));
const StudentDashboard = lazy(() =>
  import("./pages/Dashboard/StudentDashboard")
);
const AdminDashboard = lazy(() => import("./pages/Dashboard/AdminDashboard"));
const Payment = lazy(() => import("./components/Payment"));
const ForgetPassword = lazy(() => import("./components/ForgetPassword"));
const VerifyMail = lazy(() => import("./components/VerifyMail"));

// Course Cards
const AIRobotics = lazy(() => import("./courseCards/AIRobotics"));
const Backend = lazy(() => import("./courseCards/Backend"));
const CloudComputing = lazy(() => import("./courseCards/CloudComputing"));
const CyberSecurity = lazy(() => import("./courseCards/CyberSecurity"));
const DataAnalyst = lazy(() => import("./courseCards/DataAnalyst"));
const Devops = lazy(() => import("./courseCards/Devops"));
const Frontend = lazy(() => import("./courseCards/Frontend"));
const FullStack = lazy(() => import("./courseCards/FullStack"));
const Java = lazy(() => import("./courseCards/Java"));
const Marketing = lazy(() => import("./courseCards/Marketing"));
const Python = lazy(() => import("./courseCards/Python"));
const StartUp = lazy(() => import("./courseCards/StartUp"));

// Hackathon Cards
const AIInnovation = lazy(() => import("./hackathonCards/AIInnovation"));
const CodeClash = lazy(() => import("./hackathonCards/CodeClash"));
const DataScience = lazy(() => import("./hackathonCards/DataScience"));
const FrontendSprint = lazy(() => import("./hackathonCards/FrontendSprint"));
const MobileApp = lazy(() => import("./hackathonCards/MobileApp"));
const UIUX = lazy(() => import("./hackathonCards/UIUX"));
const WebDev = lazy(() => import("./hackathonCards/WebDev"));

function App() {
  const location = useLocation();
  const hideLayout =
    location.pathname === "/login" ||
    location.pathname.startsWith("/payment") ||
    location.pathname.startsWith("/HackathonExam/ExamInstructions") ||
    location.pathname.startsWith("/HackathonExam/ExamInterface") ||
    location.pathname.startsWith("/HackathonExam/ExamInterfaceCode");

  return (
    <div className="app-container">
      <ToastContainer />
      {!hideLayout && <Navbar />}

      <Suspense fallback={<div className="page-loader">Loading...</div>}>
        <main>
          <Routes>
            {/* --- Main Pages --- */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/hackathons" element={<Hackathons />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<LoginSignup />} />
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />

            {/* --- Course Pages --- */}
            <Route path="/course/airobotics" element={<AIRobotics />} />
            <Route path="/course/backend" element={<Backend />} />
            <Route path="/course/cloudcomputing" element={<CloudComputing />} />
            <Route path="/course/cybersecurity" element={<CyberSecurity />} />
            <Route path="/course/dataanalyst" element={<DataAnalyst />} />
            <Route path="/course/devops" element={<Devops />} />
            <Route path="/course/frontend" element={<Frontend />} />
            <Route path="/course/fullstack" element={<FullStack />} />
            <Route path="/course/java" element={<Java />} />
            <Route path="/course/marketing" element={<Marketing />} />
            <Route path="/course/python" element={<Python />} />
            <Route path="/course/startup" element={<StartUp />} />

            <Route path="/payment" element={<Payment />} />
            <Route path="/forgetPassword" element={<ForgetPassword />} />
            <Route path="/verifyMail" element={<VerifyMail />} />

            {/* --- Hackathon Pages --- */}
            <Route path="hackathon/aiinnovation" element={<AIInnovation />} />
            <Route path="hackathon/codeclash" element={<CodeClash />} />
            <Route path="hackathon/datascience" element={<DataScience />} />
            <Route
              path="hackathon/frontendsprint"
              element={<FrontendSprint />}
            />
            <Route path="hackathon/mobileapp" element={<MobileApp />} />
            <Route path="hackathon/uiux" element={<UIUX />} />
            <Route path="hackathon/webdev" element={<WebDev />} />

            <Route
              path="/HackathonExam/ExamInstructions"
              element={<ExamInstructions />}
            />
            <Route
              path="/HackathonExam/ExamInterface"
              element={<ExamInterface />}
            />
            <Route
              path="/HackathonExam/ExamInterfaceCode"
              element={<ExamInterfaceCode />}
            />

            <Route path="/FAQs" element={<FAQs />} />
            <Route path="/community" element={<Community />} />

          </Routes>
        </main>
      </Suspense>

      {!hideLayout && !location.pathname.startsWith("/dashboard") && <Footer />}
    </div>
  );
}

export default App;
