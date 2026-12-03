import {
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT,
  AUTH_CLEAR_ERROR,
  LEAGUES_FETCH_REQUEST,
  LEAGUES_FETCH_SUCCESS,
  LEAGUES_FETCH_FAILURE,
} from '../actions/actionTypes';

// Actions that anonymous visitors are allowed to dispatch
// (the API call runs at startup, before any login).
const PUBLIC_ACTIONS = [
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT,
  AUTH_CLEAR_ERROR,
  LEAGUES_FETCH_REQUEST,
  LEAGUES_FETCH_SUCCESS,
  LEAGUES_FETCH_FAILURE,
];

// store -> next -> action
const loggerMiddleware = (store) => (next) => (action) => {
  const prevState = store.getState();

  // Login guard: block every other action when nobody is logged in and go to the login page.
  if (!prevState.auth.isAuthenticated && !PUBLIC_ACTIONS.includes(action.type)) {
    console.warn(`[guard] action ${action.type} blocked: user not logged in`);
    if (window.location.pathname !== '/login') {
      window.location.assign('/login');
    }
    return undefined;
  }

  const result = next(action);
  const nextState = store.getState();

  console.groupCollapsed(`action ${action.type}`);
  console.log('prev state', prevState);
  console.log('action', action);
  console.log('next state', nextState);
  console.groupEnd();

  return result;
};

export default loggerMiddleware;
