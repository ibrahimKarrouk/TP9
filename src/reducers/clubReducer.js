import { CLUB_ADD, CLUB_UPDATE } from '../actions/actionTypes';
import { initialClubs } from '../data/initialData';
import { getNextId } from '../selectors';

const initialState = { clubs: initialClubs };

const clubReducer = (state = initialState, action) => {
  switch (action.type) {
    case CLUB_ADD:
      return { ...state, clubs: [...state.clubs, { ...action.payload, id: getNextId(state.clubs) }] };
    case CLUB_UPDATE:
      return { ...state, clubs: state.clubs.map((c) => (c.id === action.payload.id ? action.payload : c)) };
    default:
      return state;
  }
};

export default clubReducer;
