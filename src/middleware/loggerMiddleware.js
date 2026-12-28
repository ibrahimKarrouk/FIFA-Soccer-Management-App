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

const loggerMiddleware = (store) => (next) => (action) => {
  if (!store.getState().auth.isAuthenticated && !PUBLIC_ACTIONS.includes(action.type)) {
    return undefined;
  }
  if (process.env.NODE_ENV === 'development') console.debug(action.type);
  return next(action);
};

export default loggerMiddleware;
