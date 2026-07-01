import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8080/api' });

API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const adminLogin = (data) => API.post('/auth/login', data);

export const getMenuItems = () => API.get('/menu');
export const getMenuByCategory = (category) => API.get(`/menu/category/${category}`);
export const createMenuItem = (data) => API.post('/menu', data);
export const updateMenuItem = (id, data) => API.put(`/menu/${id}`, data);
export const deleteMenuItem = (id) => API.delete(`/menu/${id}`);

export const createReservation = (data) => API.post('/reservations', data);
export const getReservations = () => API.get('/reservations');

export const submitContact = (data) => API.post('/contact', data);
