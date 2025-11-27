import './App.css'

import { useRef, useState } from 'react';

let boardData = {
    "1": "",
    "2": "",
    "3": "",
    "4": "",
    "5": "",
    "6": "",
    "7": "",
    "8": "",
    "9": "",

}

function Square({ children, boardData, setBoardData, boardId, turn, setTurn, checkWinner }) {
    const buttonRef = useRef(null)

    function handleClick() {
        setBoardData((prev) => {
            let newBoard = Object.assign({}, prev)
            newBoard[boardId] = turn

            checkWinner(newBoard)
            return newBoard
        })
        setTurn(prev => prev == "X" ? "O" : "X")
        buttonRef.current.disabled = true
    }

    return (
        <button
            className='p-1 font-bold text-6xl text-blue-500/75 aspect-square border border-black rounded-lg disabled:bg-gray-400 disabled:text-blue-800'
            onClick={handleClick}
            ref={buttonRef}
        >
            {children}
        </button>
    );
}

function App() {
    const [board, setBoard] = useState(boardData)
    const [turn, setTurn] = useState("X")
    const [winner, setWinner] = useState(false)

    function checkWinner(board) {
        if (board["1"] == board["2"] && board["2"] == board["3"]) {
            setWinner(!winner)
        }
    }

    return (
        <main className='h-svh grid place-items-center'>
            <div>{winner && `${turn} Won the Game` || `It's ${turn} turn`}</div>
            <div className="grid grid-cols-3 w-[400px] aspect-square gap-2">
                {/*  */}
                {Object.entries(board).map(
                    ([k, v]) =>
                        <Square boardData={board} setBoardData={setBoard} boardId={k}
                            turn={turn} setTurn={setTurn} checkWinner={checkWinner} key={k}>
                            {v}
                        </Square>
                )}
                {/*  */}
            </div>
        </main>
    )
}

export default App
