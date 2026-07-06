const cells = document.querySelectorAll("[data-cell]");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X";
let gameActive = true;

const winConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function handleClick(e){
    const cell = e.target;

    if(cell.textContent !== "" || !gameActive){
        return;
    }

    cell.textContent = currentPlayer;

    if(checkWinner()){
        statusText.textContent = `Player ${currentPlayer} Wins!`;
        gameActive = false;
        return;
    }

    if([...cells].every(cell => cell.textContent !== "")){
        statusText.textContent = "Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner(){
    return winConditions.some(condition=>{
        return condition.every(index=>{
            return cells[index].textContent === currentPlayer;
        });
    });
}

restartBtn.addEventListener("click",()=>{
    cells.forEach(cell=>cell.textContent="");
    currentPlayer="X";
    gameActive=true;
    statusText.textContent="Player X's Turn";
});

cells.forEach(cell=>cell.addEventListener("click",handleClick));