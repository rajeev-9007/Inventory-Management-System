const categoryForm = document.getElementById("categoryForm");
const categoryTableBody = document.getElementById("categoryTableBody");

async function loadCategories() {
  try {
    const categories = await apiRequest("/categories");
    categoryTableBody.innerHTML = categories.map((item) => `
      <tr>
        <td>${item.name}</td>
        <td>${item.description || "-"}</td>
        <td><button class="delete-btn" onclick="deleteCategory('${item._id}')">Delete</button></td>
      </tr>
    `).join("");
  } catch (error) {
    setMessage("message", error.message, "error");
  }
}

if (categoryForm) {
  categoryForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: document.getElementById("name").value,
        description: document.getElementById("description").value
      };

      await apiRequest("/categories", "POST", payload);
      setMessage("message", "Category added successfully", "success");
      categoryForm.reset();
      loadCategories();
    } catch (error) {
      setMessage("message", error.message, "error");
    }
  });
}

async function deleteCategory(id) {
  if (!confirm("Delete this category?")) return;
  try {
    await apiRequest(`/categories/${id}`, "DELETE");
    loadCategories();
  } catch (error) {
    alert(error.message);
  }
}

loadCategories();
