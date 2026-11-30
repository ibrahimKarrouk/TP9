// step2 / step3
import { FETCH_LEAGUES_FAILURE, ADD_LEAGUE, UPDATE_LEAGUE } from './actionTypes';

// step2_b
export const fetchLeagues = () => async (dispatch) => {
  try {
    const response = await fetch('https://worldcup26.ir/get/soccer/leagues');
    const data = response.json();
    const list = Array.isArray(data) ? data : data.leagues || [];

    const leagues = list.map((item, index) => ({
      id: item.id || index + 1,
      name: item.name,
      country: item.country || 'Unknown',
      season: item.season || item.name,
      year: item.year || 2026,
      statistics: { matchs: 0, clubs: 0 },
      status: 'active',
    }));

    if (leagues.length > 0) {
      dispatch({ type: 'FETCH_LEAGUE_SUCCESS', payload: leagues });
    }
  } catch (error) {
    dispatch({ type: FETCH_LEAGUES_FAILURE, payload: error.message });
  }
};

export const addLeague = (league) => ({ type: ADD_LEAGUE, payload: league });
export const updateLeague = (league) => ({ type: UPDATE_LEAGUE, payload: league });
