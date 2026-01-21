// ==================
// Game Variables
// ==================
let randomNumber, attempts, maxAttempts = 5, score = 0;
let guestName = "";
let guessedNumbers = [];

// ==================
// DOM Elements
// ==================
const loginSection = document.getElementById("loginSection");
const gameSection = document.getElementById("gameSection");
const guestInput = document.getElementById("guestName");
const loginBtn = document.getElementById("loginBtn");

const welcome = document.getElementById("welcome");
const guessInput = document.getElementById("guessInput");
const checkBtn = document.getElementById("checkBtn");
const restartBtn = document.getElementById("restartBtn");
const message = document.getElementById("message");
const attemptLabel = document.getElementById("attemptLabel");
const guessesDisplay = document.getElementById("guesses");
const scoreboard = document.getElementById("scoreboard");

const leaderboardList = document.getElementById("leaderboardList");
const playAgainBtn = document.getElementById("playAgainBtn");
const logoutBtn = document.getElementById("logoutBtn");

// ==================
// Guest Login
// ==================
loginBtn.addEventListener("click", function () {
  guestName = guestInput.value.trim();
  if (guestName === "") {
    alert("Please enter your name!");
    return;
  }

  loginSection.style.display = "none";
  gameSection.style.display = "block";
  welcome.textContent = `Welcome, ${guestName}!`;

  startGame(true); // reset score for new guest
});

// ==================
// Start / Restart Game
// ==================
function startGame(resetScore = false) {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  guessedNumbers = [];

  if (resetScore) {
    score = 0;
    scoreboard.textContent = "Score: 0";
  }

  message.textContent = "";
  guessesDisplay.textContent = "Your guesses: ";
  guessInput.value = "";
  guessInput.disabled = false;
  checkBtn.disabled = false;
  document.body.style.backgroundColor = "#f4f4f9";
  updateAttemptLabel();
}

// ==================
// Update Attempt Label
// ==================
function updateAttemptLabel() {
  attemptLabel.textContent = `Attempt ${attempts + 1}/${maxAttempts}:`;
}

// ==================
// Check Guess
// ==================
checkBtn.addEventListener("click", function () {
  const userGuess = Number(guessInput.value);

  if (!userGuess || userGuess < 1 || userGuess > 100) {
    message.textContent = "❌ Enter a number between 1 and 100!";
    return;
  }

  attempts++;
  guessedNumbers.push(userGuess);
  guessesDisplay.textContent = "Your guesses: " + guessedNumbers.join(", ");

  if (userGuess === randomNumber) {
    message.textContent = `🎉 Correct! The number was ${randomNumber}.`;
    document.body.style.backgroundColor = "#4CAF50";
    score += maxAttempts - attempts + 1;
    scoreboard.textContent = `Score: ${score}`;
    saveScore();
    disableInput();
  } 
  else if (attempts >= maxAttempts) {
    message.textContent = `❌ Game Over! The number was ${randomNumber}.`;
    document.body.style.backgroundColor = "#f44336";
    saveScore();
    disableInput();
  } 
  else if (userGuess < randomNumber) {
    message.textContent = "⬆️ Too low! Try a higher number.";
  } 
  else {
    message.textContent = "⬇️ Too high! Try a lower number.";
  }

  updateAttemptLabel();
  guessInput.value = "";
  guessInput.focus();
});

// ==================
// Restart Button
// ==================
restartBtn.addEventListener("click", () => startGame(false));

// ==================
// Play Again (Same Guest)
// ==================
playAgainBtn.addEventListener("click", function () {
  startGame(false); // keep score
});

// ==================
// Logout (New Guest)
// ==================
logoutBtn.addEventListener("click", function () {
  gameSection.style.display = "none";
  loginSection.style.display = "block";

  guestInput.value = "";
  welcome.textContent = "";
  message.textContent = "";
  guessesDisplay.textContent = "";
  document.body.style.backgroundColor = "#f4f4f9";
});

// ==================
// Disable Input
// ==================
function disableInput() {
  guessInput.disabled = true;
  checkBtn.disabled = true;
}

// ==================
// Leaderboard Functions
// ==================
function saveScore() {
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboard.push({ name: guestName, score: score });
  leaderboard.sort((a, b) => b.score - a.score);
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
  displayLeaderboard();
}

function displayLeaderboard() {
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboardList.innerHTML = "";
  leaderboard.forEach((player, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${player.name} - ${player.score}`;
    leaderboardList.appendChild(li);
  });
}

// Load leaderboard on page load
displayLeaderboard();
