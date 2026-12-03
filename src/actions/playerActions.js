import { PLAYER_ADD, PLAYER_UPDATE } from './actionTypes';

export const addPlayer = (player) => ({ type: PLAYER_ADD, payload: player });

export const updatePlayer = (player) => ({ type: PLAYER_UPDATE, payload: player });
