
export const initialState = {
  questions: [],
  status: 'loading',
  index: 0,
  answer: null,
  points: 0,
}

export function quizReducer(state, action) {
  switch (action.type) {
    case 'loaded':
      return {
        ...state,
        questions: action.questions,
        status: 'ready',
      }

    case 'failed':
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
      }

    case 'answer': {
      if (state.answer !== null) return state

      const question = state.questions[state.index]
      const points =
        state.points + (action.option === question.answer ? 10 : 0)

      return {
        ...state,
        answer: action.option,
        points,
      }
    }

    case 'next':
      if (state.index + 1 === state.questions.length) {
        return {
          ...state,
          status: 'finished',
        }
      }

      return {
        ...state,
        index: state.index + 1,
        answer: null,
      }

    case 'restart':
      return {
        ...state,
        status: 'ready',
      }

    default:
      throw new Error('Unknown action: ' + action.type)
  }
}
