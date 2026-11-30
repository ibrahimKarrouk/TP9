// step7
import { LOGIN_SUCCESS, LOGOUT, REGISTER } from './actionTypes';

// step7_2
export const login = (username) => (dispatch) => {
  dispatch({ type: LOGIN_SUCCESS, payload: { username } });
  return true;
};

export const logout = () => ({ type: LOGOUT });

// step7_3
export const register = (user) => ({ type: REGISTER, payload: user });
