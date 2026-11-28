import React from "react";
import Row from "./Row";

export default function Gameboard({ pastGuesses, currentGuess, results }) {
  return (
    <div className="board">
      {Array.from({ length: 6 }).map((_, index) => {
        // Determine if this is the row currently being typed in
        const isCurrentRow = index === pastGuesses.length;
        
        return (
          <Row
            key={index}
            guess={pastGuesses[index] || (isCurrentRow ? currentGuess : "")}
            result={results[index] || []}
          />
        );
      })}
    </div>
  );
}