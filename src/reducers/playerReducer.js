// step2_1_c
import { ADD_PLAYER, UPDATE_PLAYER } from '../actions/actionTypes';
import { initialPlayers } from '../data/initialData';

const initialState = { players: initialPlayers };

const playerReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_PLAYER:
      return { players: [...state.players, { ...action.payload, id: state.players.length + 1 }] };
    case UPDATE_PLAYER:
      return {
        ...state,
        players: state.players.map((p) => (p.id === action.payload.id ? action.payload : p)),
      };
    default:
      return state;
  }
};

export default playerReducer;
