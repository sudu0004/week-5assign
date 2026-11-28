import React from "react";

const KEYS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"]
];

export default function Keyboard({ onKey, statuses }) {
  return (
    <div className="keyboard">
      {KEYS.map((row, rowIndex) => (
        <div className="key-row" key={rowIndex}>
          {row.map((key) => {
            const isWide = key === "ENTER" || key === "BACKSPACE";
            return (
              <button
                key={key}
                className={`key ${isWide ? "wide" : ""} ${statuses[key] || ""}`}
                onClick={() => onKey(key)}
              >
                {key === "BACKSPACE" ? "⌫" : key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}