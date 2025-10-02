import { useState, useEffect } from "react";
import sendokenLogo from "./assets/sendoken-logo.png";
import "./App.css";

function App() {
  const [score, setScore] = useState(0);
  const [highscore, setHighscore] = useState(
    () => Number(localStorage.getItem("highscore")) || 0
  );
  const [level, setLevel] = useState(1);

  useEffect(() => {
    // Speichere Highscore bei Änderung
    if (score > highscore) {
      setHighscore(score);
      localStorage.setItem("highscore", score);
    }
    // Level steigt alle 10 Punkte
    setLevel(Math.floor(score / 10) + 1);
  }, [score, highscore]);

  const handleClick = () => {
    setScore((prev) => prev + 1);
  };

  return (
    <div style={{ textAlign: "center", paddingTop: "40px" }}>
      <img src={sendokenLogo} className="logo" alt="Sendoken logo" />

      <h1>Sendoken Clicker</h1>

      <div className="card">
        <p>Level {level}</p>
        <button className="game-btn" onClick={handleClick}>
          Click me 🚀
        </button>
        <p>Score: {score}</p>
        <p>Highscore: {highscore}</p>
      </div>

      <p>
        Apps · Tools · Games — Clean Code, saubere Architektur & schnelle
        Entwicklung
      </p>
    </div>
  );
}

export default App;
