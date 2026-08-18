const BOARD_SIZE = 100;
const LADDERS = {
  4: 14,
  9: 31,
  21: 42,
  28: 84,
  36: 44,
  51: 67,
  71: 91,
  80: 100,
};
const SNAKES = {
  17: 7,
  54: 34,
  62: 19,
  64: 60,
  87: 24,
  93: 73,
  95: 75,
  99: 78,
};

let players = [
  { name: "Player 1", position: 1 },
  { name: "Player 2", position: 1 },
];
let currentPlayerIndex = 0;
let gameOver = false;

const boardElement = document.getElementById("board");
const statusText = document.getElementById("status-text");
const diceResult = document.getElementById("dice-result");
const rollButton = document.getElementById("roll-btn");
const resetButton = document.getElementById("reset-btn");
const playerOnePosition = document.getElementById("player-one-position");
const playerTwoPosition = document.getElementById("player-two-position");
const playerOneCard = document.getElementById("player-one-card");
const playerTwoCard = document.getElementById("player-two-card");

function getCellNumber(row, col) {
  const isEvenRowFromBottom = row % 2 === 0;
  if (isEvenRowFromBottom) {
    return row * 10 + col + 1;
  }
  return row * 10 + (9 - col) + 1;
}

function applySnakesAndLadders(position) {
  if (LADDERS[position]) {
    return LADDERS[position];
  }
  if (SNAKES[position]) {
    return SNAKES[position];
  }
  return position;
}

function updatePlayerCards() {
  if (playerOneCard) {
    playerOneCard.classList.toggle(
      "active",
      currentPlayerIndex === 0 && !gameOver,
    );
  }
  if (playerTwoCard) {
    playerTwoCard.classList.toggle(
      "active",
      currentPlayerIndex === 1 && !gameOver,
    );
  }
  if (playerOnePosition) playerOnePosition.textContent = players[0].position;
  if (playerTwoPosition) playerTwoPosition.textContent = players[1].position;
}

function updateStatusMessage(message) {
  if (statusText) statusText.textContent = message;
}

function renderBoard() {
  if (!boardElement) return;
  boardElement.innerHTML = "";

  for (let row = 9; row >= 0; row -= 1) {
    for (let col = 0; col < 10; col += 1) {
      const cellNumber = getCellNumber(row, col);
      const cell = document.createElement("div");
      const isLight = (row + col) % 2 === 0;

      cell.className = "cell " + (isLight ? "light" : "dark");

      const numberLabel = document.createElement("span");
      numberLabel.className = "cell-number";
      numberLabel.textContent = cellNumber;
      cell.appendChild(numberLabel);

      if (LADDERS[cellNumber]) {
        const mark = document.createElement("span");
        mark.className = "cell-mark ladder";
        mark.textContent = "Ladder to " + LADDERS[cellNumber];
        cell.appendChild(mark);
      }

      if (SNAKES[cellNumber]) {
        const mark = document.createElement("span");
        mark.className = "cell-mark snake";
        mark.textContent = "Snake to " + SNAKES[cellNumber];
        cell.appendChild(mark);
      }

      const tokensContainer = document.createElement("div");
      tokensContainer.className = "tokens-container";

      players.forEach((player, index) => {
        if (player.position === cellNumber) {
          const token = document.createElement("div");
          token.className =
            "token " + (index === 0 ? "player-one" : "player-two");
          token.title = player.name;
          tokensContainer.appendChild(token);
        }
      });

      if (tokensContainer.children.length > 0) {
        cell.appendChild(tokensContainer);
      }

      boardElement.appendChild(cell);
    }
  }
}

function endTurn() {
  currentPlayerIndex = currentPlayerIndex === 0 ? 1 : 0;
  updatePlayerCards();
  if (!gameOver) {
    updateStatusMessage(players[currentPlayerIndex].name + "'s turn");
  }
}

function rollDice() {
  if (gameOver) {
    return;
  }

  const roll = Math.floor(Math.random() * 6) + 1;
  const currentPlayer = players[currentPlayerIndex];
  if (diceResult) diceResult.textContent = "Dice: " + roll;

  let nextPosition = currentPlayer.position + roll;

  if (nextPosition > BOARD_SIZE) {
    updateStatusMessage(
      currentPlayer.name +
        " rolled " +
        roll +
        " but needs an exact roll to win.",
    );
    endTurn();
    renderBoard();
    return;
  }

  const beforeSpecial = nextPosition;
  nextPosition = applySnakesAndLadders(nextPosition);
  currentPlayer.position = nextPosition;

  if (LADDERS[beforeSpecial]) {
    updateStatusMessage(
      currentPlayer.name +
        " climbed a ladder from " +
        beforeSpecial +
        " to " +
        nextPosition +
        "!",
    );
  } else if (SNAKES[beforeSpecial]) {
    updateStatusMessage(
      currentPlayer.name +
        " slid down a snake from " +
        beforeSpecial +
        " to " +
        nextPosition +
        ".",
    );
  } else {
    updateStatusMessage(
      currentPlayer.name + " moved to square " + nextPosition + ".",
    );
  }

  if (nextPosition === BOARD_SIZE) {
    gameOver = true;
    if (rollButton) rollButton.disabled = true;
    updateStatusMessage(currentPlayer.name + " wins the game!");
    updatePlayerCards();
    renderBoard();
    return;
  }

  endTurn();
  renderBoard();
}

function resetGame() {
  players = [
    { name: "Player 1", position: 1 },
    { name: "Player 2", position: 1 },
  ];
  currentPlayerIndex = 0;
  gameOver = false;
  if (rollButton) rollButton.disabled = false;
  if (diceResult) diceResult.textContent = "Dice: -";
  updateStatusMessage("Player 1's turn");
  updatePlayerCards();
  renderBoard();
}

if (rollButton) {
  rollButton.addEventListener("click", rollDice);
}
if (resetButton) {
  resetButton.addEventListener("click", resetGame);
}

// Initial game boot
resetGame();
