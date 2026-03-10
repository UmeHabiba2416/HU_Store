// ============================================================
// ShopZen — Shared App Logic
// ============================================================

// --- API Helper ---
async function apiFetch(url, options = {}) {
  try {
    const res = await fetch(url, options)
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      throw new Error(err.message || `HTTP ${res.status}`)
    }
    return await res.json()
  } catch (err) {
    console.error('API Error:', err)
    return null
  }
}

// --- Toast Notification ---
function showToast(message, duration = 3000) {
  const toast = document.getElementById('toast')
  if (!toast) return
  toast.textContent = message
  toast.classList.add('show')
  setTimeout(() => toast.classList.remove('show'), duration)
}

// --- Cart Count ---
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]')
  const total = cart.reduce((sum, i) => sum + (i.qty || 1), 0)
  document.querySelectorAll('#cartCount').forEach(el => (el.textContent = total))
}

// --- Auth State ---
function checkAuth() {
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const greet = document.getElementById('greetUser')
  const authBtn = document.getElementById('authBtn')
  if (user && greet) {
    greet.textContent = `Hello, ${user.name.split(' ')[0]}`
    if (authBtn) authBtn.onclick = showUserMenu
  }
}

function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  location.reload()
}

function showUserMenu() {
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  if (!user) { showAuthModal(); return }
  const confirmed = confirm(`Signed in as ${user.name}\n\nClick OK to sign out.`)
  if (confirmed) logout()
}

// --- Auth Modal ---
function showAuthModal() {
  const modal = document.getElementById('authModal')
  if (modal) modal.style.display = 'flex'
}
function closeAuthModal() {
  const modal = document.getElementById('authModal')
  if (modal) modal.style.display = 'none'
}
function closeModal(e) {
  if (e.target === e.currentTarget) closeAuthModal()
}
function switchTab(tab) {
  document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none'
  document.getElementById('signupForm').style.display = tab === 'signup' ? 'block' : 'none'
  document.getElementById('loginTab').classList.toggle('active', tab === 'login')
  document.getElementById('signupTab').classList.toggle('active', tab === 'signup')
}

async function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim()
  const password = document.getElementById('loginPassword').value
  const errEl = document.getElementById('loginError')
  errEl.textContent = ''

  if (!email || !password) { errEl.textContent = 'Please fill in all fields'; return }

  const data = await apiFetch('/api/users/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })

  if (data?.token) {
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
    closeAuthModal()
    showToast(`Welcome back, ${data.user.name.split(' ')[0]}! 👋`)
    checkAuth()
  } else {
    errEl.textContent = data?.message || 'Login failed'
  }
}

async function handleSignup() {
  const name = document.getElementById('signupName').value.trim()
  const email = document.getElementById('signupEmail').value.trim()
  const password = document.getElementById('signupPassword').value
  const errEl = document.getElementById('signupError')
  errEl.textContent = ''

  if (!name || !email || !password) { errEl.textContent = 'Please fill in all fields'; return }
  if (password.length < 6) { errEl.textContent = 'Password must be at least 6 characters'; return }

  const data = await apiFetch('/api/users/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  })

  if (data?.token) {
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
    closeAuthModal()
    showToast(`Account created! Welcome, ${data.user.name.split(' ')[0]}! 🎉`)
    checkAuth()
  } else {
    errEl.textContent = data?.message || 'Signup failed'
  }
}

// --- Render Products Grid ---
function renderProducts(products) {
  const container = document.getElementById('productsGrid')
  if (!container) return
  container.innerHTML = ''

  products.forEach(p => {
    const discount = p.originalPrice && p.originalPrice > p.price
      ? Math.round((1 - p.price / p.originalPrice) * 100)
      : 0

    const stars = Array.from({ length: 5 }, (_, i) =>
      `<span style="color:${i < Math.round(p.rating) ? '#f0a500' : '#ddd'}">★</span>`
    ).join('')

    container.innerHTML += `
      <div class="product-card" onclick="window.location.href='product.html?id=${p._id}'">
        <div class="product-img-wrap">
          <img 
            src="${p.image}" 
            alt="${p.name}" 
            class="product-img"
            loading="lazy"
            onerror="this.src='https://via.placeholder.com/300x250?text=No+Image'"
          />
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
          ${discount ? `<span class="discount-badge">-${discount}%</span>` : ''}
        </div>
        <div class="product-card-body">
          <p class="product-brand-tag">${p.brand}</p>
          <h3 class="product-card-name">${p.name}</h3>
          <div class="product-rating">
            ${stars}
            <span class="rating-num">${p.rating}</span>
            <span class="rating-count">(${p.numReviews?.toLocaleString() || 0})</span>
          </div>
          <div class="product-card-price">
            <span class="price-main">$${p.price.toFixed(2)}</span>
            ${p.originalPrice && p.originalPrice > p.price
              ? `<span class="price-original">$${p.originalPrice.toFixed(2)}</span>`
              : ''}
          </div>
          <p class="delivery-tag">🚚 FREE Delivery</p>
          <div class="product-card-actions" onclick="event.stopPropagation()">
            <button class="btn-primary" onclick="addToCart(event, '${p._id}', '${p.name.replace(/'/g, "\\'")}', ${p.price}, '${p.image}')">
              Add to Cart
            </button>
            <button class="btn-icon" onclick="addToWishlist(event, '${p._id}', '${p.name.replace(/'/g, "\\'")}', ${p.price}, '${p.image}')" title="Add to Wishlist">
              ♡
            </button>
          </div>
        </div>
      </div>`
  })
}

// --- Cart Actions ---
function addToCart(e, id, name, price, image) {
  if (e) e.stopPropagation()
  const cart = JSON.parse(localStorage.getItem('cart') || '[]')
  const existing = cart.find(i => i.id === id)
  if (existing) existing.qty = (existing.qty || 1) + 1
  else cart.push({ id, name, price, image, qty: 1 })
  localStorage.setItem('cart', JSON.stringify(cart))
  updateCartCount()
  showToast(`🛒 ${name} added to cart!`)
}

function addToWishlist(e, id, name, price, image) {
  if (e) e.stopPropagation()
  const w = JSON.parse(localStorage.getItem('wishlist') || '[]')
  if (!w.find(i => i.id === id)) {
    w.push({ id, name, price, image })
    localStorage.setItem('wishlist', JSON.stringify(w))
    showToast(`♡ ${name} added to wishlist!`)
  } else {
    showToast('Already in your wishlist')
  }
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount()
  checkAuth()
})
