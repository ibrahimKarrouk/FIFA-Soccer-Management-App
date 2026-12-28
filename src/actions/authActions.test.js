import { loginUser, registerUser } from './authActions';

const run = (thunk, users = []) => {
  const actions = [];
  const dispatch = (a) => actions.push(a);
  const getState = () => ({ auth: { users } });
  return { actions, result: thunk(dispatch, getState) };
};

test('login accepts only matching credentials', () => {
  const users = [{ username: 'bob', password: 'secret', email: 'bob@x.com' }];

  const ok = run(loginUser('bob', 'secret'), users);
  expect(ok.result).toBe(true);
  expect(ok.actions[0].type).toBe('LOGIN_SUCCESS');
  expect(ok.actions[0].payload.password).toBeUndefined();

  const bad = run(loginUser('bob', 'nope'), users);
  expect(bad.result).toBe(false);
  expect(bad.actions[0].type).toBe('LOGIN_FAILURE');
});

test('registration rejects duplicate usernames and emails regardless of case', () => {
  const users = [{ username: 'Bob', email: 'bob@example.org' }];
  expect(run(registerUser({ username: ' bob ', email: 'new@example.org' }), users).result).toBe(false);
  expect(run(registerUser({ username: 'alice', email: 'BOB@example.org' }), users).result).toBe(false);
  expect(run(registerUser({ username: 'alice', email: 'a@example.org' }), users).result).toBe(true);
});
