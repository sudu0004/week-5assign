// Evaluates a guess against the solution
export function evaluateGuess(guess, solution) {
  const result = Array(5).fill("absent");
  const remaining = solution.split("");
  // 1. Check for exact matches (Green)
  for (let i = 0; i < 5; i++) {
    if (guess[i] === solution[i]) {
      result[i] = "correct";
      remaining[i] = null; // Remove to avoid double counting
    }
  }
  // 2. Check for present letters (Yellow)
  for (let i = 0; i < 5; i++) {
    if (result[i] === "correct") continue;
    
    const index = remaining.indexOf(guess[i]);
    if (index !== -1) {
      result[i] = "present";
      remaining[index] = null; // Remove to avoid double counting
    }
  }
  return result;
}
// Generates the colors for the on-screen keyboard based on past guesses
export function getKeyboardStatuses(guesses, solution) {
  const priority = { absent: 1, present: 2, correct: 3 };
  const statuses = {};
  for (const guess of guesses) {
    const guessResults = evaluateGuess(guess, solution);
      for (let i = 0; i < guess.length; i++) {
      const letter = guess[i];
      const currentStatus = guessResults[i];
      // Only upgrade the color (e.g., from absent to present, or present to correct)
      if (!statuses[letter] || priority[currentStatus] > priority[statuses[letter]]) {
        statuses[letter] = currentStatus;
      }
    }
  }
  return statuses;
}