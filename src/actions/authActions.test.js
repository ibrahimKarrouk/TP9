import { login, register } from './authActions';

const run = (thunk, users = []) => {
  const actions = [];
  const dispatch = (a) => actions.push(a);
  const getState = () => ({ auth: { users } });
  return { actions, result: thunk(dispatch, getState) };
};

test('login accepts only matching credentials', () => {
  const users = [{ username: 'bob', password: 'secret', email: 'bob@x.com' }];

  const ok = run(login('bob', 'secret'), users);
  expect(ok.result).toBe(true);
  expect(ok.actions[0].type).toBe('LOGIN_SUCCESS');
  expect(ok.actions[0].payload.password).toBeUndefined();

  const bad = run(login('bob', 'nope'), users);
  expect(bad.result).toBe(false);
  expect(bad.actions[0].type).toBe('LOGIN_FAILURE');
});

test('register rejects mismatched passwords and duplicate usernames', () => {
  const user = { username: 'bob', email: 'bob@x.com', password: '1', confirmPassword: '2' };
  expect(register(user)(() => {}, () => ({ auth: { users: [] } }))).toBe('Passwords do not match');

  const same = { ...user, confirmPassword: '1' };
  const users = [{ username: 'bob', email: 'bob@x.com', password: 'old' }];
  expect(register(same)(() => {}, () => ({ auth: { users } }))).toBe('Username already taken');
});
