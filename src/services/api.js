import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api/mindmaps',
});

export const getMindMaps = () => API.get('/');
export const createMindMap = (data) => API.post('/', data);
export const updateMindMap = (id, data) => API.put(`/${id}`, data);
export const deleteMindMap = (id) => API.delete(`/${id}`);
