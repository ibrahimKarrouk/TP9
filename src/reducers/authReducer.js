// step2_1_e
import { LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT, REGISTER } from '../actions/actionTypes';
import { USERS_KEY } from '../actions/authActions';

const savedUsers = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');

const initialState = {
  isAuthenticated: false,
  user: null,
  users: savedUsers,
  error: null,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_SUCCESS:
      return { ...state, isAuthenticated: true, user: action.payload, error: null };
    case LOGIN_FAILURE:
      return { ...state, isAuthenticated: false, user: null, error: action.payload };
    case LOGOUT:
      return { ...state, isAuthenticated: false, user: null, error: null };
    case REGISTER:
      return { ...state, users: [...state.users, action.payload], error: null };
    default:
      return state;
  }
};

export default authReducer;
