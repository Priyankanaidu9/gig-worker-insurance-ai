import API from './api';

export const getMyClaims = () => API.get('/claims/me');
export const getAllClaims = () => API.get('/claims');
export const updateClaim = (claimId, data) => API.patch(`/claims/${claimId}`, data);
