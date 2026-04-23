const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        role: document.getElementById("role").value
      };

      const data = await apiRequest("/auth/register", "POST", payload);
      saveUser(data);
      setMessage("message", "Registration successful. Redirecting...", "success");
      setTimeout(() => window.location.href = "/dashboard.html", 800);
    } catch (error) {
      setMessage("message", error.message, "error");
    }
  });
}
