import React, { useState, useEffect } from "react";

function GuessTheNumber() {
  const [randomNumber, setRandomNumber] = useState(0);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(0);

  // generate random number on mount
  useEffect(() => {
    generateRandomNumber();
  }, []);

  const generateRandomNumber = () => {
    const num = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(num);
  };

  const handleGuess = () => {
    const numGuess = Number(guess);

    // validation
    if (numGuess < 1 || numGuess > 100 || isNaN(numGuess)) {
      setMessage("Please enter a number between 1 and 100");
      return;
    }

    setAttempts((prev) => prev + 1);

    if (numGuess < randomNumber) {
      setMessage("Too low! Try again");
    } else if (numGuess > randomNumber) {
      setMessage("Too high! Try again");
    } else {
      setMessage(`Congratulations! You guessed the number in ${attempts + 1} attempts`);
    }
  };

  const resetGame = () => {
    setGuess("");
    setAttempts(0);
    setMessage("");
    generateRandomNumber();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "50px 0" }}>
      <h2>Guess the Number</h2>

      <input
        id="guess-input"
        placeholder="Enter a number between 1 and 100"
        style={{ width: "300px", padding: "5px" }}
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
      />

      <div>
        <button onClick={handleGuess}>Check Guess</button>
        <button onClick={resetGame}>Reset Game</button>
      </div>

      {/* IMPORTANT: tests look for this text */}
      {message && <p>{message}</p>}
    </div>
  );
}

export default GuessTheNumber;
