import api from '../api';
export const FETCH_POSTS='FETCH_POSTS'; export const ADD_POST='ADD_POST'; export const UPDATE_POST='UPDATE_POST'; export const DELETE_POST='DELETE_POST';

export const fetchPosts = () => async dispatch => {
  try { const res = await api.get('/posts'); dispatch({ type: FETCH_POSTS, payload: res.data }); }
  catch(err){ console.error(err); }
};

export const addPost = post => async dispatch => {
  try { const res = await api.post('/posts', post); dispatch({ type: ADD_POST, payload: res.data }); }
  catch(err){ console.error(err); }
};

export const updatePost = (id, post) => async dispatch => {
  try { const res = await api.put(`/posts/${id}`, post); dispatch({ type: UPDATE_POST, payload: res.data }); }
  catch(err){ console.error(err); }
};

export const deletePost = id => async dispatch => {
  try { await api.delete(`/posts/${id}`); dispatch({ type: DELETE_POST, payload: id }); }
  catch(err){ console.error(err); }
};
