// step2 / step3
import { FETCH_LEAGUES_SUCCESS, FETCH_LEAGUES_FAILURE, ADD_LEAGUE, UPDATE_LEAGUE } from './actionTypes';

// step2_b
export const fetchLeagues = () => async (dispatch) => {
  try {
    const response = await fetch('https://worldcup26.ir/get/soccer/leagues');
    if (!response.ok) throw new Error(`API error ${response.status}`);
    const data = await response.json();
    const list = Array.isArray(data) ? data : data.leagues || [];

    const leagues = list.map((item, index) => ({
      id: Number(item.id) || index + 1,
      name: item.name,
      country: item.country || 'Unknown',
      season: item.season?.display_name || item.name,
      year: item.season?.year || 2026,
      statistics: { matchs: 0, clubs: 0 },
      status: 'active',
    }));

    dispatch({ type: FETCH_LEAGUES_SUCCESS, payload: leagues });
  } catch (error) {
    dispatch({ type: FETCH_LEAGUES_FAILURE, payload: error.message });
  }
};

export const addLeague = (league) => ({ type: ADD_LEAGUE, payload: league });
export const updateLeague = (league) => ({ type: UPDATE_LEAGUE, payload: league });
