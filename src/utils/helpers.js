import confetti from 'canvas-confetti'

export function Confetti(dir = 'left') {
  // total time the effect runs
  const duration = 1000
  const endTime = Date.now() + duration
  // ms between bursts
  const delay = 50
  let lastShot = 0
  // the text confetti for each player (X, O)
  const scalar = 1.3
  const xShape = confetti.shapeFromText({ text: '✖', scalar })
  const oShape = confetti.shapeFromText({ text: '〇', scalar })
  const colors = ['#023047', '#ffb703', '#344e41']

  const config = {
    left: {
      particleCount: 15,
      angle: 60,
      spread: 55,
      scalar,
      shapes: [xShape],
      origin: { x: 0 },
    },
    'left-mix': {
      particleCount: 3,
      angle: 60,
      spread: 55,
      scalar: 1,
      shapes: ['star'],
      colors,
      gravity: 0.5,
      origin: { x: 0 },
    },
    right: {
      particleCount: 15,
      angle: 120,
      spread: 55,
      scalar,
      shapes: [oShape],
      origin: { x: 1 },
    },
    'right-mix': {
      particleCount: 3,
      angle: 120,
      spread: 55,
      scalar: 1,
      shapes: ['star'],
      colors,
      gravity: 0.5,
      origin: { x: 1 },
    },
  }

  ;(function frame(now) {
    // Check if we are out of time
    if (Date.now() >= endTime) return

    // Fire only if enough time has passed since last shot
    if (now - lastShot >= delay) {
      if (dir === 'left') {
        confetti({ ...config.left })
        confetti({ ...config['left-mix'] })
      } else {
        confetti({ ...config.right })
        confetti({ ...config['right-mix'] })
      }

      lastShot = now // update last fire time
    }

    // Continue animation loop
    requestAnimationFrame(frame)
  })(performance.now())
}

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
  ]

  for (const situation of winSituations) {
    const [t1, t2, t3] = situation
    if (board[t1] == turn && board[t2] == turn && board[t3] == turn) return turn
  }

  return false
}
