const X_CLASS = 'x';
const O_CLASS = 'o';
const cellElements = document.querySelectorAll('[data-cell]');
const board = document.getElementById('board');
const winningMessageElement = document.getElementById('winningMessage');
const winningMessageText = document.getElementById('messageText');
const turnMessage = document.getElementById('turnMessage');
const restartButton = document.getElementById('restartButton');

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

let circleTurn;

startGame();

restartButton.addEventListener('click', startGame);

function startGame() {
  circleTurn = false;
  cellElements.forEach(cell => {
    cell.classList.remove(X_CLASS);
    cell.classList.remove(O_CLASS);
    cell.removeEventListener('click', handleClick);
    cell.addEventListener('click', handleClick, { once: true });
  });
  updateTurnMessage();
  winningMessageElement.classList.add('hide');
}

function handleClick(e) {
  const cell = e.target;
  const currentClass = circleTurn ? O_CLASS : X_CLASS;
  placeMark(cell, currentClass);

  if (checkWin(currentClass)) {
    endGame(false);
  } else if (isDraw()) {
    endGame(true);
  } else {
    swapTurns();
    updateTurnMessage();
  }
}

function placeMark(cell, currentClass) {
  cell.classList.add(currentClass);
}

function swapTurns() {
  circleTurn = !circleTurn;
}

function updateTurnMessage() {
  turnMessage.innerText = circleTurn ? "O's Turn" : "X's Turn";
}

function checkWin(currentClass) {
  return WINNING_COMBINATIONS.some(combination => {
    return combination.every(index => {
      return cellElements[index].classList.contains(currentClass);
    });
  });
}

function isDraw() {
  return [...cellElements].every(cell => {
    return cell.classList.contains(X_CLASS) || cell.classList.contains(O_CLASS);
  });
}

function endGame(draw) {
  if (draw) {
    winningMessageText.innerText = "Draw!";
  } else {
    messageText.innerText = (circleTurn ? "O" : "X") + " Wins!";  }
  winningMessageElement.classList.remove('hide');
    if (!draw) {
  if (circleTurn) {
    oScore++;
    document.getElementById("oScore").innerText = oScore;
  } else {
    xScore++;
    document.getElementById("xScore").innerText = xScore;
  }
}
}
function updateTurnMessage() {
  const xName = document.getElementById('playerX').value || "X";
  const oName = document.getElementById('playerO').value || "O";
turnMessage.innerText = (circleTurn === true)
  ? oName + "'s Turn (O)"
  : xName + "'s Turn (X)";
}
function checkWin(currentClass) {
  return WINNING_COMBINATIONS.find(combination => {
    if (combination.every(index => cellElements[index].classList.contains(currentClass))) {
      // Highlight the winning cells
      combination.forEach(index => {
        cellElements[index].classList.add('win-highlight');
      });
      return true;
    }
    return false;
  });
}
function placeMark(cell, currentClass) {
  cell.classList.add(currentClass);
  document.getElementById('clickSound').play();
}
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}
function botMove() {
  const availableCells = [...cellElements].filter(cell => 
    !cell.classList.contains(X_CLASS) && !cell.classList.contains(O_CLASS)
  );
  const randomCell = availableCells[Math.floor(Math.random() * availableCells.length)];
  if (randomCell) randomCell.click();
}
if (!circleTurn) {
  setTimeout(botMove, 500); // simulate thinking
}
