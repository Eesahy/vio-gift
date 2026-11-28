// Client for the VioGiftStore backend (/api on the same origin).
// - Admin access tokens live only in memory (never localStorage), so injected scripts can't read
//   them from storage. The refresh token is an httpOnly cookie the browser sends only to /api/auth.
// - Errors carry the server's { code, message } so friendlyError() can show the message.
let accessToken = null;
let refreshing = null;

export const setAccessToken = (token) => {
  accessToken = token || null;
};
export const hasAccessToken = () => Boolean(accessToken);

// One refresh at a time, shared by every call that needs it.
export function refreshSession() {
  refreshing ??= fetch("/api/auth/refresh", { method: "POST", credentials: "same-origin" })
    .then(async (res) => {
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw apiError(res.status, body);
      setAccessToken(body.accessToken);
      return body.user;
    })
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

function apiError(status, body) {
  const { code = status >= 500 ? "internal" : "error", message = "Something went wrong. Please try again." } = body?.error || {};
  return Object.assign(new Error(message), { code, status });
}

// Random key for one checkout attempt; reused when that attempt is retried.
export const newIdempotencyKey = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`).replace(/[^A-Za-z0-9]/g, "");

export async function api(path, { method = "GET", body, form, admin = false, idempotencyKey, orderToken, retried = false } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;
  if (orderToken) headers["X-Order-Token"] = orderToken;
  if (admin) {
    if (!accessToken) await refreshSession();
    headers.Authorization = `Bearer ${accessToken}`;
  }
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers,
      credentials: "same-origin",
      body: form ?? (body !== undefined ? JSON.stringify(body) : undefined),
    });
  } catch {
    throw Object.assign(new Error("Can't reach the server. Check your connection and try again."), { code: "unavailable" });
  }
  // Expired access token: refresh once, then retry.
  if (res.status === 401 && admin && !retried) {
    setAccessToken(null);
    await refreshSession();
    return api(path, { method, body, form, admin, idempotencyKey, orderToken, retried: true });
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw apiError(res.status, data);
  return data;
}
