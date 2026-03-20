import API from './api';

export const getStats = () => API.get('/admin/stats');
