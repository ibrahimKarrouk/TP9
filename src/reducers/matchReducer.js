// step2_1_d
import { ADD_MATCH, UPDATE_MATCH } from '../actions/actionTypes';
import { initialMatchs } from '../data/initialData';

const initialState = { matchs: initialMatchs };

const matchReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_MATCH:
      return {
        ...state,
        matchs: [...state.matchs, { ...action.payload, id: state.matchs.length + 1 }],
      };
    case UPDATE_MATCH:
      return {
        ...state,
        matchs: state.matchs.map((m) => (m.id === action.payload.id ? action.payload : m)),
      };
    default:
      return state;
  }
};

export default matchReducer;
