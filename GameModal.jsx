import React from "react";

export default function GameModal({ status, solution, onRestart }) {
  if (status === "IN_PROGRESS") return null;

  const won = status === "WON";

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{won ? "You Won!" : "Game Over"}</h2>
        <p>{won ? "Congratulations! You found the word." : "The correct word was:"}</p>
        <h2 className="solution">{solution}</h2>
        <button className="restart-button" onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  );
}