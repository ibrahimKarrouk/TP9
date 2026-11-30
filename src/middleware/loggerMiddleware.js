// step2_3_a
const publicPaths = ['/login', '/register', '/logout'];

const loggerMiddleware = (store) => (next) => (action) => {
  console.log('action:', action);
  const result = next(action);
  console.log('next state:', store.getState());

  // step8_1
  const { isAuthenticated } = store.getState().auth;
  if (!isAuthenticated && !publicPaths.includes(window.location.pathname)) {
    window.location.assign('/login');
  }

  return result;
};

export default loggerMiddleware;
