let userScore = parseInt(localStorage.getItem("userScore")) || 0;
let computerScore = parseInt(localStorage.getItem("computerScore")) || 0;

const userScoreEl = document.getElementById("user-score");
const computerScoreEl = document.getElementById("computer-score");
const resultScreen = document.getElementById("result-screen");
const hurrayScreen = document.getElementById("hurray-screen");
const userPick = document.getElementById("user-pick");
const computerPick = document.getElementById("computer-pick");
const resultMessage = document.getElementById("result-message");
const rulesPopup = document.getElementById("rules-popup");

userScoreEl.textContent = userScore;
computerScoreEl.textContent = computerScore;

function playGame(userChoice) {
  const choices = ["rock", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];
  const result = getResult(userChoice, computerChoice);

  renderChoices(userChoice, computerChoice, result);
  showResult(result);

  if (result === "win") {
    userScore++;
    userScoreEl.textContent = userScore;
    localStorage.setItem("userScore", userScore);
  } else if (result === "lose") {
    computerScore++;
    computerScoreEl.textContent = computerScore;
    localStorage.setItem("computerScore", computerScore);
  }
}

function getResult(user, computer) {
  if (user === computer) return "tie";
  if (
    (user === "rock" && computer === "scissors") ||
    (user === "scissors" && computer === "paper") ||
    (user === "paper" && computer === "rock")
  ) {
    return "win";
  }
  return "lose";
}

function renderChoices(user, computer, result) {
  userPick.classList.remove("winner-glow");
  computerPick.classList.remove("winner-glow");

  // 🖤 Black-hand emojis for both user and computer
  const emojiMap = {
    rock: "✊🏿",
    paper: "✋🏿",
    scissors: "✌🏿",
  };

  userPick.innerHTML = `
    <div class="result-circle ${user}">
      <span style="font-size: 60px;">${emojiMap[user]}</span>
    </div>`;

  computerPick.innerHTML = `
    <div class="result-circle ${computer}">
      <span style="font-size: 60px;">${emojiMap[computer]}</span>
    </div>`;

  if (result === "win") {
    userPick.classList.add("winner-glow");
  } else if (result === "lose") {
    computerPick.classList.add("winner-glow");
  }

  // Hide main game board
  document.getElementById("game-board").classList.add("hidden");
  resultScreen.classList.remove("hidden");
}

function showResult(result) {
  const nextBtn = document.getElementById("next-btn");

  if (result === "win") {
    resultMessage.innerHTML = `YOU WIN AGAINST PC<br><button onclick="playAgain()">PLAY AGAIN</button>`;
    nextBtn.classList.remove("hidden");
  } else {
    resultMessage.innerHTML =
      result === "lose"
        ? `YOU LOST TO PC<br><button onclick="playAgain()">PLAY AGAIN</button>`
        : `TIE UP<br><button onclick="playAgain()">REPLAY</button>`;
    nextBtn.classList.add("hidden");
  }
}

function playAgain() {
  resultScreen.classList.add("hidden");
  document.getElementById("game-board").classList.remove("hidden");
}

function goToHurray() {
  resultScreen.classList.add("hidden");
  hurrayScreen.classList.remove("hidden");
}

function hideHurray() {
  hurrayScreen.classList.add("hidden");
  playAgain();
}

function toggleRules() {
  rulesPopup.classList.toggle("hidden");
}

function resetGame() {
  userScore = 0;
  computerScore = 0;
  localStorage.setItem("userScore", userScore);
  localStorage.setItem("computerScore", computerScore);
  userScoreEl.textContent = userScore;
  computerScoreEl.textContent = computerScore;
}
