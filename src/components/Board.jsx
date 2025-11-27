import BoardTile from "./BoardTile";
import { checkWinner } from "../utils/helpers";

export default function Board({ board, setBoard, setXTurn, player }) {
    function handleSquareClick(tileID) {
        if (board[tileID]) return;

        const newBoard = board.slice();
        newBoard[tileID] = player;

        if (checkWinner(newBoard, player)) {
            setBoard(newBoard);
            return;
        }

        setBoard(newBoard);
        setXTurn(prev => !prev);
    }

    return (
        <div className="mx-auto">
            <div className="grid grid-cols-3 w-[500px] gap-3 h-fit">
                {
                    Object.entries(board).map(
                        ([k, v]) =>
                            <BoardTile key={k}
                                handleSquareClick={() => handleSquareClick(k)}
                            >
                                {v}
                            </BoardTile>
                    )
                }
            </div>
        </div>
    )
}
