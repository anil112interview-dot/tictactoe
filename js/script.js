// Tic‑Tac‑Toe game logic
// ------------------------------------------------------------
// State variables (as defined in CLAUDE.md)
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X"; // X always starts
let gameActive = true;

// Cached DOM elements
const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");
const resetButton = document.getElementById("reset");

/**
 * Initialize the game board, attach listeners, and reset UI.
 */
function initializeGame() {
  // Clear any existing cells (useful on reset)
  boardElement.innerHTML = "";

  // Create 9 button cells
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("button");
    cell.classList.add("cell");
    cell.dataset.index = i; // data-index used by handlers
    cell.setAttribute("aria-label", `Cell ${i + 1}`);
    cell.addEventListener("click", handleCellClick);
    boardElement.appendChild(cell);
  }

  // Reset state variables
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;

  updateStatus();
}

/**
 * Handle a click on a board cell.
 * @param {MouseEvent} event
 */
function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);
  // Ignore clicks if the game is over or cell already taken
  if (!gameActive || board[index] !== "") {
    return;
  }
  makeMove(index);
}

/**
 * Apply a move to the board and UI, then evaluate game state.
 * @param {number} index
 */
function makeMove(index) {
  // Update internal board state
  board[index] = currentPlayer;

  // Update UI – show the player's symbol
  const cell = boardElement.querySelector(`button[data-index="${index}"]`);
  if (cell) {
    cell.textContent = currentPlayer;
    cell.classList.add("disabled"); // prevent further clicks
  }

  // Check for a win or draw
  const winner = checkWinner();
  if (winner) {
    gameActive = false;
    statusElement.textContent = `Player ${winner} wins!`;
    highlightWinningCells(winner);
    return;
  }

  if (checkDraw()) {
    gameActive = false;
    statusElement.textContent = "It's a draw!";
    return;
  }

  // Switch player and update status
  switchPlayer();
  updateStatus();
}

/**
 * Determine if there is a winner.
 * @returns {string|null} "X", "O", or null
 */
function checkWinner() {
  const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

/**
 * Check if the board is full without a winner.
 * @returns {boolean}
 */
function checkDraw() {
  return board.every(cell => cell !== "");
}

/**
 * Switch the current player.
 */
function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
}

/**
 * Update the status text element.
 */
function updateStatus() {
  statusElement.textContent = `Player ${currentPlayer}'s turn`;
}

/**
 * Highlight the winning cells (optional visual cue).
 * @param {string} winner
 */
function highlightWinningCells(winner) {
  const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      [a, b, c].forEach(idx => {
        const cell = boardElement.querySelector(`button[data-index="${idx}"]`);
        if (cell) cell.style.backgroundColor = "var(--primary-color)";
      });
      break;
    }
  }
}

/**
 * Reset the game to its initial state.
 */
function resetGame() {
  // Clear any highlights
  const cells = boardElement.querySelectorAll("button.cell");
  cells.forEach(cell => {
    cell.style.backgroundColor = "";
    cell.classList.remove("disabled");
    cell.textContent = "";
  });
  // Re‑initialize state and UI
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  updateStatus();
}

// Attach reset button handler
resetButton.addEventListener("click", resetGame);

// Start the game when the script loads
initializeGame();
