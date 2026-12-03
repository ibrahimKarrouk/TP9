import { MATCH_ADD, MATCH_UPDATE } from '../actions/actionTypes';
import { initialMatchs } from '../data/initialData';
import { getNextId } from '../selectors';

const initialState = { matchs: initialMatchs };

const matchReducer = (state = initialState, action) => {
  switch (action.type) {
    case MATCH_ADD:
      return { ...state, matchs: [...state.matchs, { ...action.payload, id: getNextId(state.matchs) }] };
    case MATCH_UPDATE:
      return { ...state, matchs: state.matchs.map((m) => (m.id === action.payload.id ? action.payload : m)) };
    default:
      return state;
  }
};

export default matchReducer;
