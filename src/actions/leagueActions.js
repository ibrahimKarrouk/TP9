import {
  LEAGUES_FETCH_REQUEST,
  LEAGUES_FETCH_SUCCESS,
  LEAGUES_FETCH_FAILURE,
  LEAGUE_ADD,
  LEAGUE_UPDATE,
} from './actionTypes';

const API_URL = 'https://worldcup26.ir/get/soccer/leagues';
const API_TIMEOUT = 8000;
const API_MAX_LEAGUES = 10;

const textOf = (value) => {
  if (typeof value === 'string' || typeof value === 'number') return String(value).trim();
  if (value && typeof value === 'object' && typeof value.name === 'string') return value.name.trim();
  return '';
};

// The list can be at the top level or inside a property of the answer.
const extractList = (data) => {
  if (Array.isArray(data)) return data;
  if (data && typeof data === 'object') {
    const keys = ['leagues', 'data', 'results', 'response', 'items'];
    for (let i = 0; i < keys.length; i += 1) {
      const value = data[keys[i]];
      if (Array.isArray(value)) return value;
      if (value && Array.isArray(value.leagues)) return value.leagues;
    }
  }
  return [];
};

// Turns one item of the API answer into the shape used by the app (without id and status).
const mapApiLeague = (item) => {
  if (!item || typeof item !== 'object') return null;

  const name = textOf(item.name) || textOf(item.league_name) || textOf(item.title);
  if (!name) return null;

  const season = textOf(item.season) || textOf(item.season_name) || name;
  const yearText =
    textOf(item.year) ||
    textOf(item.season_year) ||
    (item.season && typeof item.season === 'object' ? textOf(item.season.year) : '') ||
    season;
  const yearMatch = yearText.match(/(19|20)\d{2}/);

  return {
    name,
    country: textOf(item.country) || textOf(item.country_name) || textOf(item.area),
    season,
    year: yearMatch ? Number(yearMatch[0]) : null,
  };
};

export const mapApiLeagues = (data) => {
  const seen = new Set();
  const leagues = [];
  extractList(data).forEach((item) => {
    const league = mapApiLeague(item);
    if (league && !seen.has(league.name.toLowerCase())) {
      seen.add(league.name.toLowerCase());
      leagues.push(league);
    }
  });
  return leagues.slice(0, API_MAX_LEAGUES);
};

// Thunk: request -> success / failure. On failure the seed leagues stay in the store.
export const fetchLeagues = () => async (dispatch) => {
  dispatch({ type: LEAGUES_FETCH_REQUEST });

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), API_TIMEOUT) : null;

  try {
    const response = await fetch(API_URL, controller ? { signal: controller.signal } : undefined);
    if (!response.ok) {
      throw new Error(`Réponse ${response.status}`);
    }
    const data = await response.json();
    dispatch({ type: LEAGUES_FETCH_SUCCESS, payload: mapApiLeagues(data) });
  } catch (error) {
    const message = error && error.name === 'AbortError' ? "L'API ne répond pas (délai dépassé)" : (error && error.message) || 'Erreur inconnue';
    dispatch({ type: LEAGUES_FETCH_FAILURE, payload: message });
  } finally {
    if (timer) clearTimeout(timer);
  }
};

export const addLeague = (league) => ({ type: LEAGUE_ADD, payload: league });

export const updateLeague = (league) => ({ type: LEAGUE_UPDATE, payload: league });
