export default function PlayerTurn({ status }) {
  return (
    <div className="flex items-center justify-center brutalism rounded-lg bg-deep-space">
      <div className="text-white font-bold text-6xl w-[500px] py-2 px-4 text-center">
        <p>{status}</p>
      </div>
    </div>
  )
}
