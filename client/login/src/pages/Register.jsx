import React, { useState, useEffect } from "react";
import axios from "axios";
import { Toaster, toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  const [data, setData] = useState({
    name: "",
    email: "",
    grade: "",
    password: "",
    confirmPassword: "",
  });

  const registerUser = async (e) => {
    e.preventDefault();
    const { name, email, grade, password, confirmPassword } = data;

    try {
      const response = await axios.post("http://localhost:8000/auth/register", {
        name,
        email,
        grade,
        password,
        confirmPassword,
      });

      if (response.data.error) {
        toast.error(response.data.error);
      } else {
        setData({
          name: "",
          email: "",
          grade: "",
          password: "",
          confirmPassword: "",
        });
        toast.success("Registration successful! Welcome.");
        navigate("/login");
      }
    } catch (error) {
      console.error(
        "Registration error:",
        error.response ? error.response.data : error.message
      );
      toast.error(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    }
  };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <>
      <Toaster position="bottom-right" />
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
        .form-container {
          max-width: 420px;
          margin: 5rem auto;
          background: #ffffffcc;
          padding: 2.5rem 3rem;
          border-radius: 12px;
          box-shadow: 0 6px 15px rgba(0, 75, 150, 0.2);
          transition: background 0.3s, color 0.3s;
        }
        body.dark .form-container {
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
        input {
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
        input:focus {
          border-color: #005ce6;
          background: #e6f0ff;
        }
        body.dark input {
          background: #274975;
          color: #cce6ff;
          border-color: #3399ff;
        }
        body.dark input:focus {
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

      <div className="form-container">
        <h2>Register</h2>

        <div className="toggle-container">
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

        <form onSubmit={registerUser}>
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter name"
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
            required
          />

          <label>Grade</label>
          <input
            type="text"
            placeholder="Enter Grade"
            value={data.grade}
            onChange={(e) => setData({ ...data, grade: e.target.value })}
          />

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
            minLength={6}
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm password"
            value={data.confirmPassword}
            onChange={(e) =>
              setData({ ...data, confirmPassword: e.target.value })
            }
            required
            minLength={6}
          />

          <button type="submit">Register</button>
        </form>
      </div>
    </>
  );
};

export default Register;
