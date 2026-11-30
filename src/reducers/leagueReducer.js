// step2_1_a
import { FETCH_LEAGUES_SUCCESS, FETCH_LEAGUES_FAILURE, ADD_LEAGUE, UPDATE_LEAGUE } from '../actions/actionTypes';
import { initialLeagues } from '../data/initialData';

const initialState = {
  leagues: initialLeagues,
  error: null,
};

const leagueReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_LEAGUES_SUCCESS:
      return { ...state, leagues: action.payload, error: null };
    case FETCH_LEAGUES_FAILURE:
      return { ...state, error: action.payload };
    case ADD_LEAGUE:
      return {
        ...state,
        leagues: [
          ...state.leagues,
          { ...action.payload, id: state.leagues.length + 1, statistics: { matchs: 0, clubs: 0 } },
        ],
      };
    case UPDATE_LEAGUE:
      return {
        ...state,
        leagues: state.leagues.map((l) => (l.id === action.payload.leagueId ? action.payload : l)),
      };
    default:
      return state;
  }
};

export default leagueReducer;
