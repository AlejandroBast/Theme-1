"use client";
import { useState } from "react";

export default function SettingsPage() {
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("English");
  const [accent, setAccent] = useState("#6C63FF");
  const [reduceMotion, setReduceMotion] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);
  const [highQuality, setHighQuality] = useState(false);

  const accentColors = [
    "#FF6B6B",
    "#FFD93D",
    "#6BCB77",
    "#6C63FF",
    "#F065C5",
  ];

  return (
    <div className="container">
      <div className="card">
        <h2>Appearance</h2>
        <p className="subtitle">
          Set or customize your preferences for the system
        </p>

        {/* Language */}
        <div className="section">
          <div>
            <h4>Language</h4>
            <p>Select the language of the platform</p>
          </div>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>English</option>
            <option>Spanish</option>
          </select>
        </div>

        {/* Theme */}
        <div className="section column">
          <div>
            <h4>Interface theme</h4>
            <p>Customize your application appearance</p>
          </div>

          <div className="theme-options">
            {["auto", "light", "dark"].map((item) => (
              <div
                key={item}
                className={`theme-card ${
                  theme === item ? "active" : ""
                }`}
                onClick={() => setTheme(item)}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Accent */}
        <div className="section column">
          <div>
            <h4>Accent color</h4>
            <p>Pick your platform's main color</p>
          </div>
          <div className="colors">
            {accentColors.map((color) => (
              <div
                key={color}
                className={`color ${
                  accent === color ? "selected" : ""
                }`}
                style={{ background: color }}
                onClick={() => setAccent(color)}
              />
            ))}
          </div>
        </div>

        {/* Switches */}
        <div className="toggle">
          <span>Reduce motion</span>
          <input
            type="checkbox"
            checked={reduceMotion}
            onChange={() => setReduceMotion(!reduceMotion)}
          />
        </div>

        <div className="toggle">
          <span>Auto play</span>
          <input
            type="checkbox"
            checked={autoPlay}
            onChange={() => setAutoPlay(!autoPlay)}
          />
        </div>

        <div className="toggle">
          <span>High quality photo</span>
          <input
            type="checkbox"
            checked={highQuality}
            onChange={() => setHighQuality(!highQuality)}
          />
        </div>

        {/* Buttons */}
        <div className="buttons">
          <button className="cancel">Cancel</button>
          <button
            className="save"
            style={{ background: accent }}
          >
            Save Preferences
          </button>
        </div>
      </div>

      {/* CSS */}
      <style jsx>{`
        .container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f5f6fa;
          padding: 20px;
        }

        .card {
          width: 100%;
          max-width: 600px;
          background: white;
          padding: 30px;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }

        h2 {
          margin-bottom: 5px;
        }

        .subtitle {
          color: #888;
          margin-bottom: 25px;
        }

        .section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
          gap: 15px;
        }

        .section.column {
          flex-direction: column;
          align-items: flex-start;
        }

        select {
          padding: 8px 12px;
          border-radius: 8px;
          border: 1px solid #ddd;
        }

        .theme-options {
          display: flex;
          gap: 15px;
          width: 100%;
          margin-top: 10px;
          flex-wrap: wrap;
        }

        .theme-card {
          flex: 1;
          min-width: 80px;
          padding: 15px;
          text-align: center;
          border-radius: 12px;
          border: 2px solid #eee;
          cursor: pointer;
          transition: 0.2s;
          text-transform: capitalize;
        }

        .theme-card.active {
          border-color: ${accent};
          font-weight: bold;
        }

        .colors {
          display: flex;
          gap: 15px;
          margin-top: 10px;
        }

        .color {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          cursor: pointer;
          border: 3px solid transparent;
        }

        .color.selected {
          border-color: #000;
        }

        .toggle {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .buttons {
          display: flex;
          justify-content: flex-end;
          gap: 15px;
          margin-top: 20px;
          flex-wrap: wrap;
        }

        .cancel {
          padding: 10px 20px;
          border-radius: 8px;
          border: 1px solid #ccc;
          background: white;
          cursor: pointer;
        }

        .save {
          padding: 10px 20px;
          border-radius: 8px;
          border: none;
          color: white;
          cursor: pointer;
        }

        /* 📱 Responsive */
        @media (max-width: 600px) {
          .card {
            padding: 20px;
          }

          .section {
            flex-direction: column;
            align-items: flex-start;
          }

          .buttons {
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}