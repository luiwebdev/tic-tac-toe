

// const board = [0, 1, 2, 3, 4, 5, 6, 7, 8];
let token = 9;


function createGameBoard() {
    const board = [0, 1, 2, 3, 4, 5, 6, 7, 8];

    function placeMark(index, mark) {
        board[index] = mark;
    }

    function getBoard() {
        return board;
    }

    return { placeMark, getBoard }
}

const board = createGameBoard();

function createPlayer(name, mark, choice) {

    function getMark() {
        return mark;
    }

    function getChoice() {
        return choice;
    }

    return { name, getMark, getChoice };
}


function createTurn() {
    let turn = 1;

    function increaseTurn() {
        turn++;
        return turn;
    }

    function decreaseTurn() {
        turn--;
        return turn;
    }

    function getTurn() {
        return turn;
    }

    return { increaseTurn, decreaseTurn, getTurn };
}

// const turn = createTurn();

function gameController() {
    const playerOne = createPlayer("Jake", "X", 1);
    const playerTwo = createPlayer("Elle", "O", 2);
    const turn = createTurn();

    // let currentPlayer = playerOne;

    function playRound() {
        if (turn.getTurn() == 1) {
            // currentPlayer = playerOne;
            board.placeMark(playerOne.getChoice(), playerOne.getMark());
            turn.increaseTurn();
        } else if (turn.getTurn() == 2) {
            // currentPlayer = playerTwo;
            board.placeMark(playerTwo.getChoice(), playerTwo.getMark());
            turn.decreaseTurn();
        }
    }

    return { playRound };
};

const result = gameController();
result.playRound();

for (let i = 0; i < 5; i++) {
    result.playRound();
}
console.log(result)

console.log(board.getBoard())








// console.log(`${board[0]}|${board[1]}|${board[2]}`);
// console.log(`${createGameBoard().getBoard()[0]}|${createGamegetBoardtBoard${createGameBoard().board[2]}`);
console.log(`${board.getBoard()[0]}|${board.getBoard()[1]}|${board.getBoard()[2]}`)
console.log(`${board.getBoard()[3]}|${board.getBoard()[4]}|${board.getBoard()[5]}`)
console.log(`${board.getBoard()[6]}|${board.getBoard()[7]}|${board.getBoard()[8]}`)


