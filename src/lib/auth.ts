// Mock authentication using localStorage

export interface User {
  email: string;
  name: string;
}

const AUTH_KEY = "ab_rag_auth";
const USERS_KEY = "ab_rag_users";

function getUsers(): Record<string, { password: string; name: string }> {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveUsers(users: Record<string, { password: string; name: string }>) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function signup(email: string, password: string, name: string): { success: boolean; error?: string } {
  const users = getUsers();
  if (users[email]) return { success: false, error: "Email already registered" };
  users[email] = { password, name };
  saveUsers(users);
  const token = btoa(JSON.stringify({ email, name, exp: Date.now() + 86400000 }));
  localStorage.setItem(AUTH_KEY, token);
  return { success: true };
}

export function login(email: string, password: string): { success: boolean; error?: string } {
  const users = getUsers();
  const user = users[email];
  if (!user || user.password !== password) return { success: false, error: "Invalid email or password" };
  const token = btoa(JSON.stringify({ email, name: user.name, exp: Date.now() + 86400000 }));
  localStorage.setItem(AUTH_KEY, token);
  return { success: true };
}

export function loginWithGoogle(): { success: boolean } {
  // Mock Google login
  const token = btoa(JSON.stringify({ email: "user@gmail.com", name: "Google User", exp: Date.now() + 86400000 }));
  localStorage.setItem(AUTH_KEY, token);
  return { success: true };
}

export function logout() {
  localStorage.removeItem(AUTH_KEY);
}

export function getUser(): User | null {
  try {
    const token = localStorage.getItem(AUTH_KEY);
    if (!token) return null;
    const data = JSON.parse(atob(token));
    if (data.exp < Date.now()) {
      localStorage.removeItem(AUTH_KEY);
      return null;
    }
    return { email: data.email, name: data.name };
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return getUser() !== null;
}

export function resetPassword(email: string): { success: boolean; error?: string } {
  const users = getUsers();
  if (!users[email]) return { success: false, error: "Email not found" };
  // In mock, we just return success (would send OTP in real app)
  return { success: true };
}

export function verifyOtp(_email: string, otp: string): { success: boolean; error?: string } {
  // Mock: accept "123456" as valid OTP
  if (otp === "123456") return { success: true };
  return { success: false, error: "Invalid OTP code" };
}

export function updatePassword(email: string, newPassword: string): { success: boolean } {
  const users = getUsers();
  if (users[email]) {
    users[email].password = newPassword;
    saveUsers(users);
  }
  return { success: true };
}
