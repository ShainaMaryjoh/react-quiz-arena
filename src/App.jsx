
import { useEffect, useReducer } from 'react'
import PlayerCard from './bughunt/PlayerCard.jsx'

import { quizReducer, initialState } from './quizReducer.js'
import { useLocalStorage } from './useLocalStorage.js'
import { SettingsContext } from './SettingsContext.js'

import Header from './components/Header.jsx'
import Message from './components/Message.jsx'
import StartScreen from './components/StartScreen.jsx'
import Question from './components/Question.jsx'
import Progress from './components/Progress.jsx'
import FinishScreen from './components/FinishScreen.jsx'
import Timer from './components/Timer.jsx'

function App() {
  const [state, dispatch] = useReducer(quizReducer, initialState)

  const {
    questions,
    allQuestions,
    status,
    index,
    answer,
    points,
    secondsLeft,
    lifelineUsed,
    hiddenOptions,
  } = state

  const [scores, setScores] = useLocalStorage('leaderboard', [])

  const [difficulty, setDifficulty] = useLocalStorage(
    'difficulty',
    'normal'
  )

  useEffect(() => {
    fetch('/questions.json')
      .then((res) => {
        if (!res.ok) throw new Error('Could not load questions')
        return res.json()
      })
      .then((data) =>
        dispatch({ type: 'dataReceived', payload: data })
      )
      .catch(() => dispatch({ type: 'dataFailed' }))
  }, [])

  function handleSave(name, points) {
    setScores((currentScores) => [
      ...currentScores,
      {
        id: Date.now(),
        name,
        points,
        difficulty,
      },
    ])
  }

  return (
    <SettingsContext value={{ difficulty, setDifficulty }}>
      <div className="min-h-screen bg-stone-100 text-stone-800">
        <main className="mx-auto max-w-xl px-6 py-10">
          <Header />
          <PlayerCard />

          {status === 'loading' && (
            <Message text="Loading questions..." />
          )}

          {status === 'error' && (
            <Message text="Could not load the questions." />
          )}

          {status === 'ready' && (
            <StartScreen
              count={allQuestions.length}
              questions={allQuestions}
              scores={scores}
              dispatch={dispatch}
            />
          )}

          {status === 'active' && (
            <>
              <Timer
                secondsLeft={secondsLeft}
                dispatch={dispatch}
              />

              <Progress
                index={index}
                total={questions.length}
                points={points}
                answer={answer}
              />

              <Question
                question={questions[index]}
                answer={answer}
                isLast={index === questions.length - 1}
                dispatch={dispatch}
                lifelineUsed={lifelineUsed}
                hiddenOptions={hiddenOptions}
              />
            </>
          )}

          {status === 'finished' && (
            <FinishScreen
              points={points}
              maxPoints={questions.length * 10}
              timeUp={secondsLeft === 0}
              scores={scores}
              onSave={handleSave}
              dispatch={dispatch}
            />
          )}
        </main>
      </div>
    </SettingsContext>
  )
}

export default App
