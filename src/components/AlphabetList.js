import React from "react";
import "../App.css";

function AlphabetList({ onLetterClick }) {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  return (
    <div className="alphabet">
      {letters.map((letter) => (
        <button
          key={letter}
          onClick={() => onLetterClick(letter)}
          className="letter-btn"
        >
          {letter}
        </button>
      ))}
    </div>
  );
}

export default AlphabetList;
