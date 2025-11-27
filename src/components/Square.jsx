import { useRef } from "react";

function Square({ children, handleSquareClick }) {
    const buttonRef = useRef(null)

    function handleClick() {
        buttonRef.current.disabled = true
        buttonRef.current.classList.add("brutalism-active")
        handleSquareClick()
    }

    return (
        <button
            className='p-1 font-bold text-6xl bg-yellow-500 text-blue-500/75 aspect-square rounded-xl disabled:bg-gray-400 disabled:text-blue-800 overflow-hidden brutalism brutalism-effect'
            ref={buttonRef} onClick={handleClick}
        >
            {children}
        </button >
    );
}

export default Square
