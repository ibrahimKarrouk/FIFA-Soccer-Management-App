import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import rootReducer from '../reducers';
import loggerMiddleware from '../middleware/loggerMiddleware';

import { thunk } from 'redux-thunk';

const store = createStore(rootReducer, applyMiddleware(thunk, loggerMiddleware));

export default store;
