
import { useEffect, useRef } from 'react'

function optionClass(i, answer, correct) {
  if (answer === null) {
    return 'cursor-pointer border-stone-300 hover:border-[#8B1C2C]'
  }

  if (i === correct) return 'border-teal-600 bg-teal-50'
  if (i === answer) return 'border-red-500 bg-red-50'

  return 'border-stone-200 opacity-50'
}

function Question({
  question,
  answer,
  isLast,
  dispatch,
  lifelineUsed,
  hiddenOptions,
}) {
  const nextRef = useRef(null)

  useEffect(() => {
    if (answer !== null) {
      nextRef.current?.focus()
    }
  }, [answer])

  // Answer using keyboard numbers 1–4
  useEffect(() => {
    function handleKeyDown(event) {
      if (answer !== null) return

      const number = Number(event.key)
      const optionIndex = number - 1

      if (
        number >= 1 &&
        number <= 4 &&
        question.options[optionIndex] !== undefined &&
        !hiddenOptions.includes(optionIndex)
      ) {
        dispatch({ type: 'answer', answer: optionIndex })
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [answer, question.options, hiddenOptions, dispatch])

  const nextLabel = isLast ? 'Finish' : 'Next'

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-5 text-xl font-semibold">
        {question.question}
      </h2>

      <div className="flex flex-col gap-3">
        {question.options.map((option, i) => {
          if (hiddenOptions.includes(i)) return null

          return (
            <button
              key={option}
              type="button"
              disabled={answer !== null}
              onClick={() =>
                dispatch({ type: 'answer', answer: i })
              }
              className={
                'rounded-lg border-2 px-4 py-3 text-left ' +
                optionClass(i, answer, question.answer)
              }
            >
              <span className="mr-2 font-bold">{i + 1}.</span>
              {option}
            </button>
          )
        })}
      </div>

      {answer === null && (
        <button
          type="button"
          disabled={lifelineUsed}
          onClick={() => dispatch({ type: 'lifeline' })}
          className="mt-4 rounded-lg border border-[#8B1C2C] px-4 py-2 font-semibold text-[#8B1C2C] hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {lifelineUsed ? '50/50 Used' : 'Use 50/50 Lifeline'}
        </button>
      )}

      {answer !== null && (
        <button
          ref={nextRef}
          type="button"
          onClick={() => dispatch({ type: 'next' })}
          className="mt-5 w-full cursor-pointer rounded-lg bg-[#8B1C2C] py-3 font-semibold text-white hover:bg-[#6E1522]"
        >
          {nextLabel}
        </button>
      )}
    </div>
  )
}

export default Question
