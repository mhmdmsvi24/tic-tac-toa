import './App.css'

import Board from './components/Board'
import EventModal from './components/EventModal'
import Header from './components/Header'
import PlayerTurn from './components/ui/PlayerTurn'
import PrideConfetti from './components/ui/PrideConfetti'
import { checkWinner } from './utils/helpers'
import { useState } from 'react'

export default function App() {
  // --- Board Data ---
  const initialBoard = Array(9).fill(null)
  const [board, setBoard] = useState(initialBoard)
  // --- Player Turns ---
  const [xTurn, setXTurn] = useState(true)
  let player = xTurn ? 'X' : 'O'

  let winner = checkWinner(board, player)
  let status = winner ? `${winner} WON The Round` : `${player}`
  // --- Each Player Data ---
  const initialScores = { X: 0, O: 0 }
  const [playersScore, setPlayersScore] = useState(initialScores)
  const [showWinModal, setShowWinModal] = useState(false)
  // --- Confetti ---
  const [showConfetti, setShowConfetti] = useState(false)

  function restartGame() {
    setShowWinModal(!showWinModal)
    setBoard(initialBoard)

    setPlayersScore(initialScores)
  }

  function nextRound(winnerPlayer) {
    setBoard(initialBoard)

    setPlayersScore((prev) => ({
      ...prev,
      [winnerPlayer]: prev[winnerPlayer] + 1,
    }))
  }

  return (
    <>
      {showConfetti && <PrideConfetti side={winner == 'X' ? 'left' : 'right'} />}
      <Header playersScore={playersScore} />
      <main className="h-svh flex flex-col items-center justify-center gap-4 bg-sky-blue">
        <PlayerTurn status={status} />
        <Board
          board={board}
          setBoard={setBoard}
          setXTurn={setXTurn}
          player={player}
          setShowWinModal={setShowWinModal}
          nextRound={nextRound}
          setShowConfetti={setShowConfetti}
        />
        <EventModal visibility={showWinModal} restartButton={restartGame} nextRoundButton={nextRound} data={winner} />
      </main>
    </>
  )
}
