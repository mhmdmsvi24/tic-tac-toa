import { useEffect, useState } from 'react'

import Confetti from 'react-confetti'

export default function PrideConfetti({ side = 'left' }) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  const prideColors = ['#E40303', '#FF8C00', '#FFED00', '#008026', '#24408E', '#732982']

  // spawn zone (left 25% or right 25% of screen)
  const spawnStyle =
    side === 'left'
      ? { left: 0, width: window.innerWidth * 0.5 }
      : { left: window.innerWidth * 0.5, width: window.innerWidth * 0.5 }

  return (
    <div
      className="pointer-events-none fixed top-0 h-full z-9999 overflow-hidden"
      style={{ ...spawnStyle, height: window.innerHeight }}
    >
      <Confetti
        width={spawnStyle.width}
        height={window.innerHeight}
        numberOfPieces={120}
        recycle={true}
        colors={prideColors}
        gravity={0.9} // fast vertical fall
        wind={0} // no sideways movement
        initialVelocityX={0} // no random sideways
        initialVelocityY={15} // straight down
      />
    </div>
  )
}
