const winCombos = [
  [0,1,2],[3,4,5],[6,7,8], // rows
  [0,3,6],[1,4,7],[2,5,8], // cols
  [0,4,8],[2,4,6]          // diagonals
];

let board = Array(9).fill('');
let currentPlayer = 'X';
let gameActive = true;
let scores = { X: 0, O: 0, Draw: 0 };

const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');

cells.forEach(cell => cell.addEventListener('click', handleClick));

function handleClick(e) {
  const i = e.target.dataset.index;
  if (!gameActive || board[i]) return;

  board[i] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add('taken', currentPlayer.toLowerCase());

  const winner = checkWinner();
  if (winner) {
    highlightWin(winner);
    status.textContent = `🎉 Player ${currentPlayer} Wins!`;
    scores[currentPlayer]++;
    updateScore();
    gameActive = false;
    showWinnerPopup(`🏆 Player ${currentPlayer} is the Winner!`);
  } else if (board.every(c => c)) {
    status.textContent = "🤝 It's a Draw!";
    scores.Draw++;
    updateScore();
    gameActive = false;
    showWinnerPopup("🤝 It's a Draw!");
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    status.textContent = `Player ${currentPlayer}'s Turn`;
  }
}

function checkWinner() {
  return winCombos.find(combo => combo.every(i => board[i] === currentPlayer)) || null;
}

function highlightWin(combo) {
  combo.forEach(i => cells[i].classList.add('win'));
}

function updateScore() {
  document.getElementById('xScore').textContent = scores.X;
  document.getElementById('oScore').textContent = scores.O;
  document.getElementById('drawScore').textContent = scores.Draw;
}

function showWinnerPopup(msg) {
  document.getElementById('winnerText').textContent = msg;
  document.getElementById('winnerPopup').style.display = 'flex';
}

function closePopupAndReset() {
  document.getElementById('winnerPopup').style.display = 'none';
  resetGame();
}

function resetGame() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameActive = true;
  status.textContent = "Player X's Turn";
  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell';
  });
}
