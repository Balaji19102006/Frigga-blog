import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Turns any error into a readable message for the UI
export const getErrorMessage = (err) =>
  err.response?.data?.message || err.message || 'Something went wrong';

export const fetchPosts = (params) => api.get('/posts', { params }).then((r) => r.data);
export const fetchPost = (id) => api.get(`/posts/${id}`).then((r) => r.data);
export const createPost = (data) => api.post('/posts', data).then((r) => r.data);
export const updatePost = (id, data) => api.put(`/posts/${id}`, data).then((r) => r.data);
export const deletePost = (id) => api.delete(`/posts/${id}`).then((r) => r.data);
export const fetchCategories = () => api.get('/categories').then((r) => r.data);