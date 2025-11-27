export function checkWinner(board, turn) {
    const winSituations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    for (const situation of winSituations) {
        const [t1, t2, t3] = situation
        if (board[t1] == turn && board[t2] == turn && board[t3] == turn) return turn
    }

    return false
}
