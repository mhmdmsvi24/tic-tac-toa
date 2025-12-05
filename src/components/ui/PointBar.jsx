import clsx from 'clsx'

const COLORS = [
  'bg-yellow-300',
  'bg-yellow-400',
  'bg-yellow-500',
  'bg-yellow-600',
  'bg-orange-500',
  'bg-orange-600',
  'bg-orange-700',
  'bg-red-500',
  'bg-red-600',
  'bg-red-700',
]

export default function PointBar({ index }) {
  const color = COLORS[Math.min(index, COLORS.length - 1)]
  return (
    <div className={clsx(color, 'h-7 w-5 rounded-sm neon-animation text-xs flex items-center justify-center')}>
      {index + 1}
    </div>
  )
}
