import "./App.css";

import Board from "./components/Board";
import PlayerTurn from "./components/PlayerTurn";
import { checkWinner } from "./utils/helpers";
import { useState } from "react";

export default function App() {
    const [board, setBoard] = useState(Array(9).fill(null))
    const [xTurn, setXTurn] = useState(true)
    let player = xTurn ? 'X' : 'O'

    let winner = checkWinner(board, player)
    let status = winner ? `${player} WON` : `${player}'s turn`

    return (
        <main className="h-svh flex flex-col items-center justify-center gap-4 bg-sky-blue">
            <PlayerTurn status={status} />
            <Board board={board} setBoard={setBoard} setXTurn={setXTurn} player={player}/>
        </main>
    )
}
