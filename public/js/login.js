const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const payload = {
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
      };

      const data = await apiRequest("/auth/login", "POST", payload);
      saveUser(data);
      setMessage("message", "Login successful. Redirecting...", "success");
      setTimeout(() => window.location.href = "/dashboard.html", 800);
    } catch (error) {
      setMessage("message", error.message, "error");
    }
  });
}
