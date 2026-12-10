const env = import.meta.env;

export const apiConfig = {
  baseUrl: (env.VITE_API_BASE_URL || '').replace(/\/$/, ''),
  useSeedData: env.VITE_ENABLE_SEED_DATA !== 'false',
  timeoutMs: 10000,
};

export const apiEndpoints = {
  incidents: '/incidents',
  clients: '/clients',
  analysts: '/analysts',
  departments: '/departments',
  devices: '/devices',
  incidentTypes: '/incident-types',
  severityLevels: '/severity-levels',
  assignments: '/assignments',
  investigations: '/investigations',
  responseActions: '/response-actions',
  auditLogs: '/audit-logs',
  authLogin: env.VITE_API_LOGIN_PATH || '/auth/login',
  authLogout: env.VITE_API_LOGOUT_PATH || '/auth/logout',
};
