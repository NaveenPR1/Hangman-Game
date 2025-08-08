const words = wordList;

let chosenWord = words[Math.floor(Math.random() * words.length)];
let lives = 6;
let guessedLetters = [];
let winningStreak = 0;

const imageStages = [
  "images\pikachu4.mp4",
  "images\pikachu3.mp4",
  "images\pikachu2.mp4",
  "images\pikachu1.mp4",
];

const wordDiv = document.getElementById("word");
const keyboardDiv = document.querySelector(".keyboard");
const messageDiv = document.getElementById("message");
const streakDiv = document.getElementById("streak");
const continueBtn = document.getElementById("continue-btn");

function updateDisplay() {
  const img = document.getElementById("pikachu-img");
  if (lives <= 3) {
    img.src = imageStages[6 - lives];
  }

  wordDiv.innerHTML = chosenWord
    .split("")
    .map((letter) =>
      guessedLetters.includes(letter)
        ? `<span class="letter">${letter}</span>`
        : `<span class="letter">_</span>`
    )
    .join(" ");
}

function createKeyboard() {
  keyboardDiv.innerHTML = "";

  const row1 = "QWERTYUIOP".split("");
  const row2 = "ASDFGHJKL".split("");
  const row3 = "ZXCVBNM".split("");

  const row1Div = document.createElement("div");
  const row2Div = document.createElement("div");
  const row3Div = document.createElement("div");

  row1Div.className = "keyboard-row";
  row2Div.className = "keyboard-row";
  row3Div.className = "keyboard-row center-row";

  row1.forEach((letter) => {
    const btn = createKeyButton(letter);
    row1Div.appendChild(btn);
  });

  row2.forEach((letter) => {
    const btn = createKeyButton(letter);
    row2Div.appendChild(btn);
  });

  row3.forEach((letter) => {
    const btn = createKeyButton(letter);
    row3Div.appendChild(btn);
  });

  keyboardDiv.appendChild(row1Div);
  keyboardDiv.appendChild(row2Div);
  keyboardDiv.appendChild(row3Div);
}

function createKeyButton(letter) {
  const btn = document.createElement("button");
  btn.textContent = letter;
  btn.className = "key";
  btn.addEventListener("click", () => handleGuess(letter.toLowerCase(), btn));
  return btn;
}


function handleGuess(letter, button) {
  button.disabled = true;

  if (chosenWord.includes(letter)) {
    guessedLetters.push(letter);
    button.classList.add("correct");
  } else {
    lives--;
    button.classList.add("wrong");
  }

  updateDisplay();
  checkGameOver();
}

function disableAllButtons() {
  document.querySelectorAll(".keyboard button").forEach((btn) => {
    btn.disabled = true;
  });
}

function updateStreak() {
  streakDiv.textContent = `🏆 Winning Streak: ${winningStreak}`;
}

function checkGameOver() {
  const won = chosenWord.split("").every((letter) =>
    guessedLetters.includes(letter)
  );

  if (won) {
    messageDiv.textContent = "🎉 You Win!";
    winningStreak++;
    updateStreak();
    disableAllButtons();
    continueBtn.style.display = "inline-block";
  } else if (lives === 0) {
    messageDiv.textContent = `💀 You Lose! Word was: ${chosenWord}`;
    winningStreak = 0;
    updateStreak();
    disableAllButtons();
    continueBtn.style.display = "inline-block";
  }
}

// Handle "Continue" button
continueBtn.addEventListener("click", () => {
  guessedLetters = [];
  lives = 6;
  chosenWord = words[Math.floor(Math.random() * words.length)];
  messageDiv.textContent = "";
  document.getElementById("pikachu-img").src = imageStages[3];
  continueBtn.style.display = "none";
  createKeyboard();
  updateDisplay();
});

createKeyboard();
updateDisplay();
updateStreak();
