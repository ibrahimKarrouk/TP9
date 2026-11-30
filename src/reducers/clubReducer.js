// step2_1_b
import { ADD_CLUB, UPDATE_CLUB } from '../actions/actionTypes';
import { initialClubs } from '../data/initialData';

const initialState = { clubs: initialClubs };

const clubReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_CLUB:
      return {
        ...state,
        clubs: [...state.clubs, { ...action.payload, id: state.clubs.length + 1 }],
      };
    case UPDATE_CLUB: {
      const index = state.clubs.findIndex((c) => c.id === action.payload.id);
      state.clubs[index] = action.payload;
      return state;
    }
    default:
      return state;
  }
};

export default clubReducer;
