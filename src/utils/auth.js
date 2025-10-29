const SESSION_KEY = "ticketapp_session";

export function isAuthenticated() {
  const session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  return session && session.token;
}

export function getSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
}

export function setSession(token, role = "user") {
  const sessionData = { token, role };
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
