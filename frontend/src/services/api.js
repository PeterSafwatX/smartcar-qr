const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

function buildApiUrl(path = '') {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE}${normalizedPath}`;
}

async function parseResponse(response) {
  try {
    const data = await response.json();
    return { ok: response.ok, status: response.status, data };
  } catch {
    return {
      ok: false,
      status: response.status,
      data: {
        message: `Server error (${response.status}). Unable to parse response from ${API_BASE}.`,
      },
    };
  }
}

async function request(path, { method = 'GET', body, token, signal } = {}) {
  const headers = {};
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(buildApiUrl(path), {
      method,
      headers,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      ...(signal ? { signal } : {}),
    });
    return parseResponse(response);
  } catch (err) {
    if (err?.name === 'AbortError') throw err;
    return {
      ok: false,
      status: 0,
      data: {
        message: `Unable to reach the server at ${API_BASE}. Please check your connection.`,
      },
    };
  }
}

export function fetchServices(options = {}) {
  return request('/services', { signal: options.signal });
}

export function login(username, password) {
  return request('/auth/login', {
    method: 'POST',
    body: { username, password },
  });
}

export function signup(username, password, confirmPassword, anonymousId) {
  const payload = { username, password, confirmPassword };
  if (typeof anonymousId === 'string' && anonymousId.trim().length > 0) {
    payload.anonymousId = anonymousId.trim();
  }
  return request('/auth/signup', {
    method: 'POST',
    body: payload,
  });
}

export function submitRegistration(formData, token) {
  return request('/registration', {
    method: 'POST',
    token,
    body: formData,
  });
}

export function fetchMyProfile(token, options = {}) {
  return request('/auth/me', { token, signal: options.signal });
}

export function updateMyProfile(token, profileData) {
  return request('/auth/me', {
    method: 'PUT',
    token,
    body: profileData,
  });
}

export function changePassword(token, passwordData) {
  return request('/auth/password', {
    method: 'PUT',
    token,
    body: passwordData,
  });
}

export function fetchUsers(token, options = {}) {
  return request('/users', { token, signal: options.signal });
}

export function fetchMyVehicleQr(token, options = {}) {
  return request('/vehicles/me/qr', { token, signal: options.signal });
}

export function fetchVehicleByQrToken(token, options = {}) {
  return request(`/qr/${encodeURIComponent(token)}`, { signal: options.signal });
}

export function postQrMessage(qrToken, payload, authToken) {
  const effectiveToken =
    authToken || (typeof localStorage !== 'undefined' && localStorage.getItem('smartcar_token'));

  return request(`/qr/${encodeURIComponent(qrToken)}/message`, {
    method: 'POST',
    token: effectiveToken || undefined,
    body: payload,
  });
}

export function fetchMessages(token, options = {}) {
  return request('/messages', { token, signal: options.signal });
}

export function sendMessage(token, threadId, message, mode = 'default') {
  return request('/messages/send', {
    method: 'POST',
    token,
    body: { threadId, message, mode },
  });
}

export function markThreadRead(token, threadId) {
  return request('/messages/read', {
    method: 'POST',
    token,
    body: { threadId },
  });
}
