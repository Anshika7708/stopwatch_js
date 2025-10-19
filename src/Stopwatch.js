import React, { useState, useRef } from "react";
import "./Stopwatch.css";

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const intervalRef = useRef(null);

  const start = () => {
    if (intervalRef.current !== null) return;
    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  const stop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setTime(0);
  };

  const formatTime = () => {
    const minutes = String(Math.floor(time / 60)).padStart(2, "0");
    const seconds = String(time % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <div className={`stopwatch-container ${darkMode ? "dark" : "light"}`}>
      <div className="toggle-container">
        <label className="switch">
          <input type="checkbox" onChange={() => setDarkMode(!darkMode)} />
          <span className="slider round"></span>
        </label>
        <span className="mode-label">{darkMode ? "🌙 Dark" : "☀️ Light"}</span>
      </div>

      <h1 className="stopwatch-title">⏱ Stopwatch</h1>
      <div className="stopwatch-time">{formatTime()}</div>

      <div className="stopwatch-buttons">
        <button onClick={start} className="btn start">Start</button>
        <button onClick={stop} className="btn stop">Stop</button>
        <button onClick={reset} className="btn reset">Reset</button>
      </div>
    </div>
  );
};

export default Stopwatch;
