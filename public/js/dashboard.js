async function loadDashboard() {
  try {
    const user = getUser();
    document.getElementById("welcomeText").textContent = `Welcome ${user?.name || "User"} (${user?.role || "staff"})`;

    const [products, categories, suppliers] = await Promise.all([
      apiRequest("/products"),
      apiRequest("/categories"),
      apiRequest("/suppliers")
    ]);

    const lowStock = products.filter((item) => Number(item.stock) <= Number(item.reorderLevel || 0)).length;

    document.getElementById("totalProducts").textContent = products.length;
    document.getElementById("lowStock").textContent = lowStock;
    document.getElementById("totalCategories").textContent = categories.length;
    document.getElementById("totalSuppliers").textContent = suppliers.length;
  } catch (error) {
    if (error.message.toLowerCase().includes("token") || error.message.toLowerCase().includes("authorized")) {
      logout();
    }
  }
}

loadDashboard();
