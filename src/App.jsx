import "./App.css";

import Square from "./components/Square";
import { checkWinner } from "./utils/helpers";
import { useState } from "react";

export default function App() {
    const [board, setBoard] = useState(Array(9).fill(null))
    const [xTurn, setXTurn] = useState(true)
    let player = xTurn ? 'X' : 'O'

    function handleSquareClick(squareKey) {
        if (board[squareKey]) return;

        const newBoard = board.slice();
        newBoard[squareKey] = player;

        if (checkWinner(newBoard, player)) {
            setBoard(newBoard);
            return;
        }

        setBoard(newBoard);
        setXTurn(!xTurn);
    }

    let winner = checkWinner(board, player)
    let status = winner ? `${player} Won` : `${player}'s turn`

    return (
        <main className="h-svh flex flex-col items-center justify-center gap-4">
            <div className="flex items-center justify-center brutalism rounded-lg">
                <div className="text-white font-bold text-6xl w-[500px] py-2 px-4 bg-blue-400 rounded-lg text-center">
                    <p>{status}</p>
                </div>
            </div>
            <div className="mx-auto">
                <div className="grid grid-cols-3 w-[500px] gap-3 h-fit">
                    {
                        Object.entries(board).map(
                            ([k, v]) =>
                                <Square key={k}
                                    handleSquareClick={() => handleSquareClick(k)}
                                >
                                    {v}
                                </Square>
                        )
                    }
                </div>
            </div>
        </main>
    )
}
