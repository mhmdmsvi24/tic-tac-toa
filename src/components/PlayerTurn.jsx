export default function PlayerTurn({ status }) {
    return (
        <div className="flex items-center justify-center brutalism rounded-lg">
            <div className="text-white font-bold text-6xl w-[500px] py-2 px-4 bg-deep-space rounded-lg text-center">
                <p>{status}</p>
            </div>
        </div>
    )
}
