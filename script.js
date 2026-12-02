const products = [
  { id: 1, name: "Daily Life Planner", desc: "Full daily planning pages with time blocks, priorities, and gratitude.", price: 7.99, oldPrice: 12.99, icon: "📅", badge: "Best Seller" },
  { id: 2, name: "Student Study Bundle", desc: "Complete study toolkit with weekly schedule, notes, and exam prep.", price: 9.99, oldPrice: 15.99, icon: "📚", badge: "Bundle" },
  { id: 3, name: "Aesthetic Journal", desc: "A beautiful undated digital diary with prompts and reflection pages.", price: 6.99, oldPrice: null, icon: "🌸", badge: null },
  { id: 4, name: "Budget Tracker", desc: "Track income, expenses, savings and financial goals monthly.", price: 5.99, oldPrice: null, icon: "💰", badge: "Popular" },
  { id: 5, name: "Habit Tracker Bundle", desc: "30-day habit tracker with mood log and weekly review pages.", price: 4.99, oldPrice: null, icon: "✅", badge: null },
  { id: 6, name: "2027 Annual Planner", desc: "Full year at a glance — monthly, weekly and daily planning pages.", price: 12.99, oldPrice: 18.99, icon: "🗓️", badge: "New" },
];

let cart = [];

function renderProducts() {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-img">
        <div class="product-img-inner">
          <div class="pi-icon">${p.icon}</div>
          <div class="pi">Sharvee</div>
        </div>
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-footer">
          <div class="price">
            ${p.oldPrice ? `<span class="old">$${p.oldPrice}</span>` : ''}
            $${p.price}
          </div>
          <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
  showToast(`"${product.name}" added to cart ✓`);
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCart();
}

function updateCart() {
  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
  const itemsEl = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="cart-empty">Your cart is empty ✦</div>';
    footer.style.display = 'none';
  } else {
    itemsEl.innerHTML = cart.map(c => `
      <div class="cart-item">
        <div class="cart-item-img">${c.icon}</div>
        <div class="cart-item-info">
          <h4>${c.name}</h4>
          <p>$${c.price} × ${c.qty}</p>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${c.id})">✕</button>
      </div>
    `).join('');
    footer.style.display = 'block';
  }
}

function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

function subscribeNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  if (input.value.trim()) {
    document.getElementById('newsletter-thanks').style.display = 'block';
    input.value = '';
    showToast('Welcome to Sharvee! 🌸');
  }
}

function checkout() {
  if (cart.length === 0) {
    showToast('Your cart is empty!');
    return;
  }
  const paypalUrl = 'https://paypal.me/YOUR_USERNAME';
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  window.open(`${paypalUrl}/${total.toFixed(2)}`, '_blank');
  showToast('Redirecting to PayPal...');
}

function closePopup() {
  document.getElementById('popupOverlay').classList.remove('show');
  localStorage.setItem('sharvee_popup', 'shown');
}

function submitPopup(e) {
  e.preventDefault();
  closePopup();
  showToast('🌸 Your free planner is on its way!');
}

setTimeout(() => {
  if (!localStorage.getItem('sharvee_popup')) {
    document.getElementById('popupOverlay').classList.add('show');
  }
}, 4000);

renderProducts();
updateCart();
