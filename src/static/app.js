document.addEventListener("DOMContentLoaded", () => {
  const WIN_PATTERNS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const boardEl = document.getElementById("board");
  const statusEl = document.getElementById("status");
  const modeSelectEl = document.getElementById("mode-select");
  const newGameBtn = document.getElementById("new-game-btn");

  let board = Array(9).fill("");
  let currentPlayer = "X";
  let gameMode = modeSelectEl.value;
  let gameOver = false;

  function createBoardButtons() {
    boardEl.innerHTML = "";
    for (let i = 0; i < 9; i += 1) {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "cell";
      cell.dataset.index = i.toString();
      cell.addEventListener("click", onCellClick);
      boardEl.appendChild(cell);
    }
  }

  function renderBoard() {
    const cells = boardEl.querySelectorAll(".cell");
    cells.forEach((cell) => {
      const idx = Number(cell.dataset.index);
      cell.textContent = board[idx];
      cell.disabled = gameOver || board[idx] !== "" || (gameMode === "pvc" && currentPlayer === "O");
    });
  }

  function isWinner(player) {
    return WIN_PATTERNS.some((pattern) => pattern.every((index) => board[index] === player));
  }

  function isDraw() {
    return board.every((value) => value !== "");
  }

  function updateStatus() {
    if (gameOver) {
      return;
    }
    if (gameMode === "pvc" && currentPlayer === "O") {
      statusEl.textContent = "Computer is thinking...";
      return;
    }
    statusEl.textContent = `Player ${currentPlayer}'s turn`;
  }

  function resetGame() {
    board = Array(9).fill("");
    currentPlayer = "X";
    gameOver = false;
    statusEl.textContent = "Player X's turn";
    renderBoard();
  }

  function endGame(message) {
    gameOver = true;
    statusEl.textContent = message;
    renderBoard();
  }

  function switchPlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
  }

  function getAvailableMoves() {
    const moves = [];
    board.forEach((value, index) => {
      if (value === "") {
        moves.push(index);
      }
    });
    return moves;
  }

  function canWinWithMove(player, index) {
    board[index] = player;
    const winningMove = isWinner(player);
    board[index] = "";
    return winningMove;
  }

  function pickComputerMove() {
    const availableMoves = getAvailableMoves();

    for (const index of availableMoves) {
      if (canWinWithMove("O", index)) {
        return index;
      }
    }

    for (const index of availableMoves) {
      if (canWinWithMove("X", index)) {
        return index;
      }
    }

    if (availableMoves.includes(4)) {
      return 4;
    }

    const corners = [0, 2, 6, 8].filter((index) => availableMoves.includes(index));
    if (corners.length > 0) {
      return corners[Math.floor(Math.random() * corners.length)];
    }

    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
  }

  function makeMove(index) {
    if (board[index] !== "" || gameOver) {
      return false;
    }

    board[index] = currentPlayer;
    renderBoard();

    if (isWinner(currentPlayer)) {
      endGame(
        gameMode === "pvc" && currentPlayer === "O"
          ? "Computer wins!"
          : `Player ${currentPlayer} wins!`
      );
      return true;
    }

    if (isDraw()) {
      endGame("It's a draw!");
      return true;
    }

    switchPlayer();
    updateStatus();
    renderBoard();
    return true;
  }

  function handleComputerTurn() {
    if (gameMode !== "pvc" || gameOver || currentPlayer !== "O") {
      return;
    }
    setTimeout(() => {
      const move = pickComputerMove();
      makeMove(move);
    }, 350);
  }

  function onCellClick(event) {
    if (gameOver) {
      return;
    }

    const index = Number(event.currentTarget.dataset.index);
    const didMove = makeMove(index);

    if (didMove) {
      handleComputerTurn();
    }
  }

  modeSelectEl.addEventListener("change", () => {
    gameMode = modeSelectEl.value;
    resetGame();
    updateStatus();
    handleComputerTurn();
  });

  newGameBtn.addEventListener("click", () => {
    resetGame();
    updateStatus();
    handleComputerTurn();
  });

  createBoardButtons();
  resetGame();
});
