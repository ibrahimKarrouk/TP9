// step7
import { LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT, REGISTER } from './actionTypes';

export const USERS_KEY = 'tp9_users';

// step7_2
export const login = (username, password) => (dispatch, getState) => {
  const user = getState().auth.users.find(
    (u) => u.username === username && u.password === password
  );
  if (!user) {
    dispatch({ type: LOGIN_FAILURE, payload: 'Wrong username or password' });
    return false;
  }
  const { password: _password, ...profile } = user;
  dispatch({ type: LOGIN_SUCCESS, payload: profile });
  return true;
};

export const logout = () => ({ type: LOGOUT });

// step7_3
export const register = (user) => (dispatch, getState) => {
  if (user.password !== user.confirmPassword) return 'Passwords do not match';

  const { users } = getState().auth;
  if (users.some((u) => u.username === user.username)) return 'Username already taken';
  if (users.some((u) => u.email === user.email)) return 'Email already registered';

  const { confirmPassword: _confirmPassword, ...newUser } = user;
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
  dispatch({ type: REGISTER, payload: newUser });
  return true;
};
