import Button from './ui/Button'

const EventModal = ({ visibility, restartButton, nextRoundButton, data }) => {
  return (
    <div
      className={`w-full h-svh absolute grid place-items-center
      ${visibility ? 'flex' : 'hidden'}`}
    >
      {/* ---- Back drop ---- */}
      <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] bg-white opacity-10 w-full h-full"></div>
      {/* ---- Acutal modal ---- */}
      <div className="bg-sky-blue w-3/6 aspect-video p-4 rounded-xl overflow-hidden z-10 flex flex-col brutalism-md">
        {/* Close button */}
        {/* <div className="basis-[10%] text-right font-bold text-2xl w-fit ml-auto cursor-pointer">
          &#x2715;
        </div> */}
        <div className="h-full font-bold text-4xl text-center flex flex-col justify-between items-center">
          {/* Top description */}
          <div className="flex justify-center items-center h-full">{data} WON</div>
          {/* Buttons */}
          <div className="flex justify-between items-center gap-4 w-full">
            <Button onClick={restartButton}>Restart</Button>
            <Button onClick={nextRoundButton}>Next Round</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventModal
