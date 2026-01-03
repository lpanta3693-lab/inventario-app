const API_URL = 'http://localhost:5000/api/products';

const form = document.getElementById('productForm');
const table = document.getElementById('productTable');

// Cargar productos
async function loadProducts() {
  const res = await fetch(API_URL);
  const products = await res.json();

  table.innerHTML = '';
  products.forEach(p => {
    table.innerHTML += `
      <tr>
        <td>${p.nombre}</td>
        <td>${p.categoria}</td>
        <td>${p.cantidad}</td>
        <td>$${p.precio}</td>
      </tr>
    `;
  });
}

// Agregar producto
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const product = {
    nombre: nombre.value,
    categoria: categoria.value,
    cantidad: cantidad.value,
    precio: precio.value
  };

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  });

  form.reset();
  loadProducts();
});

// Inicial
loadProducts();
