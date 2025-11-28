import './App.css'

import Board from './components/Board'
import EventModal from './components/EventModal'
import PlayerTurn from './components/PlayerTurn'
import { checkWinner } from './utils/helpers'
import { useState } from 'react'

export default function App() {
  // --- Board Data ----
  const initialBoard = Array(9).fill(null)
  const [board, setBoard] = useState(initialBoard)
  // --- Player Turns ----
  const [xTurn, setXTurn] = useState(true)
  let player = xTurn ? 'X' : 'O'

  let winner = checkWinner(board, player)
  let status = winner ? `...` : `${player}'s turn`

  const [showWinModal, setShowWinModal] = useState(false)

  function restartGame() {
    setShowWinModal(!showWinModal)
    setBoard(initialBoard)
    setXTurn(true)
  }

  function nextRound() {}

  return (
    <main className="h-svh flex flex-col items-center justify-center gap-4 bg-sky-blue">
      <PlayerTurn status={status} />
      <Board board={board} setBoard={setBoard} setXTurn={setXTurn} player={player} setShowWinModal={setShowWinModal} />
      <EventModal visibility={showWinModal} restartButton={restartGame} nextRoundButton={nextRound} data={winner} />
    </main>
  )
}
