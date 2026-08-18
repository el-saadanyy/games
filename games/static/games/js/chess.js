const INITIAL_BOARD = [
  ["r", "n", "b", "q", "k", "b", "n", "r"],
  ["p", "p", "p", "p", "p", "p", "p", "p"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["P", "P", "P", "P", "P", "P", "P", "P"],
  ["R", "N", "B", "Q", "K", "B", "N", "R"],
];

const PIECE_SYMBOLS = {
  K: "♔",
  Q: "♕",
  R: "♖",
  B: "♗",
  N: "♘",
  P: "♙",
  k: "♚",
  q: "♛",
  r: "♜",
  b: "♝",
  n: "♞",
  p: "♟",
};

let board = [];
let currentPlayer = "white";
let selectedSquare = null;
let possibleMoves = [];
let gameOver = false;

const boardElement = document.getElementById("chess-board");
const turnDisplay = document.getElementById("turn-display");
const resetButton = document.getElementById("reset-btn");

function isWhite(piece) {
  return piece && piece === piece.toUpperCase();
}

function isBlack(piece) {
  return piece && piece === piece.toLowerCase();
}

function pieceBelongsToCurrentPlayer(piece) {
  if (!piece) {
    return false;
  }
  return currentPlayer === "white" ? isWhite(piece) : isBlack(piece);
}

function cloneBoard(sourceBoard) {
  return sourceBoard.map((row) => row.slice());
}

function inBounds(row, col) {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
}

function getSquareKey(row, col) {
  return row + "-" + col;
}

function isEmpty(row, col) {
  return board[row][col] === "";
}

function isEnemy(row, col) {
  const piece = board[row][col];
  if (!piece) {
    return false;
  }
  return currentPlayer === "white" ? isBlack(piece) : isWhite(piece);
}

function addMove(moves, row, col) {
  if (!inBounds(row, col)) {
    return;
  }
  if (isEmpty(row, col) || isEnemy(row, col)) {
    moves.push({ row, col });
  }
}

function addRayMoves(moves, startRow, startCol, directions) {
  for (const [rowStep, colStep] of directions) {
    let row = startRow + rowStep;
    let col = startCol + colStep;

    while (inBounds(row, col)) {
      if (isEmpty(row, col)) {
        moves.push({ row, col });
      } else {
        if (isEnemy(row, col)) {
          moves.push({ row, col });
        }
        break;
      }
      row += rowStep;
      col += colStep;
    }
  }
}

function getPawnMoves(row, col, piece) {
  const moves = [];
  const isWhitePawn = piece === "P";
  const direction = isWhitePawn ? -1 : 1;
  const startRow = isWhitePawn ? 6 : 1;

  const forwardRow = row + direction;
  if (inBounds(forwardRow, col) && isEmpty(forwardRow, col)) {
    moves.push({ row: forwardRow, col });

    const doubleRow = row + direction * 2;
    if (row === startRow && isEmpty(doubleRow, col)) {
      moves.push({ row: doubleRow, col });
    }
  }

  for (const colOffset of [-1, 1]) {
    const captureCol = col + colOffset;
    if (
      inBounds(forwardRow, captureCol) &&
      isEnemy(forwardRow, captureCol)
    ) {
      moves.push({ row: forwardRow, col: captureCol });
    }
  }

  return moves;
}

function getLegalMoves(row, col) {
  const piece = board[row][col];
  if (!piece) {
    return [];
  }

  const pieceType = piece.toLowerCase();
  const moves = [];

  if (pieceType === "p") {
    return getPawnMoves(row, col, piece);
  }

  if (pieceType === "n") {
    const knightMoves = [
      [-2, -1],
      [-2, 1],
      [-1, -2],
      [-1, 2],
      [1, -2],
      [1, 2],
      [2, -1],
      [2, 1],
    ];
    for (const [rowOffset, colOffset] of knightMoves) {
      addMove(moves, row + rowOffset, col + colOffset);
    }
    return moves;
  }

  if (pieceType === "b") {
    addRayMoves(moves, row, col, [
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, 1],
    ]);
    return moves;
  }

  if (pieceType === "r") {
    addRayMoves(moves, row, col, [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ]);
    return moves;
  }

  if (pieceType === "q") {
    addRayMoves(moves, row, col, [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, 1],
    ]);
    return moves;
  }

  if (pieceType === "k") {
    for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
      for (let colOffset = -1; colOffset <= 1; colOffset += 1) {
        if (rowOffset === 0 && colOffset === 0) {
          continue;
        }
        addMove(moves, row + rowOffset, col + colOffset);
      }
    }
  }

  return moves;
}

function renderBoard() {
  if (!boardElement) return;
  boardElement.innerHTML = "";

  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const square = document.createElement("div");
      const isLight = (row + col) % 2 === 0;
      const piece = board[row][col];

      square.className = "square " + (isLight ? "light" : "dark");
      square.dataset.row = row;
      square.dataset.col = col;

      if (piece) {
        square.textContent = PIECE_SYMBOLS[piece];
        square.classList.add(
          isWhite(piece) ? "white-piece" : "black-piece",
        );
      }

      if (
        selectedSquare &&
        selectedSquare.row === row &&
        selectedSquare.col === col
      ) {
        square.classList.add("selected");
      }

      if (
        possibleMoves.some((move) => move.row === row && move.col === col)
      ) {
        square.classList.add("possible");
      }

      square.addEventListener("click", () => handleSquareClick(row, col));
      boardElement.appendChild(square);
    }
  }
}

function updateTurnDisplay() {
  if (!turnDisplay) return;
  turnDisplay.textContent =
    currentPlayer === "white" ? "White's turn" : "Black's turn";
}

function clearSelection() {
  selectedSquare = null;
  possibleMoves = [];
}

function handleSquareClick(row, col) {
  if (gameOver) {
    return;
  }

  const clickedPiece = board[row][col];
  const isPossibleMove = possibleMoves.some(
    (move) => move.row === row && move.col === col,
  );

  if (selectedSquare && isPossibleMove) {
    const movingPiece = board[selectedSquare.row][selectedSquare.col];
    const capturedPiece = board[row][col];
    board[row][col] = movingPiece;
    board[selectedSquare.row][selectedSquare.col] = "";

    // Simple pawn promotion to queen.
    if (movingPiece === "P" && row === 0) {
      board[row][col] = "Q";
    }
    if (movingPiece === "p" && row === 7) {
      board[row][col] = "q";
    }

    if (capturedPiece === "K") {
      gameOver = true;
      if (turnDisplay) turnDisplay.textContent = "Black wins! (White King captured)";
      clearSelection();
      renderBoard();
      return;
    }
    if (capturedPiece === "k") {
      gameOver = true;
      if (turnDisplay) turnDisplay.textContent = "White wins! (Black King captured)";
      clearSelection();
      renderBoard();
      return;
    }

    currentPlayer = currentPlayer === "white" ? "black" : "white";
    clearSelection();
    updateTurnDisplay();
    renderBoard();
    return;
  }

  if (pieceBelongsToCurrentPlayer(clickedPiece)) {
    selectedSquare = { row, col };
    possibleMoves = getLegalMoves(row, col);
    renderBoard();
    return;
  }

  clearSelection();
  renderBoard();
}

function resetGame() {
  board = cloneBoard(INITIAL_BOARD);
  currentPlayer = "white";
  gameOver = false;
  clearSelection();
  updateTurnDisplay();
  renderBoard();
}

if (resetButton) {
  resetButton.addEventListener("click", resetGame);
}

// Initial game boot
resetGame();
