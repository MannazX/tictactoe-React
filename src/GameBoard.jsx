import Square from "./Square"
import CalcWinner from "./CalcWinner";

function GameBoard({xIsNext, squares, onPlay}) {

    function handleClicked(indx) {
        
        if (squares[indx] || CalcWinner(squares)) {
            return;
        }
        const nextSquares = squares.slice();
        if (xIsNext) {
            nextSquares[indx] = 'X';
        }
        else {
            nextSquares[indx] = 'O';
        }
        onPlay(nextSquares);
    }
    const winner = CalcWinner(squares);
    let status;
    if (winner) {
        status = "Winner " + winner;
    }
    else {
        status = "Next Player " + (xIsNext ? 'X' : 'O')
    }

    return (
        <>
            <div className="status">{status}</div>
            <div className="board-row">
                <Square value={squares[0]} onSquareClick={() => handleClicked(0)}/>
                <Square value={squares[1]} onSquareClick={() => handleClicked(1)}/>
                <Square value={squares[2]} onSquareClick={() => handleClicked(2)}/>
            </div>
            <div className="board-row">
                <Square value={squares[3]} onSquareClick={() => handleClicked(3)}/>
                <Square value={squares[4]} onSquareClick={() => handleClicked(4)}/>
                <Square value={squares[5]} onSquareClick={() => handleClicked(5)}/>
            </div>
            <div className="board-row">
                <Square value={squares[6]} onSquareClick={() => handleClicked(6)}/>
                <Square value={squares[7]} onSquareClick={() => handleClicked(7)}/>
                <Square value={squares[8]} onSquareClick={() => handleClicked(8)}/>
            </div>
        </>
    )
}

export default GameBoard;
