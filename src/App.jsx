import React, { useState } from "react";
import {
  PenLine,
  BookOpen,
  Sparkles,
  GraduationCap,
  ClipboardCheck,
  Globe
} from "lucide-react";

function App() {
  const [language, setLanguage] = useState("English");
  const [task, setTask] = useState("Task 1.1");
  const [level, setLevel] = useState("B2");
  const [format, setFormat] = useState("Informal");
  const [topic, setTopic] = useState("");
  const [essay, setEssay] = useState("");
  const [result, setResult] = useState(false);

  const words = essay.trim()
    ? essay.trim().split(/\s+/).length
    : 0;

  const isTask2 = task === "Task 2";

  function analyzeEssay() {
    if (!topic.trim() || !essay.trim()) {
      alert("Please enter your task and essay!");
      return;
    }

    // Demo result only. Real AI analysis needs a secure backend.
    setResult(true);
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">
          <PenLine /> Wrytiva<span>.</span>
        </h2>

        <p className="menu-title">MENU</p>

        <div className="menu active">
          <BookOpen size={19} />
          Writing Practice
        </div>

        <div className="menu">
          <ClipboardCheck size={19} />
          My Progress
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">W</div>
            <div>
              <b>Writer</b>
              <small>Free Account</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <span>Workspace / Writing Practice</span>

          <div className="language">
            <Globe size={17} />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option>English</option>
              <option>Uzbek</option>
              <option>Russian</option>
            </select>
          </div>
        </header>

        <section className="hero">
          <div>
            <span className="eyebrow">
              YOUR WRITING, YOUR PROGRESS
            </span>

            <h1>Write with confidence.</h1>

            <p>
              Improve your English writing with structured
              CEFR practice and detailed feedback.
            </p>
          </div>

          <div className="hero-icon">
            <Sparkles size={55} />
          </div>
        </section>

        <div className="content">
          <section className="editor card">
            <div className="section-title">
              <BookOpen />
              <div>
                <h2>Writing Practice</h2>
                <p>Set up your writing session</p>
              </div>
            </div>

            <label>Select Task</label>

            <div className="task-buttons">
              {["Task 1.1", "Task 1.2", "Task 2"].map((item) => (
                <button
                  key={item}
                  className={task === item ? "selected" : ""}
                  onClick={() => {
                    setTask(item);
                    setFormat(item === "Task 2" ? "Opinion" : "Informal");
                    setResult(false);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="two-columns">
              <div>
                <label>
                  <GraduationCap size={16} />
                  CEFR Level
                </label>

                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                >
                  <option>B1</option>
                  <option>B2</option>
                  <option>C1</option>
                </select>
              </div>

              <div>
                <label>Writing Type</label>

                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                >
                  {isTask2 ? (
                    <>
                      <option>Opinion</option>
                      <option>Discussion</option>
                      <option>Advantages / Disadvantages</option>
                      <option>Problem / Solution</option>
                    </>
                  ) : (
                    <>
                      <option>Informal</option>
                      <option>Formal</option>
                      <option>Semi-formal</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <label>Your Exam Task or Topic</label>

            <textarea
              className="topic"
              placeholder="Paste your exam task or enter your own topic..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />

            <label>Your Essay</label>

            <textarea
              className="essay"
              placeholder="Start writing your essay here..."
              value={essay}
              onChange={(e) => {
                setEssay(e.target.value);
                setResult(false);
              }}
            />

            <div className="word-count">
              {words} words
            </div>

            <button
              className="analyze-button"
              onClick={analyzeEssay}
            >
              <Sparkles size={18} />
              Analyze My Writing
            </button>

            <p className="demo-note">
              Demo mode — AI feedback is not connected yet.
            </p>
          </section>

          <section className="feedback card">
            <div className="section-title">
              <ClipboardCheck />
              <div>
                <h2>Writing Feedback</h2>
                <p>Your writing report</p>
              </div>
            </div>

            {!result ? (
              <div className="empty">
                <Sparkles size={42} />
                <h3>Your feedback will appear here</h3>
                <p>
                  Enter your task and essay, then click
                  Analyze My Writing.
                </p>
              </div>
            ) : (
              <div className="result">
                <span className="demo-label">DEMO RESULT</span>

                <h3>Estimated Practice Score</h3>

                <div className="score">
                  {level === "B1" ? "15" : level === "B2" ? "18" : "20"}
                  <small>/25</small>
                </div>

                <div className="criteria">
                  <div>
                    <b>Grammar</b>
                    <p>Review grammar and sentence structure.</p>
                  </div>

                  <div>
                    <b>Vocabulary</b>
                    <p>Try using more precise vocabulary.</p>
                  </div>

                  <div>
                    <b>Task Achievement</b>
                    <p>Address all parts of the task.</p>
                  </div>

                  <div>
                    <b>Coherence and Cohesion</b>
                    <p>Improve connections between ideas.</p>
                  </div>

                  <div>
                    <b>Register and Style</b>
                    <p>Maintain an appropriate writing style.</p>
                  </div>
                </div>

                <p className="disclaimer">
                  This is sample feedback, not a real AI assessment
                  or official CEFR result.
                </p>
              </div>
            )}
          </section>
        </div>

        <footer>
          Wrytiva © 2026 — Writing practice platform
        </footer>
      </main>
    </div>
  );
}

export default App;