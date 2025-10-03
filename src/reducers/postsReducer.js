import { FETCH_POSTS, ADD_POST, UPDATE_POST, DELETE_POST } from '../actions/postsActions';
const initialState = { items: [], loading: false };
export const postsReducer = (state = initialState, action) => {
  switch(action.type){
    case FETCH_POSTS: return { ...state, items: action.payload };
    case ADD_POST: return { ...state, items: [action.payload, ...state.items] };
    case UPDATE_POST: return { ...state, items: state.items.map(p => p.id === action.payload.id ? action.payload : p) };
    case DELETE_POST: return { ...state, items: state.items.filter(p => p.id !== action.payload) };
    default: return state;
  }
};
