const supplierForm = document.getElementById("supplierForm");
const supplierTableBody = document.getElementById("supplierTableBody");

async function loadSuppliers() {
  try {
    const suppliers = await apiRequest("/suppliers");
    supplierTableBody.innerHTML = suppliers.map((item) => `
      <tr>
        <td>${item.name}</td>
        <td>${item.email || "-"}</td>
        <td>${item.phone || "-"}</td>
        <td>${item.address || "-"}</td>
        <td><button class="delete-btn" onclick="deleteSupplier('${item._id}')">Delete</button></td>
      </tr>
    `).join("");
  } catch (error) {
    setMessage("message", error.message, "error");
  }
}

if (supplierForm) {
  supplierForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value
      };

      await apiRequest("/suppliers", "POST", payload);
      setMessage("message", "Supplier added successfully", "success");
      supplierForm.reset();
      loadSuppliers();
    } catch (error) {
      setMessage("message", error.message, "error");
    }
  });
}

async function deleteSupplier(id) {
  if (!confirm("Delete this supplier?")) return;
  try {
    await apiRequest(`/suppliers/${id}`, "DELETE");
    loadSuppliers();
  } catch (error) {
    alert(error.message);
  }
}

loadSuppliers();
