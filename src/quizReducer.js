
export const initialState = {
  questions: [],
  allQuestions: [],
  status: 'loading',
  index: 0,
  answer: null,
  points: 0,
  secondsLeft: 0,
  lifelineUsed: false,
  hiddenOptions: [],
}

export function quizReducer(state, action) {
  switch (action.type) {
    case 'dataReceived':
      return {
        ...state,
        questions: action.payload,
        allQuestions: action.payload,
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
        questions: action.questions ?? state.allQuestions,
        status: 'active',
        index: 0,
        answer: null,
        points: 0,
        secondsLeft:
          state.allQuestions.length * action.secondsPerQuestion,
        lifelineUsed: false,
        hiddenOptions: [],
      }

    case 'answer': {
      const question = state.questions[state.index]

      if (state.answer !== null) return state

      return {
        ...state,
        answer: action.answer,
        points:
          action.answer === question.answer
            ? state.points + (question.points ?? 10)
            : state.points,
      }
    }

    case 'lifeline': {
      if (state.lifelineUsed || state.answer !== null) {
        return state
      }

      const question = state.questions[state.index]

      const wrongOptions = question.options
        .map((_, i) => i)
        .filter((i) => i !== question.answer)

      return {
        ...state,
        lifelineUsed: true,
        hiddenOptions: wrongOptions.slice(0, 2),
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
        hiddenOptions: [],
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
        questions: state.allQuestions,
        allQuestions: state.allQuestions,
        status: 'ready',
      }

    default:
      throw new Error(`Unknown action type: ${action.type}`)
  }
}
