import { CLUB_ADD, CLUB_UPDATE } from './actionTypes';

export const addClub = (club) => ({ type: CLUB_ADD, payload: club });

export const updateClub = (club) => ({ type: CLUB_UPDATE, payload: club });
