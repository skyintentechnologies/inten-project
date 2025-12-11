import React, { useEffect } from "react";
import "../../styles/examInterface.css";

export default function ExamInstructions() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function startExam() {
    window.location.href = "/HackathonExam/ExamInterface";
  }

  return (
    <div className="instructions-root">
      <div className="instructions-container">
        <h1>Skyinten Hackathons - Instructions</h1>

        <p>
          Please read all instructions carefully before starting the assessment.
          Once you begin, the timer will start automatically.
        </p>

        <h2>Hackathon Structure</h2>
        <ul>
          <li>Section 1 : 17 MCQs</li>
          <li>Section 2 : 3 Coding questions</li>
          <li>15 minutes for section 1</li>
          <li>30 minutes for section 2</li>
        </ul>

        <h2>Timer Rules</h2>
        <ul>
          <li>Each section has a strict time limit.</li>
          <li>The timer does not stop if you reload or switch tabs.</li>
          <li>When the timer ends, your answers will be auto-submitted.</li>
        </ul>

        <h2>System Requirements</h2>
        <ul>
          <li>Use a laptop or desktop only. Mobile devices are not allowed.</li>
          <li>Ensure a stable internet connection throughout the exam.</li>
          <li>
            Keep your system fully charged or connected to a power source.
          </li>
          <li>Use the latest version of Chrome, Firefox, or Edge.</li>
        </ul>

        <h2>Browser & Tabs</h2>
        <ul>
          <li>
            Do not refresh, close, or reload the page once the exam starts.
          </li>
          <li>Do not open new tabs during the exam.</li>
          <li>
            Leaving the exam tab may trigger automatic submission or
            disqualification.
          </li>
          <li>
            Do not use external devices like calculators, phones, smartwatches,
            or notepads unless permitted.
          </li>
        </ul>

        <h2>Navigation</h2>
        <ul>
          <li>
            Use number buttons or previous-next buttons to move between MCQs.
          </li>
          <li>Move to Section 2 only after completing Section 1.</li>
          <li>Once you move to Section 2, you cannot return to Section 1.</li>
        </ul>

        <button className="start-btn" onClick={startExam}>
          Start Exam
        </button>
      </div>
    </div>
  );
}
