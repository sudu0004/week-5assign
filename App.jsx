import { useState, useEffect, useMemo, useCallback } from "react";
import Gameboard from "./components/Gameboard";
import Keyboard from "./components/Keyboard";
import GameModal from "./components/GameModal";
import { getRandomWord } from "./words";
import { evaluateGuess, getKeyboardStatuses } from "./gameLogic";
import "./styles.css";

function App() {
  const [solutionWord, setSolutionWord] = useState(getRandomWord);
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [results, setResults] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [message, setMessage] = useState("");

  // Calculate keyboard colors
  const keyboardStatuses = useMemo(() => {
    return getKeyboardStatuses(pastGuesses, solutionWord);
  }, [pastGuesses, solutionWord]);

  // Clear toast messages
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  // Central handler for both physical and virtual keys
  const handleKeyPress = useCallback((key) => {
    if (gameStatus !== "IN_PROGRESS") return;

    if (key === "ENTER") {
      if (currentGuess.length !== 5) {
        setMessage("Not enough letters");
        return;
      }

      const newResult = evaluateGuess(currentGuess, solutionWord);
      const updatedGuesses = [...pastGuesses, currentGuess];
      const updatedResults = [...results, newResult];
      
      setPastGuesses(updatedGuesses);
      setResults(updatedResults);
      setCurrentGuess("");

      if (currentGuess === solutionWord) {
        setGameStatus("WON");
      } else if (updatedGuesses.length === 6) {
        setGameStatus("LOST");
      }
    } else if (key === "BACKSPACE") {
      setCurrentGuess((prev) => prev.slice(0, -1));
    } else if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((prev) => prev + key);
    }
  }, [currentGuess, gameStatus, pastGuesses, results, solutionWord]);

  // Listen for physical keyboard
  useEffect(() => {
    const handlePhysicalKeyDown = (event) => {
      const key = event.key.toUpperCase();
      if (key === "ENTER" || key === "BACKSPACE" || /^[A-Z]$/.test(key)) {
        if (key === "ENTER") event.preventDefault(); 
        handleKeyPress(key);
      }
    };

    window.addEventListener("keydown", handlePhysicalKeyDown);
    return () => window.removeEventListener("keydown", handlePhysicalKeyDown);
  }, [handleKeyPress]);

  const restartGame = () => {
    setSolutionWord(getRandomWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setResults([]);
    setGameStatus("IN_PROGRESS");
    setMessage("");
  };

  return (
    <div className="app">
      <header>
        <h1>WORDLE</h1>
        <button className="new-game" onClick={restartGame}>New Game</button>
      </header>

      {message && <div className="message-toast">{message}</div>}

      <Gameboard 
        pastGuesses={pastGuesses} 
        currentGuess={currentGuess} 
        results={results} 
      />

      <Keyboard 
        onKey={handleKeyPress} 
        statuses={keyboardStatuses} 
      />

      <GameModal 
        status={gameStatus} 
        solution={solutionWord} 
        onRestart={restartGame} 
      />
    </div>
  );
}

export default App;