import { useRef } from 'react'

export default function PointBar() {
  // eslint-disable-next-line react-hooks/purity
  const leftOrRight = useRef(Math.random() > 0.5 ? '-rotate-20' : 'rotate-20')
  console.log(leftOrRight)

  return <div className={`h-7 w-3 bg-amber-flame rounded-sm ${leftOrRight.current}`}></div>
}
