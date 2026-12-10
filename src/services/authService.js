import { apiConfig, apiEndpoints } from '../config/api.js';
import { clearAccessToken } from './authSession.js';
import { request } from './apiClient.js';

const normalizeRole = (role) => {
  if (['admin', 'administrator'].includes(String(role).toLowerCase())) return 'administrator';
  if (['analyst', 'security_analyst', 'investigator'].includes(String(role).toLowerCase())) return 'analyst';
  return null;
};

export async function loginStaff(email, password) {
  const response = await request(apiEndpoints.authLogin, { method: 'POST', body: { email, password } });
  const user = response?.user || response;
  const role = normalizeRole(user?.role);
  if (!role) throw new Error('The server did not return an authorized staff role.');
  return { id: user.id ?? user.user_id ?? null, name: user.name ?? user.full_name ?? email, role };
}

export async function logoutStaff() {
  try {
    if (apiConfig.baseUrl) await request(apiEndpoints.authLogout, { method: 'POST' });
  } finally {
    clearAccessToken();
  }
}
