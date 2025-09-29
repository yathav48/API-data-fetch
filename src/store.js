import { createStore } from 'redux'
import reducer from './contexts/Reducer';

const store = createStore(reducer);
export default store;