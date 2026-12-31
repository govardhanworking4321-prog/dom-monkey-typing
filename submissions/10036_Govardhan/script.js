const words = [
    "apple", "school", "computer", "monkey", "garden",
    "planet", "pencil", "flower", "river", "button",
    "screen", "summer", "friend", "purple", "camera",
    "puzzle", "happy", "yellow", "market", "window"
];

const timeDisplay = document.getElementById("time");
const scoreDisplay = document.getElementById("score");
const wordDisplay = document.getElementById("wordDisplay");
const wordInput = document.getElementById("wordInput");
const feedback = document.getElementById("feedback");
const startButton = document.getElementById("startButton");

let timeLeft = 30;
let score = 0;
let currentWord = "";
let timer;

function showWord() {
    const index = Math.floor(Math.random() * words.length);
    currentWord = words[index];
    wordDisplay.textContent = currentWord;
}

function startGame() {
    clearInterval(timer);

    timeLeft = 30;
    score = 0;
    timeDisplay.textContent = timeLeft;
    scoreDisplay.textContent = score;
    feedback.textContent = "Type the word shown above.";
    wordInput.value = "";
    wordInput.disabled = false;
    wordInput.focus();
    startButton.disabled = true;

    showWord();

    timer = setInterval(function () {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            wordInput.disabled = true;
            wordDisplay.textContent = "Time is up!";
            feedback.textContent = "Game over! Your score is " + score + ".";
            startButton.disabled = false;
            startButton.textContent = "Play Again";
        }
    }, 1000);
}

function checkWord() {
    if (wordInput.value.trim().toLowerCase() === currentWord) {
        score++;
        scoreDisplay.textContent = score;
        wordInput.value = "";
        feedback.textContent = "Correct! Next word.";
        showWord();
    }
}

startButton.addEventListener("click", startGame);
wordInput.addEventListener("input", checkWord);