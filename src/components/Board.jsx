import BoardTile from './BoardTile'
import { checkWinner } from '../utils/helpers'

export default function Board({ board, setBoard, setXTurn, player, setShowWinModal }) {
  function handleSquareClick(tileID) {
    if (board[tileID]) return

    const newBoard = board.slice()
    newBoard[tileID] = player

    if (checkWinner(newBoard, player)) {
      setBoard(newBoard)
      setShowWinModal((prev) => !prev)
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
