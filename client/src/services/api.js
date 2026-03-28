import axios from 'axios';

const API_BASE = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('tms_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Auth ───
export const authAPI = {
  login: (username, password) => api.post('/auth/login', { username, password }),
  verify: (token) => api.post('/auth/verify', { token }),
};

// ─── Cities ───
export const citiesAPI = {
  list: (params) => api.get('/cities', { params }),
  create: (data) => api.post('/cities', data),
  update: (id, data) => api.put(`/cities/${id}`, data),
};

// ─── Parties ───
export const partiesAPI = {
  list: (params) => api.get('/parties', { params }),
  create: (data) => api.post('/parties', data),
  update: (id, data) => api.put(`/parties/${id}`, data),
};

// ─── Items ───
export const itemsAPI = {
  list: (params) => api.get('/items', { params }),
  create: (data) => api.post('/items', data),
  update: (id, data) => api.put(`/items/${id}`, data),
};

// ─── Vehicles ───
export const vehiclesAPI = {
  list: (params) => api.get('/vehicles', { params }),
  create: (data) => api.post('/vehicles', data),
  update: (id, data) => api.put(`/vehicles/${id}`, data),
};

// ─── Rates ───
export const ratesAPI = {
  lookup: (cityId, itemId, partyId) =>
    api.get('/rates/lookup', { params: { cityId, itemId, partyId } }),
  listGeneral: () => api.get('/rates/general'),
  listParty: () => api.get('/rates/party'),
  setGeneral: (data) => api.post('/rates/general', data),
  setParty: (data) => api.post('/rates/party', data),
  history: () => api.get('/rates/history'),
};

// ─── Bilties ───
export const biltiesAPI = {
  list: (params) => api.get('/bilties', { params }),
  get: (id) => api.get(`/bilties/${id}`),
  create: (data) => api.post('/bilties', data),
  update: (id, data) => api.put(`/bilties/${id}`, data),
  cancel: (id, reason) => api.put(`/bilties/${id}/cancel`, { cancelReason: reason }),
};

export const vouchersAPI = {
  list: (params) => api.get('/vouchers', { params }),
  get: (id) => api.get(`/vouchers/${id}`),
  create: (data) => api.post('/vouchers', data),
  addBilties: (id, biltyIds) => api.put(`/vouchers/${id}/add-bilties`, { biltyIds }),
  detachBilties: (id, biltyIds) => api.put(`/vouchers/${id}/detach-bilties`, { biltyIds }),
  close: (id) => api.put(`/vouchers/${id}/close`),
  cancel: (id, reason) => api.put(`/vouchers/${id}/cancel`, { cancelReason: reason }),
};

// ─── Cash Recovery ───
export const cashAPI = {
  list: (params) => api.get('/cash', { params }),
  addPayment: (id, data) => api.put(`/cash/${id}/payment`, data),
};

// ─── Backup ───
export const backupAPI = {
  create: (backupPath) => api.post('/backup/create', { backupPath }),
  restore: (filePath) => api.post('/backup/restore', { filePath }),
  history: () => api.get('/backup/history'),
};

// ─── Print / PDF ───
export const printAPI = {
  voucherPdf: (id) => api.post(`/print/voucher/${id}`, {}, { responseType: 'blob' }),
};

// ─── Settings ───
export const settingsAPI = {
  changePassword: (data) => api.put('/settings/password', data),
};

export default api;
