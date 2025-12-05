import PointBar from './ui/PointBar'

export default function Header({ playersScore }) {
  return (
    <header className="absolute w-full top-0 bg-deep-space py-4">
      <div className="container mx-auto text-sky-blue font-bold text-4xl px-4">
        <div className="flex justify-between items-center">
          {/* Left */}
          <div className="flex gap-5 items-center">
            <div>X</div>
            <div className="flex gap-1 items-center">
              {Array(playersScore['X'])
                .fill(0)
                .map((_, i) => (
                  <PointBar key={i} index={i} />
                ))}
            </div>
          </div>
          {/* Right */}
          <div className="flex gap-5 items-center">
            <div className="order-1">O</div>
            <div className="flex gap-1 items-center flex-row-reverse">
              {Array(playersScore['O'])
                .fill(0)
                .map((_, i) => (
                  <PointBar key={i} index={i} />
                ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
