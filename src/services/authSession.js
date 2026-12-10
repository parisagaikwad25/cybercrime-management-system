// Keep optional bearer tokens in memory only; the backend should prefer
// HttpOnly, Secure, SameSite cookies for production browser sessions.
let accessToken = null;

export const setAccessToken = (token) => { accessToken = token || null; };
export const getAccessToken = () => accessToken;
export const clearAccessToken = () => { accessToken = null; };
