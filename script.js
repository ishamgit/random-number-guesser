// ===== Optimized Random Number Game =====

// DOM elements
const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const restartBtn = document.getElementById("restartBtn");
const feedback = document.getElementById("feedback");
const attemptsDisplay = document.getElementById("attempts");

let randomNumber;
let attempts;

// Initialize game
function initGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  attemptsDisplay.textContent = attempts;
  feedback.textContent = "";
  guessInput.value = "";
  guessInput.disabled = false;
  submitBtn.disabled = false;
  restartBtn.classList.add("hidden");
}

// Check user guess
function checkGuess() {
  const userGuess = Number(guessInput.value);

  if (!userGuess || userGuess < 1 || userGuess > 100) {
    feedback.textContent = "⚠️ Please enter a valid number between 1 and 100.";
    return;
  }

  attempts++;
  attemptsDisplay.textContent = attempts;

  if (userGuess === randomNumber) {
    feedback.textContent = `🎉 Correct! The number was ${randomNumber}. You guessed it in ${attempts} attempts.`;
    endGame();
  } else if (userGuess < randomNumber) {
    feedback.textContent = "📉 Too low! Try again.";
  } else {
    feedback.textContent = "📈 Too high! Try again.";
  }
}

// End game state
function endGame() {
  guessInput.disabled = true;
  submitBtn.disabled = true;
  restartBtn.classList.remove("hidden");
}

// Restart the game
restartBtn.addEventListener("click", initGame);
submitBtn.addEventListener("click", checkGuess);
guessInput.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    checkGuess();
  }
});

// Start
initGame();