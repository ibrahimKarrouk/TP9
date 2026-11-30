// step2_1_e
import { LOGIN_SUCCESS, LOGOUT, REGISTER } from '../actions/actionTypes';

const initialState = {
  isAuthenticated: false,
  user: null,
  users: [],
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_SUCCESS:
      return { ...state, isAuthenticated: true, user: action.payload };
    case LOGOUT:
      return { isAuthenticated: false };
    case REGISTER:
      return { ...state, users: [...state.users, action.payload] };
    default:
      return state;
  }
};

export default authReducer;
