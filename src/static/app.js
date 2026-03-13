document.addEventListener("DOMContentLoaded", () => {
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

  const boardElement = document.getElementById("board");
  const cells = Array.from(boardElement.querySelectorAll(".cell"));
  const statusMessage = document.getElementById("status-message");
  const scoreX = document.getElementById("score-x");
  const scoreO = document.getElementById("score-o");
  const scoreDraws = document.getElementById("score-draws");
  const newRoundButton = document.getElementById("new-round-btn");
  const resetButton = document.getElementById("reset-btn");

  let board = Array(9).fill("");
  let currentPlayer = "X";
  let gameOver = false;
  const scores = {
    X: 0,
    O: 0,
    draws: 0,
  };

  function setStatus(message, styleClass) {
    statusMessage.textContent = message;
    statusMessage.className = `message ${styleClass}`;
  }

  function updateScoreboard() {
    scoreX.textContent = String(scores.X);
    scoreO.textContent = String(scores.O);
    scoreDraws.textContent = String(scores.draws);
  }

  function clearWinningStyles() {
    cells.forEach((cell) => cell.classList.remove("winning-cell"));
  }

  function startNewRound() {
    board = Array(9).fill("");
    currentPlayer = "X";
    gameOver = false;

    cells.forEach((cell) => {
      cell.textContent = "";
      cell.disabled = false;
    });

    clearWinningStyles();
    setStatus(`Player ${currentPlayer}'s turn`, "info");
  }

  function getWinningLine() {
    for (const [a, b, c] of WINNING_LINES) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return [a, b, c];
      }
    }

    return null;
  }

  function endRoundWithWinner(winningLine) {
    gameOver = true;
    winningLine.forEach((index) => {
      cells[index].classList.add("winning-cell");
    });

    scores[currentPlayer] += 1;
    updateScoreboard();
    setStatus(`Player ${currentPlayer} wins this round!`, "success");
  }

  function endRoundAsDraw() {
    gameOver = true;
    scores.draws += 1;
    updateScoreboard();
    setStatus("This round is a draw.", "info");
  }

  function handleCellClick(event) {
    const cell = event.currentTarget;
    const index = Number(cell.dataset.index);

    if (gameOver || board[index]) {
      return;
    }

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    const winningLine = getWinningLine();
    if (winningLine) {
      endRoundWithWinner(winningLine);
      return;
    }

    if (board.every((value) => value !== "")) {
      endRoundAsDraw();
      return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    setStatus(`Player ${currentPlayer}'s turn`, "info");
  }

  function resetScores() {
    scores.X = 0;
    scores.O = 0;
    scores.draws = 0;
    updateScoreboard();
    startNewRound();
  }

  cells.forEach((cell) => {
    cell.addEventListener("click", handleCellClick);
  });

  newRoundButton.addEventListener("click", startNewRound);
  resetButton.addEventListener("click", resetScores);

  updateScoreboard();
  startNewRound();
});
