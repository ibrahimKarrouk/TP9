import { PLAYER_ADD, PLAYER_UPDATE } from '../actions/actionTypes';
import { initialPlayers } from '../data/initialData';
import { getNextId } from '../selectors';

const initialState = { players: initialPlayers };

const playerReducer = (state = initialState, action) => {
  switch (action.type) {
    case PLAYER_ADD:
      return { ...state, players: [...state.players, { ...action.payload, id: getNextId(state.players) }] };
    case PLAYER_UPDATE:
      return { ...state, players: state.players.map((p) => (p.id === action.payload.id ? action.payload : p)) };
    default:
      return state;
  }
};

export default playerReducer;
