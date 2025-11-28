export default function Button({ children, ...props }) {
  return (
    <button
      className="brutalism brutalism-effect bg-amber-flame font-bold text-2xl rounded-lg px-2 py-1 w-full"
      {...props}
    >
      {children}
    </button>
  )
}
