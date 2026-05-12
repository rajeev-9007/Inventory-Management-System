const productForm = document.getElementById("productForm");
const productTableBody = document.getElementById("productTableBody");

async function loadProducts() {
  try {
    const products = await apiRequest("/products");
    productTableBody.innerHTML = products.map((item) => `
      <tr>
        <td>${item.name}</td>
        <td>${item.sku}</td>
        <td>${item.price}</td>
        <td>${item.stock}</td>
        <td>${item.category || "-"}</td>
        <td>${item.supplier || "-"}</td>
        <td>
          <div class="actions">
            <button class="delete-btn" onclick="deleteProduct('${item._id}')">Delete</button>
          </div>
        </td>
      </tr>
    `).join("");
  } catch (error) {
    setMessage("message", error.message, "error");
  }
}

if (productForm) {
  productForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: document.getElementById("name").value,
        sku: document.getElementById("sku").value,
        price: Number(document.getElementById("price").value),
        stock: Number(document.getElementById("stock").value),
        reorderLevel: Number(document.getElementById("reorderLevel").value),
        category: document.getElementById("category").value,
        supplier: document.getElementById("supplier").value
      };

      await apiRequest("/products", "POST", payload);
      setMessage("message", "Product added successfully", "success");
      productForm.reset();
      document.getElementById("reorderLevel").value = 5;
      loadProducts();
    } catch (error) {
      setMessage("message", error.message, "error");
    }
  });
}

async function deleteProduct(id) {
  if (!confirm("Delete this product?")) return;
  try {
    await apiRequest(`/products/${id}`, "DELETE");
    loadProducts();
  } catch (error) {
    alert(error.message);
  }
}
let scanner;

window.startScanner = function () {
  const scannerDiv = document.getElementById("scanner");

  scanner = new Html5Qrcode("scanner");

  scanner.start(
    { facingMode: "environment" },
    { fps: 10, qrbox: 250 },

    (decodedText) => {
      document.getElementById("sku").value = decodedText;

      scanner.stop();
      scanner.clear();
    },

    (error) => {
      console.log(error);
    }
  );
};

loadProducts();
