const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;
let winningLine = [];

const boardElement = document.getElementById("board");
const statusText = document.getElementById("status-text");
const resetButton = document.getElementById("reset-btn");

function checkWinner() {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      winningLine = line;
      return board[a];
    }
  }
  return null;
}

function isDraw() {
  return board.every((cell) => cell !== "");
}

function renderBoard() {
  if (!boardElement) return;
  boardElement.innerHTML = "";

  board.forEach((value, index) => {
    const cellButton = document.createElement("button");
    cellButton.type = "button";
    cellButton.className = "cell";
    cellButton.dataset.index = index;
    cellButton.textContent = value;
    cellButton.disabled = gameOver || value !== "";

    if (value === "X") {
      cellButton.classList.add("x");
    }
    if (value === "O") {
      cellButton.classList.add("o");
    }
    if (winningLine.includes(index)) {
      cellButton.classList.add("winning");
    }

    cellButton.addEventListener("click", () => handleCellClick(index));
    boardElement.appendChild(cellButton);
  });
}

function handleCellClick(index) {
  if (gameOver || board[index] !== "") {
    return;
  }

  board[index] = currentPlayer;
  const winner = checkWinner();

  if (winner) {
    gameOver = true;
    if (statusText) statusText.textContent = "Player " + winner + " wins!";
    renderBoard();
    return;
  }

  if (isDraw()) {
    gameOver = true;
    if (statusText) statusText.textContent = "It's a draw!";
    renderBoard();
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  if (statusText) statusText.textContent = "Player " + currentPlayer + "'s turn";
  renderBoard();
}

function resetGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  winningLine = [];
  if (statusText) statusText.textContent = "Player X's turn";
  renderBoard();
}

if (resetButton) {
  resetButton.addEventListener("click", resetGame);
}

// Initial game boot
resetGame();
