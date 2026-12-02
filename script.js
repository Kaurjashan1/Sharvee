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
  const grid = document.getElementById('product-grid');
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

  document.getElementById('cart-count').textContent = count;
  document.getElementById('cart-total').textContent = `$${total.toFixed(2)}`;

  const itemsEl = document.getElementById('cart-items');
  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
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
  }
}

function toggleCart() {
  document.getElementById('cart-drawer').classList.toggle('open');
  document.getElementById('cart-overlay').classList.toggle('open');
}

function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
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
  // Replace YOUR_USERNAME with your PayPal.me username when ready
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

// Show popup after 4 seconds (only once)
setTimeout(() => {
  if (!localStorage.getItem('sharvee_popup')) {
    document.getElementById('popupOverlay').classList.add('show');
  }
}, 4000);

// === GIFT CARD & CUSTOM ORDER ===
let currentGiftType = '';

function openCustomForm(type) {
  currentGiftType = type;
  const title = type === 'gift-premium' ? 'Premium Gift Bundle — $19.99' : 'Basic Gift Card — $4.99';
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalOverlay').classList.add('show');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('show');
}

function submitGiftOrder(e) {
  e.preventDefault();
  const sender = document.getElementById('giftSender').value;
  const email = document.getElementById('giftEmail').value;
  const recipient = document.getElementById('giftRecipient').value;
  const occasion = document.getElementById('giftOccasion').value;
  const message = document.getElementById('giftMessage').value;

  // Build PayPal link with note
  const note = `Gift Card for ${recipient} (${occasion}) from ${sender} | ${message}`;
  const price = currentGiftType === 'gift-premium' ? '19.99' : '4.99';
  const paypalUrl = `https://paypal.me/YOUR_USERNAME/${price}`;
  window.open(paypalUrl, '_blank');
  closeModal();
  showToast('🎁 Redirecting to payment — your gift card will be sent after!');
  e.target.reset();
}

function submitCustomOrder(e) {
  e.preventDefault();
  const name = document.getElementById('customName').value;
  const email = document.getElementById('customEmail').value;
  const type = document.getElementById('customType').value;
  const color = document.getElementById('customColor').value;
  const coverName = document.getElementById('customCoverName').value;
  const message = document.getElementById('customMessage').value;

  // Build a mailto link so the customer's email opens with all details filled in
  const subject = `Custom Order Request from ${name}`;
  const body = `Hi Sharvee!%0A%0AName: ${name}%0AEmail: ${email}%0AOrder Type: ${type}%0AColour: ${color}%0ACover Name: ${coverName}%0A%0ADetails:%0A${message}`;
  window.open(`mailto:your@email.com?subject=${subject}&body=${body}`, '_blank');
  showToast('💌 Opening your email — we\'ll reply within 24 hrs!');
  e.target.reset();
}

// Close modal on background click
document.getElementById('modalOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// Init
renderProducts();
updateCart();
