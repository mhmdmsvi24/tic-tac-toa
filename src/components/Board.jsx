import BoardTile from './ui/BoardTile'
import { checkWinner } from '../utils/helpers'

export default function Board({ board, setBoard, setXTurn, player, nextRound, setShowConfetti }) {
  function handleSquareClick(tileID) {
    if (board[tileID]) return

    const newBoard = board.slice()
    newBoard[tileID] = player

    if (checkWinner(newBoard, player)) {
      setBoard(newBoard)
      setShowConfetti(true)

      // Go to next run with a delay to be able to update the board
      setTimeout(() => {
        setShowConfetti(false)
        nextRound(player)
      }, 5000)

      return
    }

    setBoard(newBoard)
    setXTurn((prev) => !prev)
  }

  return (
    <div className="mx-auto">
      <div className="grid grid-cols-3 w-[500px] gap-3 h-fit">
        {board.map((val, ind) => (
          <BoardTile key={ind} handleSquareClick={() => handleSquareClick(ind)}>
            {val}
          </BoardTile>
        ))}
      </div>
    </div>
  )
}
