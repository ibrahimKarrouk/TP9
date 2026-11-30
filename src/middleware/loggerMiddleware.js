// step2_3_a
const loggerMiddleware = (store) => (next) => (action) => {
  console.log('action:', action);
  const result = next(action);
  console.log('next state:', store.getState());

  // step8_1
  // const { isAuthenticated } = store.getState().auth;
  // if (!isAuthenticated && act

  return result;
};

export default loggerMiddleware;
