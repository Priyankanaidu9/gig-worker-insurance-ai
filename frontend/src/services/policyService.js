import API from './api';

export const activatePolicy = (data) => API.post('/policies/activate', data);
export const getMyPolicy = () => API.get('/policies/me');
