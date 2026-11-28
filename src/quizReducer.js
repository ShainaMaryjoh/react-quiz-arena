
export const initialState = {
  questions: [],
  status: 'loading',
  index: 0,
  answer: null,
  points: 0,
  secondsLeft: 0,
}

export function quizReducer(state, action) {
  switch (action.type) {
    case 'dataReceived':
      return {
        ...state,
        questions: action.payload,
        status: 'ready',
      }

    case 'dataFailed':
      return {
        ...state,
        status: 'error',
      }

    case 'start':
      return {
        ...state,
        status: 'active',
        index: 0,
        answer: null,
        points: 0,
        secondsLeft:
          state.questions.length * action.secondsPerQuestion,
      }

    case 'answer': {
      const question = state.questions[state.index]

      return {
        ...state,
        answer: action.answer,
        points:
          action.answer === question.answer
            ? state.points + (question.points ?? 10)
            : state.points,
      }
    }

    case 'next':
      return {
        ...state,
        index:
          state.index === state.questions.length - 1
            ? state.index
            : state.index + 1,
        answer: null,
        status:
          state.index === state.questions.length - 1
            ? 'finished'
            : 'active',
      }

    case 'tick':
      return {
        ...state,
        secondsLeft: Math.max(0, state.secondsLeft - 1),
        status:
          state.secondsLeft <= 1
            ? 'finished'
            : state.status,
      }

    case 'restart':
      return {
        ...initialState,
        questions: state.questions,
        status: 'ready',
      }

    default:
      throw new Error(`Unknown action type: ${action.type}`)
  }
}
