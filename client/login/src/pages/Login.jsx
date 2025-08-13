import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({ email: "", password: "" });
  const [darkMode, setDarkMode] = useState(false);

  const loginUser = async (e) => {
    e.preventDefault();
    const { email, password } = data;

    try {
      const res = await axios.post("http://localhost:8000/auth/login", {
        email,
        password,
      });

      if (res.data.error) {
        toast.error(res.data.error);
      } else {
        toast.success("Login successful!");
        setData({ email: "", password: "" });
        navigate("/");
      }
    } catch (error) {
      console.error("Login error:", error);

      if (error.response) {
        toast.error(error.response.data?.error || `Server Error: ${error.response.status}`);
      } else if (error.request) {
        toast.error("No response from server. Check if backend is running.");
      } else {
        toast.error(`Error: ${error.message}`);
      }
    }
  };

  // Add/remove dark class on body for global styles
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
        /* Reset */
        * {
          box-sizing: border-box;
        }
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

        .login-container {
          max-width: 400px;
          margin: 6rem auto;
          background: #ffffffcc;
          padding: 2.5rem 3rem;
          border-radius: 12px;
          box-shadow: 0 6px 15px rgba(0, 75, 150, 0.2);
          transition: background 0.3s, color 0.3s;
        }
        body.dark .login-container {
          background: #1c2a50cc;
          box-shadow: 0 6px 15px rgba(153, 204, 255, 0.3);
        }

        h2 {
          margin-bottom: 1.8rem;
          text-align: center;
          font-weight: 700;
          letter-spacing: 0.1em;
        }

        label {
          display: block;
          margin-bottom: 0.4rem;
          font-weight: 600;
          font-size: 0.95rem;
        }

        input[type="email"],
        input[type="password"] {
          width: 100%;
          padding: 0.6rem 0.9rem;
          font-size: 1rem;
          border: 2px solid #0099ff;
          border-radius: 8px;
          margin-bottom: 1.4rem;
          outline-offset: 2px;
          transition: border-color 0.3s;
          background: #f0f8ff;
          color: #004a99;
        }
        input[type="email"]:focus,
        input[type="password"]:focus {
          border-color: #005ce6;
          background: #e6f0ff;
        }
        body.dark input[type="email"],
        body.dark input[type="password"] {
          background: #274975;
          color: #cce6ff;
          border-color: #3399ff;
        }
        body.dark input[type="email"]:focus,
        body.dark input[type="password"]:focus {
          border-color: #99ccff;
          background: #1a365d;
        }

        button {
          width: 100%;
          padding: 0.75rem 0;
          background-color: #007acc;
          border: none;
          border-radius: 8px;
          color: white;
          font-weight: 700;
          font-size: 1.1rem;
          cursor: pointer;
          transition: background-color 0.3s;
        }
        button:hover {
          background-color: #005ea3;
        }
        body.dark button {
          background-color: #3399ff;
          color: #003d66;
        }
        body.dark button:hover {
          background-color: #80bfff;
        }

        .toggle-container {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          user-select: none;
          gap: 0.6rem;
          color: #004a99;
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
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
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

      <div className="login-container">
        <h2>Login</h2>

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

        <form onSubmit={loginUser}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={data.password}
            onChange={(e) => setData({ ...data, password: e.target.value })}
            required
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </>
  );
};

export default Login;
