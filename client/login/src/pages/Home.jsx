import React, { useState, useEffect } from "react";

const Home = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        body {
          margin: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background-color: #e6f0ff;
          color: #004a99;
          transition: background-color 0.3s, color 0.3s;
        }
        body.dark {
          background-color: #0a1a33;
          color: #99ccff;
        }
        .home-container {
          max-width: 900px;
          margin: 2rem auto 4rem;
          padding: 1rem 2rem;
          color: inherit;
        }
        h1 {
          text-align: center;
          font-weight: 700;
          margin-bottom: 1rem;
          letter-spacing: 0.1em;
          color: #007acc;
          transition: color 0.3s;
        }
        body.dark h1 {
          color: #80bfff;
        }
        .welcome {
          text-align: center;
          font-size: 1.2rem;
          margin-bottom: 2rem;
          font-weight: 500;
        }
        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1.5rem;
        }
        .card {
          background: #e6f0ff;
          border-radius: 12px;
          box-shadow: 0 3px 8px rgba(0, 75, 150, 0.15);
          padding: 1.5rem;
          transition: box-shadow 0.3s, background-color 0.3s, color 0.3s;
          cursor: pointer;
          color: #003d66;
        }
        .card:hover {
          box-shadow: 0 6px 15px rgba(0, 75, 150, 0.35);
          background: #cce5ff;
        }
        body.dark .card {
          background: #1c2a50cc;
          color: #cce6ff;
          box-shadow: 0 3px 8px rgba(153, 204, 255, 0.3);
        }
        body.dark .card:hover {
          box-shadow: 0 6px 15px rgba(153, 204, 255, 0.7);
          background: #274975;
        }
        .card h2 {
          margin-top: 0;
          color: #005ea3;
          transition: color 0.3s;
        }
        body.dark .card h2 {
          color: #99ccff;
        }
        .card p {
          margin-bottom: 0;
          line-height: 1.3;
        }
        .footer-note {
          text-align: center;
          margin-top: 3rem;
          color: #007acc99;
          font-size: 0.9rem;
          font-style: italic;
          transition: color 0.3s;
        }
        body.dark .footer-note {
          color: #80bfff99;
        }
        .toggle-container {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          gap: 0.6rem;
          color: #004a99;
          user-select: none;
          transition: color 0.3s;
        }
        body.dark .toggle-container {
          color: #99ccff;
        }
        .toggle-switch {
          position: relative;
          width: 46px;
          height: 24px;
        }
        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }
        .slider {
          position: absolute;
          cursor: pointer;
          top: 0; left: 0; right: 0; bottom: 0;
          background-color: #ccc;
          border-radius: 24px;
          transition: 0.4s;
        }
        .slider:before {
          position: absolute;
          content: "";
          height: 18px;
          width: 18px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          border-radius: 50%;
          transition: 0.4s;
        }
        input:checked + .slider {
          background-color: #007acc;
        }
        input:checked + .slider:before {
          transform: translateX(22px);
        }
      `}</style>

      <div className="home-container">
        <div className="toggle-container" title="Toggle Light/Dark Mode">
          <label htmlFor="modeToggle">Dark Mode</label>
          <label className="toggle-switch">
            <input
              id="modeToggle"
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            <span className="slider"></span>
          </label>
        </div>

        <h1>Welcome to Smart <b>හපන්නු</b></h1>
        <p className="welcome">Your interactive learning and management platform</p>

        <div className="dashboard-grid">
          <div className="card" onClick={() => alert("Go to Homework")}>
            <h2>Homework</h2>
            <p>Teachers can add homework per grade. Students can view and submit homework via email.</p>
          </div>

          <div className="card" onClick={() => alert("Go to Payments")}>
            <h2>Payments</h2>
            <p>Manage student payments and notify their parents by email. Students can view their payment status.</p>
          </div>

          <div className="card" onClick={() => alert("Go to Attendance")}>
            <h2>Attendance</h2>
            <p>Students can mark their attendance, and teachers can view and edit attendance records.</p>
          </div>

          <div className="card" onClick={() => alert("Go to Notes & Materials")}>
            <h2>Notes & Materials</h2>
            <p>Teachers upload notes; students access them. Some materials require payments to access.</p>
          </div>

          <div className="card" onClick={() => alert("Go to Timetable")}>
            <h2>Timetable</h2>
            <p>Teachers can add and update timetables. Students get notifications if timetable changes.</p>
          </div>

          <div className="card" onClick={() => alert("Go to Quiz")}>
            <h2>Quizzes</h2>
            <p>Teachers create quizzes. Students can take quizzes like in an LMS for practice and exams.</p>
          </div>
        </div>

        <p className="footer-note">More exciting features coming soon! Stay tuned.</p>
      </div>
    </>
  );
};

export default Home;
