const API_BASE_URL = 'http://localhost:5000/api';

document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
});

async function loadProducts() {
  try {
    const response = await fetch(`${API_BASE_URL}/products`);
    const data = await response.json();
    displayProducts(data.products || []);
  } catch (error) {
    console.error('Error loading products:', error);
  }
}

function displayProducts(products) {
  const container = document.getElementById('productsContainer');
  container.innerHTML = '';
  
  if (products.length === 0) {
    container.innerHTML = '<div class="col-12 text-center"><p>No products available</p></div>';
    return;
  }
  
  products.slice(0, 6).forEach(product => {
    const productHTML = `
      <div class="col-md-6 col-lg-4 mb-4">
        <div class="product-card">
          <img src="https://via.placeholder.com/300x200?text=${encodeURIComponent(product.name)}" alt="${product.name}" class="product-image">
          <div class="product-body">
            <h6>${product.name}</h6>
            <p class="text-muted">₹${product.price} / ${product.unit}</p>
            <p class="text-muted"><small>${product.category}</small></p>
            <p class="text-muted"><small>Seller: ${product.seller?.name || 'Unknown'}</small></p>
            <span class="certificate-badge"><i class="fas fa-check-circle"></i> Certified</span>
            <div class="mt-3">
              <button class="btn btn-primary btn-sm w-100">Add to Cart</button>
            </div>
          </div>
        </div>
      </div>
    `;
    container.innerHTML += productHTML;
  });
}

document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    
    if (response.ok) {
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      alert('✅ Login successful!');
      location.reload();
    } else {
      alert('❌ ' + (data.message || 'Login failed'));
    }
  } catch (error) {
    alert('❌ Error: ' + error.message);
  }
});

document.getElementById('registerForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const phone = document.getElementById('regPhone').value;
  const password = document.getElementById('regPassword').value;
  const role = document.getElementById('regRole').value;
  
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, phone, role }),
    });
    const data = await response.json();
    
    if (response.ok) {
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      alert('✅ Registration successful!');
      location.reload();
    } else {
      alert('❌ ' + (data.message || 'Registration failed'));
    }
  } catch (error) {
    alert('❌ Error: ' + error.message);
  }
});
