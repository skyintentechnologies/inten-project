import React, { useEffect, useState, useRef } from "react";
import "../../styles/examInterface.css";


export default function ExamInterface() {
  const DEFAULT_MINUTES = 15;

  const questions = Array.from({ length: 17 }).map((_, i) => ({
    id: i + 1,
    text: `Question ${i + 1}: This is a placeholder question text. Replace with real content.`,
    options: [
      `Option A for question ${i + 1}`,
      `Option B for question ${i + 1}`,
      `Option C for question ${i + 1}`,
      `Option D for question ${i + 1}`,
    ],
  }));

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(DEFAULT_MINUTES * 60);

  const timerRef = useRef(null);

  // TIMER
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) return 0;
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function selectOption(idx) {
    const copy = [...answers];
    copy[current] = idx;
    setAnswers(copy);
  }

  function goNext() {
    if (current < questions.length - 1) setCurrent(current + 1);
  }

  function goPrev() {
    if (current > 0) setCurrent(current - 1);
  }

  function goToNextSection() {
    window.location.href = "/HackathonExam/ExamInterfaceCode";
  }

  return (
    <div className="exam-root">
      <header className="topbar">
        <div className="title">Skyinten Hackathons</div>

        <div className="center-header">
          <div className="section-row">
            <div className="section-label">SECTION 1:</div>

            <div className="boxes">
              {questions.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => setCurrent(idx)}
                  className={`num-box ${
                    idx === current ? "active" : ""
                  } ${answers[idx] !== null ? "answered" : ""}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="timer">Timer: {formatTime(timeLeft)}</div>
      </header>

      <main className="content">
        <section className="left">
          <h3>Question {questions[current].id}:</h3>
          <p className="question-text">{questions[current].text}</p>
        </section>

        <aside className="right">
          <h4>Options :</h4>

          <div className="options">
            {questions[current].options.map((opt, idx) => (
              <label
                key={idx}
                className={`option ${
                  answers[current] === idx ? "selected" : ""
                }`}
              >
                <input
                  type="radio"
                  checked={answers[current] === idx}
                  onChange={() => selectOption(idx)}
                />
                <span>{String.fromCharCode(65 + idx)}.</span>
                <span>{opt}</span>
              </label>
            ))}
          </div>

          <div className="controls">
            {current > 0 && (
              <button className="control-btn" onClick={goPrev}>
                Previous question
              </button>
            )}

            {current < questions.length - 1 && (
              <button
                className="control-btn"
                onClick={goNext}
                disabled={answers[current] === null}
              >
                Next question
              </button>
            )}

            {current === questions.length - 1 && (
              <button
                className="control-btn"
                onClick={goToNextSection}
                disabled={answers[current] === null}
              >
                Next Section
              </button>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
}
