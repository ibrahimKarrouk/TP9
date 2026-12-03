import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import rootReducer from '../reducers';
import loggerMiddleware from '../middleware/loggerMiddleware';

// redux-thunk 3.x exports `thunk`; redux-thunk 2.x exports it as the default export.
// `require` is used so that the bundler gives no "export not found" warning with either version.
const reduxThunk = require('redux-thunk');
const thunk = reduxThunk.thunk || reduxThunk.default;

// thunk first, then the logger (so the logger only sees plain action objects)
const store = createStore(rootReducer, applyMiddleware(thunk, loggerMiddleware));

export default store;
