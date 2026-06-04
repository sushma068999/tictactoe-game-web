let playerO = "O";     //creating players
let playerX = "X";
let currentPlayer = playerO;     //default player > O

//                1,  2, 3,  4,  5,  6,  7,  8,  9  default empty cells(strings)
let gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameCells;     //array that holds ref for all 9 cells of game board

let winningConditions = [
    [0, 1, 2],     //ROWS
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],     //COLUMNS
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],     //DIAGONALS
    [2, 4, 6]
];

let gameOver = false;
let restartButton;

window.onload = function() {     //func() > list of instructions saved here
    gameCells = document.getElementsByClassName("game-cell");     //document > html pg, get all elements with classname 'game-cell' in variable gameCells
    for (let cell of gameCells) {     //repeat for each cell in gameCells
        cell.addEventListener("click", placeCell);     //for each cell, when clicked, run placeCell func ("click" should always be in lowercase)
    }
    restartButton = document.getElementById("game-restart-button");
    restartButton.addEventListener("click", gameRestart);
}

function placeCell() {
    if (gameOver) {
        return;     //cell clicks wont work if gameover
    }
    const index = parseInt(this.getAttribute("data-cell-index"));     //parseInt=string-num conversion, this=cell that got clicked, read info with attribute data-cell-index (find which cell was clicked by its attribute (data-cell-index) and store in index variable after parseTnt)
    if (gameBoard[index] != "") {     //if gameBoard index isnt empty(already used),  do nothing (to not change values)
        return;
    }
    this.innerText = currentPlayer;     //this > cell that got clicked, innerText > the text inside cell = currentPlayer
    gameBoard[index] = currentPlayer;     //gameboard (default empty)'s index is current player (X/O) > needed to know who's turn

    currentPlayer = (currentPlayer == playerO) ? playerX : playerO;     //if-else short-cut (question ? ansifTrue : ansifFalse) > if current is O, switch to X, otherwise O > will get stored in currentPlayer. If current = O, O==O, true:X's turn > if current = X, X/=O, false:O's turn (continues until winner)

    checkWinner();
}

function checkWinner() {
    for (let winConditon of winningConditions) {
        let a = gameBoard[winConditon[0]];
        let b = gameBoard[winConditon[1]];
        let c = gameBoard[winConditon[2]];

        if (a == b && b == c && a != "") {     //a!="" > avoids 3 empty squares from winning
            for (let i = 0; i < gameBoard.length; i++) {     //i<9 > (counting less than 9) easy alt
                if (winConditon.includes(i)) {
                    gameCells[i].classList.add ("winning-game-cell");     //if i matches winning cells, use winning-game-cell css
                }
            }
            gameOver = true;     //to end game after 1st win
            return;     //stop checking win conditions
        }
    }
}

function gameRestart() {
    gameOver = false;
    gameBoard = ["", "", "", "", "", "", "", "", ""];
    for (let cell of gameCells) {
        cell.innerText = "";
        cell.classList.remove("winning-game-cell");
    }
}
