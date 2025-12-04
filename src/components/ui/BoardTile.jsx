import { useEffect } from 'react'
import { useRef } from 'react'

function BoardTile({ children, handleSquareClick }) {
  const buttonRef = useRef(null)

  function handleClick() {
    buttonRef.current.disabled = true
    buttonRef.current.classList.add('brutalism-active')
    handleSquareClick()
  }

  useEffect(() => {
    if (!children) {
      buttonRef.current.disabled = false
      buttonRef.current.classList.remove('brutalism-active')
    }
  }, [children])

  return (
    <button
      className="p-1 font-bold text-6xl bg-amber-flame text-blue-500/75 aspect-square rounded-xl disabled:text-blue-green/50 disabled:bg-deep-space overflow-hidden brutalism brutalism-effect"
      ref={buttonRef}
      onClick={handleClick}
    >
      {children}
    </button>
  )
}

export default BoardTile
