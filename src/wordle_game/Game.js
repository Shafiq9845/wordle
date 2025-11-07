import React, { useEffect, useRef, useState } from "react";
import Line from "./Line";
import "./style.css";

const Game = () => {
  const [word, setWord] = useState("");
  const [guesses, setGuesses] = useState(Array(6).fill(null));
  const [currentGuess, setCurrentGuess] = useState("");
  const [isGameOver, setIsGameOver] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  useEffect(() => {
    fetch("../filtered_words.txt")
      .then((res) => res.text())
      .then((data) => {
        const wordList = data.split("\n").map((w) => w.trim().toLowerCase());
        setWord(wordList[Math.floor(Math.random() * wordList.length)]);
      });

  }, []);

  const handleInput = (e) => {
    if (isGameOver) return;
    const value = e.target.value;

    if (value.length > 0) {
      const char = value.slice(-1);
      if (/^[a-zA-Z]$/.test(char) && currentGuess.length < 5) {
        setCurrentGuess((prev) => prev + char.toLowerCase());
      }
      e.target.value = "";
    }
  };


  const resetGame = () => {
  setGuesses(Array(6).fill(null));
  setCurrentGuess("");
  setIsGameOver(false);
  setShowAnswer(false);
  fetch("/filtered_words.txt")
    .then(res => res.text())
    .then(data => {
      const words = data.split("\n").map(w => w.trim().toLowerCase());
      setWord(words[Math.floor(Math.random() * words.length)]);
    });
};

  const handleKeyDown = (e) => {
    if (isGameOver) return;

    if (e.key === "Backspace") {
      setCurrentGuess((prev) => prev.slice(0, -1));
    }

    if (e.key === "Enter") {
      if (currentGuess.length !== 5) return;

      const newGuesses = [...guesses];
      const index = guesses.findIndex((g) => g == null);
      newGuesses[index] = currentGuess;
      setGuesses(newGuesses);
      setCurrentGuess("");

      if (currentGuess === word) {
        setIsGameOver(true);
        return;
      }
      if (index === guesses.length - 1) {
        setIsGameOver(true);
        setShowAnswer(true);
      }
    }
  };

  return (
    <div
      className="board"
      onClick={() => inputRef.current?.focus()}
      onTouchStart={() => inputRef.current?.focus()}
    >
      <input
        ref={inputRef}
        type="text"
        maxLength={1}
        onInput={handleInput}
        onKeyDown={handleKeyDown}
        autoComplete="off"
        autoCorrect="off"
        spellCheck="false"
        autoCapitalize="none"
        className="hidden-input"
      />

      {guesses.map((guess, i) => {
        const isCurrent = i === guesses.findIndex((g) => g == null);
        return (
          <Line
            key={i}
            guess={isCurrent ? currentGuess : guess ?? ""}
            isFinal={!isCurrent && guess != null}
            word={word}
          />
        );
      })}
      {(showAnswer || isGameOver) && (
          <input type="button" value="Reset" className="reset-btn" onClick={resetGame} />
      )}


      {showAnswer && (
        <div className="answer-box">
          ❌ Game Over! The correct word was <b>{word.toUpperCase()}</b>
        </div>
      )}
    </div>
  );
};

export default Game;
