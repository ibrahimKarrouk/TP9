import {
  LEAGUES_FETCH_REQUEST,
  LEAGUES_FETCH_SUCCESS,
  LEAGUES_FETCH_FAILURE,
  LEAGUE_ADD,
  LEAGUE_UPDATE,
} from '../actions/actionTypes';
import { initialLeagues, LEAGUE_STATUS } from '../data/initialData';
import { getNextId } from '../selectors';

const initialState = {
  leagues: initialLeagues,
  loading: false,
  error: null,
};

// Merges the leagues of the API into the store by name, so ids used by
// clubs and matches stay valid. Unknown leagues are appended with a new id.
const mergeLeagues = (current, incoming) => {
  let leagues = current;

  incoming.forEach((item) => {
    const index = leagues.findIndex((l) => l.name.toLowerCase() === item.name.toLowerCase());

    if (index >= 0) {
      const old = leagues[index];
      const merged = {
        ...old,
        country: item.country || old.country,
        season: item.season || old.season,
        year: item.year || old.year,
      };
      leagues = leagues.map((l, i) => (i === index ? merged : l));
    } else {
      leagues = [
        ...leagues,
        {
          id: getNextId(leagues),
          name: item.name,
          country: item.country || 'Inconnu',
          season: item.season,
          year: item.year || new Date().getFullYear(),
          status: LEAGUE_STATUS.ACTIVE,
        },
      ];
    }
  });

  return leagues;
};

const leagueReducer = (state = initialState, action) => {
  switch (action.type) {
    case LEAGUES_FETCH_REQUEST:
      return { ...state, loading: true, error: null };
    case LEAGUES_FETCH_SUCCESS:
      return { ...state, loading: false, error: null, leagues: mergeLeagues(state.leagues, action.payload) };
    case LEAGUES_FETCH_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case LEAGUE_ADD:
      return { ...state, leagues: [...state.leagues, { ...action.payload, id: getNextId(state.leagues) }] };
    case LEAGUE_UPDATE:
      return {
        ...state,
        leagues: state.leagues.map((l) => (l.id === action.payload.id ? action.payload : l)),
      };
    default:
      return state;
  }
};

export default leagueReducer;
