const USERS_KEY = "ticketapp_users";

const defaultUsers = [
  { email: "demo@ticketpro.io", password: "demo123" },
  { email: "admin@ticketpro.io", password: "admin123" },
  { email: "admin@ticketapp.com", password: "admin123" }
];

export function getUsers() {
  const stored = localStorage.getItem(USERS_KEY);
  return stored ? JSON.parse(stored) : defaultUsers;
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function addUser(email, password) {
  const users = getUsers();
  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, message: "Email already registered." };
  }
  users.push({ email, password });
  saveUsers(users);
  return { success: true };
}
