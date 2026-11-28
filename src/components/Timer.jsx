
import { useEffect } from 'react'

function Timer({ secondsLeft, dispatch }) {
  useEffect(() => {
    const id = setInterval(() => {
      dispatch({ type: 'tick' })
    }, 1000)

    return () => clearInterval(id)
  }, [dispatch])

  const time = Number.isFinite(secondsLeft) ? secondsLeft : 0

  const minutes = Math.floor(time / 60)
  const seconds = String(time % 60).padStart(2, '0')

  let color = 'text-stone-600'

  if (time <= 10) {
    color = 'text-red-600'
  }

  return (
    <p className={'mb-2 text-right font-mono text-lg font-semibold ' + color}>
      ⏱ {minutes}:{seconds}
    </p>
  )
}

export default Timer
