import {
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT,
  AUTH_CLEAR_ERROR,
} from '../actions/actionTypes';
import { demoUser } from '../data/initialData';

const initialState = {
  isAuthenticated: false,
  user: null,
  users: [demoUser],
  error: null,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case REGISTER_SUCCESS:
      return { ...state, users: [...state.users, action.payload], error: null };
    case REGISTER_FAILURE:
    case LOGIN_FAILURE:
      return { ...state, error: action.payload };
    case LOGIN_SUCCESS:
      return { ...state, isAuthenticated: true, user: action.payload, error: null };
    case LOGOUT:
      // the users list is kept so that people can log in again
      return { ...state, isAuthenticated: false, user: null, error: null };
    case AUTH_CLEAR_ERROR:
      return { ...state, error: null };
    default:
      return state;
  }
};

export default authReducer;
