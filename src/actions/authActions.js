import {
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT,
  AUTH_CLEAR_ERROR,
} from './actionTypes';

const sameText = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();

// Thunk: checks that the username is free, then stores the new user.
// Returns true when the registration succeeded.
export const registerUser = (user) => (dispatch, getState) => {
  const { users } = getState().auth;

  if (users.some((u) => sameText(u.username, user.username))) {
    dispatch({ type: REGISTER_FAILURE, payload: "Ce nom d'utilisateur existe déjà" });
    return false;
  }
  if (users.some((u) => sameText(u.email, user.email))) {
    dispatch({ type: REGISTER_FAILURE, payload: 'Cet email est déjà utilisé' });
    return false;
  }

  dispatch({ type: REGISTER_SUCCESS, payload: user });
  return true;
};

// Thunk: looks for the credentials in the users list of the store.
// Returns true when the login succeeded.
export const loginUser = (username, password) => (dispatch, getState) => {
  const { users } = getState().auth;
  const found = users.find((u) => u.username === username.trim() && u.password === password);

  if (!found) {
    dispatch({ type: LOGIN_FAILURE, payload: "login ou mot de passe n'est pas valide" });
    return false;
  }

  dispatch({ type: LOGIN_SUCCESS, payload: found });
  return true;
};

export const logout = () => ({ type: LOGOUT });

export const clearAuthError = () => ({ type: AUTH_CLEAR_ERROR });
