import API from './api';

export const simulateDisruption = (data) => API.post('/disruptions/simulate', data);
export const getMyDisruptions = () => API.get('/disruptions/me');
export const getAllDisruptions = () => API.get('/disruptions');
