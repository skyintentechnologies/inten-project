import React, { useState, useEffect, useRef } from "react";
import "../../styles/examInterface.css";


export default function ExamInterfaceCode() {
  const DEFAULT_MINUTES = 30;

  const codingQuestions = [
    {
      id: 1,
      title: "Coding Question 1",
      statement: "Write a function that returns the sum of two integers.",
      samples: [
        { input: "Input: a = 3, b = 5", output: "Output: 8" },
        { input: "Input: a = -2, b = 10", output: "Output: 8" },
      ],
    },
    {
      id: 2,
      title: "Coding Question 2",
      statement:
        "Write a function that checks whether a string is a palindrome.",
      samples: [
        { input: "Input: s = 'madam'", output: "Output: true" },
        { input: "Input: s = 'hello'", output: "Output: false" },
      ],
    },
    {
      id: 3,
      title: "Coding Question 3",
      statement:
        "Write a function that checks whether a number is a prime or not.",
      samples: [
        { input: "Input: x = '2'", output: "Output: true" },
        { input: "Input: y = '5'", output: "Output: false" },
      ],
    },
  ];

  const [current, setCurrent] = useState(0);
  const [code, setCode] = useState("");

  // -----------------------------
  // TIMER LOGIC - 30 MINUTES
  // -----------------------------
  const [timeLeft, setTimeLeft] = useState(DEFAULT_MINUTES * 60);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) return 0;
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  // -----------------------------

  function goNext() {
    if (current < codingQuestions.length - 1) setCurrent(current + 1);
  }

  function goPrev() {
    if (current > 0) setCurrent(current - 1);
  }

  function runCode() {
    alert("Running code... (placeholder)");
  }

  function submitCode() {
    alert("Submitting code... (placeholder)");
  }

  const q = codingQuestions[current];

  return (
    <div className="exam-root">
      <header className="topbar">
        <div className="title">Skyinten Hackathons</div>

        <div className="center-header">
          <div className="section-row">
            <div className="section-label">SECTION 2:</div>
            <div className="boxes">
              {codingQuestions.map((qst, idx) => (
                <button
                  key={qst.id}
                  onClick={() => setCurrent(idx)}
                  className={`num-box ${idx === current ? "active" : ""}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* NEW: TIMER INCLUDED */}
        <div className="timer">Time: {formatTime(timeLeft)}</div>
      </header>

      <main className="content">
        {/* LEFT SIDE */}
        <section className="left" style={{ overflowY: "auto" }}>
          <h2>{q.title}</h2>

          <p className="question-text">{q.statement}</p>

          <h3>Sample Testcases:</h3>

          {q.samples.map((s, i) => (
            <div key={i} style={{ marginBottom: "14px" }}>
              <strong>{s.input}</strong>
              <br />
              <strong>{s.output}</strong>
            </div>
          ))}
        </section>

        {/* RIGHT SIDE */}
        <aside className="right">
          <h3>Write your code:</h3>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="// Write your solution here..."
            style={{
              width: "100%",
              height: "300px",
              padding: "12px",
              borderRadius: "6px",
              border: "2px solid #ccc",
              fontSize: "16px",
              fontFamily: "monospace",
            }}
          />

          {/* Run + Submit */}
          <div className="controls">
            <button className="control-btn" onClick={runCode}>
              Run Code
            </button>

            <button className="control-btn" onClick={submitCode}>
              Submit
            </button>
          </div>

          {/* Navigation */}
          <div className="controls" style={{ marginTop: "20px" }}>
            {current > 0 && (
              <button className="control-btn" onClick={goPrev}>
                Previous Question
              </button>
            )}

            {current < codingQuestions.length - 1 && (
              <button className="control-btn" onClick={goNext}>
                Next Question
              </button>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
}
