import { MATCH_ADD, MATCH_UPDATE } from './actionTypes';

export const addMatch = (match) => ({ type: MATCH_ADD, payload: match });

export const updateMatch = (match) => ({ type: MATCH_UPDATE, payload: match });
