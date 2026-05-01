import axios from 'axios';

const API_BASE = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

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
  history: () => api.get('/cities/history'),
};

// ─── Parties ───
export const partiesAPI = {
  list: (params) => api.get('/parties', { params }),
  create: (data) => api.post('/parties', data),
  update: (id, data) => api.put(`/parties/${id}`, data),
  history: () => api.get('/parties/history'),
};

// ─── Items ───
export const itemsAPI = {
  list: (params) => api.get('/items', { params }),
  create: (data) => api.post('/items', data),
  update: (id, data) => api.put(`/items/${id}`, data),
  history: () => api.get('/items/history'),
};

// ─── Sub-Items ───
export const subItemsAPI = {
  list: (params) => api.get('/subitems', { params }),
  create: (data) => api.post('/subitems', data),
  update: (id, data) => api.put(`/subitems/${id}`, data),
};

// ─── Rates ───
export const ratesAPI = {
  lookup: (cityId, itemId, partyId, subItemId) =>
    api.get('/rates/lookup', { params: { cityId, itemId, partyId, subItemId } }),
  listGeneral: (params) => api.get('/rates/general', { params }),
  listParty: (params) => api.get('/rates/party', { params }),
  createGeneral: (data) => api.post('/rates/general', data),
  updateGeneral: (id, data) => api.put(`/rates/general/${id}`, data),
  history: (params) => api.get('/rates/history', { params }),
};

// ─── Bilties ───
export const biltiesAPI = {
  list: (params) => api.get('/bilties', { params }),
  get: (id) => api.get(`/bilties/${id}`),
  create: (data) => api.post('/bilties', data),
  update: (id, data) => api.put(`/bilties/${id}`, data),
  cancel: (id, reason) => api.put(`/bilties/${id}/cancel`, { cancelReason: reason }),
  markPaid: (id) => api.put(`/bilties/${id}/mark-paid`),
  markFree: (id) => api.put(`/bilties/${id}/mark-free`),
  listPaid: (params) => api.get('/bilties/paid', { params }),
};

export const vouchersAPI = {
  list: (params) => api.get('/vouchers', { params }),
  get: (id) => api.get(`/vouchers/${id}`),
  create: (data) => api.post('/vouchers', data),
  update: (id, data) => api.put(`/vouchers/${id}`, data),
  addBilties: (id, biltyIds) => api.put(`/vouchers/${id}/add-bilties`, { biltyIds }),
  detachBilties: (id, biltyIds) => api.put(`/vouchers/${id}/detach-bilties`, { biltyIds }),
  close: (id, payload = {}) => api.put(`/vouchers/${id}/close`, payload),
  markPaid: (id) => api.put(`/vouchers/${id}/paid`),
  cancel: (id, reason) => api.put(`/vouchers/${id}/cancel`, { cancelReason: reason }),
  closeDay: () => api.put('/vouchers/close-day'),
  groupedByVehicle: (params) => api.get('/vouchers/grouped-by-vehicle', { params }),
};

// ─── Cash Recovery ───
export const cashAPI = {
  list: (params) => api.get('/cash', { params }),
  addPayment: (id, data) => api.put(`/cash/${id}/payment`, data),
  byCity: (params) => api.get('/cash/by-city', { params }),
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

// ─── Expenses ───
export const expensesAPI = {
  list: (params) => api.get('/expenses', { params }),
  summary: (params) => api.get('/expenses/summary', { params }),
  create: (data) => api.post('/expenses', data),
  delete: (id) => api.delete(`/expenses/${id}`),
};

// ─── Analytics ───
export const analyticsAPI = {
  summary: (params) => api.get('/analytics/summary', { params }),
  revenueTrend: (params) => api.get('/analytics/revenue-trend', { params }),
  cityProfit: (params) => api.get('/analytics/city-profit', { params }),
  partyPerformance: (params) => api.get('/analytics/party-performance', { params }),
  billingComposition: (params) => api.get('/analytics/billing-composition', { params }),
  itemBreakdown: (params) => api.get('/analytics/item-breakdown', { params }),
  recoveryStatus: (params) => api.get('/analytics/recovery-status', { params }),
  profitBreakdown: (params) => api.get('/analytics/profit-breakdown', { params }),
  biltyAnalytics: (params) => api.get('/analytics/bilty-analytics', { params }),
  cityDrill: (params) => api.get('/analytics/city-drill', { params }),
  inactiveDetail: (params) => api.get('/analytics/inactive-detail', { params }),
};

export default api;
