import { apiEndpoints } from '../config/api.js';
import { request } from './apiClient.js';

export const recordService = {
  list: (resource) => request(apiEndpoints[resource]),
  create: (resource, values) => request(apiEndpoints[resource], { method: 'POST', body: values }),
  update: (resource, id, values) => request(`${apiEndpoints[resource]}/${encodeURIComponent(id)}`, { method: 'PUT', body: values }),
  remove: (resource, id) => request(`${apiEndpoints[resource]}/${encodeURIComponent(id)}`, { method: 'DELETE' }),
};
