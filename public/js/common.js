const API_BASE = "/api";

function getUser() {
  return JSON.parse(localStorage.getItem("user") || "null");
}

function getToken() {
  const user = getUser();
  return user?.token || "";
}

function saveUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "/login.html";
}

function requireAuth() {
  const protectedPages = ["/dashboard.html", "/products.html", "/categories.html", "/suppliers.html"];
  if (protectedPages.includes(window.location.pathname) && !getToken()) {
    window.location.href = "/login.html";
  }
}

async function apiRequest(endpoint, method = "GET", body = null) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const options = { method, headers };
  if (body) options.body = JSON.stringify(body);

  const response = await fetch(`${API_BASE}${endpoint}`, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

function setMessage(id, text, type = "error") {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = type;
  el.textContent = text;
}

requireAuth();
