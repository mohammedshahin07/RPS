import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const choices = ["rock", "paper", "scissors"];
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [resultColor, setResultColor] = useState("neutral"); 

 
  useEffect(() => {
    const savedPlayer = localStorage.getItem("playerScore");
    const savedComputer = localStorage.getItem("computerScore");
    if (savedPlayer) setPlayerScore(parseInt(savedPlayer));
    if (savedComputer) setComputerScore(parseInt(savedComputer));
  }, []);

 
  useEffect(() => {
    localStorage.setItem("playerScore", playerScore);
    localStorage.setItem("computerScore", computerScore);
  }, [playerScore, computerScore]);

  const determineWinner = (player, computer) => {
    if (player === computer) {
      setResultColor("tie");
      return "It's a Tie!";
    }
    if (
      (player === "rock" && computer === "scissors") ||
      (player === "paper" && computer === "rock") ||
      (player === "scissors" && computer === "paper")
    ) {
      setPlayerScore((prev) => prev + 1);
      setResultColor("win");
      return "You Win!";
    } else {
      setComputerScore((prev) => prev + 1);
      setResultColor("lose");
      return "You Lose!";
    }
  };

  const handleChoice = (choice) => {
    const computer = choices[Math.floor(Math.random() * 3)];
    setPlayerChoice(choice);
    setComputerChoice(computer);
    const gameResult = determineWinner(choice, computer);
    setResult(gameResult);
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult("");
    setPlayerScore(0);
    setComputerScore(0);
    setResultColor("neutral");
    localStorage.clear();
  };

  return (
    <div className="container">
      {/* Background Video */}
      <video autoPlay loop muted className="bg-video">
        <source
          src="https://cdn.pixabay.com/video/2019/08/14/26041-355469036_tiny.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      <h1 className="title">Rock Paper Scissors</h1>

      <div className="scoreboard">
        <div className="score">
          <h2>Player</h2>
          <p>{playerScore}</p>
        </div>
        <div className="score">
          <h2>Computer</h2>
          <p>{computerScore}</p>
        </div>
      </div>

      <h2 className={`result ${resultColor}`}>{result || "Make Your Move"}</h2>

      <div className="choices">
        {choices.map((choice) => (
          <button
            key={choice}
            onClick={() => handleChoice(choice)}
            className="choice-btn"
          >
            {choice.toUpperCase()}
          </button>
        ))}
      </div>

      {playerChoice && computerChoice && (
        <div className="info">
          <span className={`player ${resultColor}`}>
            You: {playerChoice.toUpperCase()}
          </span>
          <span className={`computer ${resultColor}`}>
            Computer: {computerChoice.toUpperCase()}
          </span>
        </div>
      )}

      <button onClick={resetGame} className="reset-btn">
        Reset Game
      </button>
    </div>
  );
}

export default App;
