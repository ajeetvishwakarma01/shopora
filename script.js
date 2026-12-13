
const products = [
  {
    id: 1,
    name: "Premium Casual T-Shirt",
    price: 499,
    category: "Fashion",
    seller: "Style Hub",
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
  },
  {
    id: 2,
    name: "Wireless Headphones",
    price: 1299,
    category: "Electronics",
    seller: "Tech Store",
    tag: "Trending",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    id: 3,
    name: "Modern Wrist Watch",
    price: 899,
    category: "Fashion",
    seller: "Watch World",
    tag: "New",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    id: 4,
    name: "Smartphone",
    price: 14999,
    category: "Electronics",
    seller: "Mobile Zone",
    tag: "Featured",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
  },
  {
    id: 5,
    name: "Home Decor Vase",
    price: 699,
    category: "Home",
    seller: "Home Design",
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600"
  },
  {
    id: 6,
    name: "Beauty Skincare Set",
    price: 799,
    category: "Beauty",
    seller: "Beauty Corner",
    tag: "New",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600"
  },
  {
    id: 7,
    name: "Kids Teddy Bear",
    price: 399,
    category: "Toys",
    seller: "Toy Planet",
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=600"
  },
  {
    id: 8,
    name: "Sports Shoes",
    price: 1599,
    category: "Sports",
    seller: "Sport World",
    tag: "Trending",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    id: 9,
    name: "Classic Backpack",
    price: 999,
    category: "Fashion",
    seller: "Bag House",
    tag: "Featured",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  },
  {
    id: 10,
    name: "Coffee Maker",
    price: 2499,
    category: "Home",
    seller: "Home Design",
    tag: "New",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"
  },
  {
    id: 11,
    name: "Study Books Collection",
    price: 599,
    category: "Books",
    seller: "Book World",
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600"
  },
  {
    id: 12,
    name: "Bluetooth Speaker",
    price: 1199,
    category: "Electronics",
    seller: "Tech Store",
    tag: "Trending",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
  }
];

// Safe demo storage
function loadData(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

let cart = loadData("shopora_cart");
let wishlist = loadData("shopora_wishlist");
let activeCategory = "All";
let searchText = "";

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const cartCount = document.getElementById("cartCount");
const modalOverlay = document.getElementById("modalOverlay");
const modalContent = document.getElementById("modalContent");
const toast = document.getElementById("toast");

function saveData() {
  localStorage.setItem("shopora_cart", JSON.stringify(cart));
  localStorage.setItem("shopora_wishlist", JSON.stringify(wishlist));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function updateCartCount() {
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = total;
}

function formatPrice(price) {
  return "₹" + price.toLocaleString("en-IN");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// Render products
function renderProducts() {
  let filtered = products.filter(product => {
    const matchesCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText) ||
      product.seller.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  if (sortSelect.value === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sortSelect.value === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  if (sortSelect.value === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  productsGrid.innerHTML = filtered.map(product => {
    const selected = wishlist.includes(product.id);

    return `
      <article class="product-card">
        <div class="product-image">
          <img
            src="${escapeHTML(product.image)}"
            alt="${escapeHTML(product.name)}"
            loading="lazy"
            onerror="this.style.display='none'"
          >
          <span class="product-tag">${escapeHTML(product.tag)}</span>

          <button
            class="wishlist-heart ${selected ? "selected" : ""}"
            data-wishlist="${product.id}"
            aria-label="Toggle wishlist"
          >${selected ? "♥" : "♡"}</button>
        </div>

        <div class="product-info">
          <span class="product-category">
            ${escapeHTML(product.category)}
          </span>

          <h3>${escapeHTML(product.name)}</h3>

          <div class="product-price">
            ${formatPrice(product.price)}
          </div>

          <p class="product-seller">
            Sold by: ${escapeHTML(product.seller)}
          </p>

          <button
            class="add-cart"
            data-cart="${product.id}"
          >＋ Add to Cart</button>
        </div>
      </article>
    `;
  }).join("");

  document.getElementById("emptyMessage").hidden =
    filtered.length !== 0;

  document.getElementById("productSubtitle").textContent =
    filtered.length + " products found";
}

// Search
function searchProducts() {
  searchText = searchInput.value.trim().toLowerCase();
  renderProducts();
}

searchInput.addEventListener("input", searchProducts);

document.getElementById("searchBtn").addEventListener("click", searchProducts);

// Category selection
document.getElementById("categoriesGrid")
  .addEventListener("click", event => {

    const button = event.target.closest("[data-category]");
    if (!button) return;

    activeCategory = button.dataset.category;

    document.querySelectorAll(".category-card")
      .forEach(card => card.classList.remove("active"));

    button.classList.add("active");

    renderProducts();

    document.getElementById("products")
      .scrollIntoView({ behavior: "smooth" });
  });

// Sort
sortSelect.addEventListener("change", renderProducts);

// Add to cart
productsGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-cart]");
  if (!button) return;

  const id = Number(button.dataset.cart);
  const product = products.find(p => p.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  saveData();
  updateCartCount();
  showToast("Product added to your cart!");
});

// Wishlist
productsGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-wishlist]");
  if (!button) return;

  const id = Number(button.dataset.wishlist);

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast("Removed from wishlist");
  } else {
    wishlist.push(id);
    showToast("Added to wishlist!");
  }

  saveData();
  renderProducts();
});

// Modal
function openModal(content) {
  modalContent.innerHTML = content;
  modalOverlay.classList.add("show");
}

function closeModal() {
  modalOverlay.classList.remove("show");
}

document.getElementById("modalClose")
  .addEventListener("click", closeModal);

modalOverlay.addEventListener("click", event => {
  if (event.target === modalOverlay) closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

// Cart modal
document.getElementById("cartBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    openModal(`
      <h2>Your Shopping Cart</h2>
      <p>Your cart is empty. Explore our products and add your favorites!</p>
      <button class="primary-btn modal-action" id="continueShopping">
        Explore Products
      </button>
    `);
    return;
  }

  let total = 0;

  const itemsHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return "";

    total += product.price * item.quantity;

    return `
      <div class="modal-item">
        <div>
          <b>${escapeHTML(product.name)}</b>
          <p>${formatPrice(product.price)} × ${item.quantity}</p>
        </div>
        <button data-remove="${product.id}">Remove</button>
      </div>
    `;
  }).join("");

  openModal(`
    <h2>Your Shopping Cart</h2>
    ${itemsHTML}
    <h3 style="margin-top:20px">Total: ${formatPrice(total)}</h3>
    <p>Checkout will be enabled after our backend and payment setup.</p>
  `);
});

// Remove cart product
modalContent.addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");

  if (!button) return;

  const id = Number(button.dataset.remove);
  cart = cart.filter(item => item.id !== id);

  saveData();
  updateCartCount();
  closeModal();

  showToast("Product removed from cart");

  document.getElementById("cartBtn").click();
});

// Continue shopping
modalContent.addEventListener("click", event => {
  if (event.target.id === "continueShopping") {
    closeModal();
    document.getElementById("products")
      .scrollIntoView({ behavior: "smooth" });
  }
});

// Wishlist modal
document.getElementById("wishlistBtn").addEventListener("click", () => {
  const items = products.filter(p => wishlist.includes(p.id));

  if (!items.length) {
    openModal(`
      <h2>Your Wishlist ♡</h2>
      <p>You haven't saved any products yet.</p>
    `);
    return;
  }

  openModal(`
    <h2>Your Wishlist ♡</h2>
    ${items.map(item => `
      <div class="modal-item">
        <div>
          <b>${escapeHTML(item.name)}</b>
          <p>${formatPrice(item.price)}</p>
        </div>
        <button data-wish-remove="${item.id}">Remove</button>
      </div>
    `).join("")}
  `);
});

modalContent.addEventListener("click", event => {
  const button = event.target.closest("[data-wish-remove]");
  if (!button) return;

  const id = Number(button.dataset.wishRemove);

  wishlist = wishlist.filter(item => item !== id);

  saveData();
  renderProducts();

  closeModal();
  showToast("Wishlist updated");
});

// Account
document.getElementById("accountBtn").addEventListener("click", () => {
  openModal(`
    <h2>Welcome to Shopora</h2>
    <p>Customer Login and Signup will be connected with Firebase in Phase 3.</p>
    <p>Seller registration and account verification will be added in later phases.</p>
  `);
});

// Seller
document.getElementById("sellerBtn").addEventListener("click", () => {
  openModal(`
    <h2>Become a Shopora Seller</h2>
    <p>Start your seller journey with Shopora.</p>
    <p>Seller registration, verification and dashboard will be available after backend integration.</p>
    <button class="primary-btn modal-action" id="sellerInfoClose">
      Got it
    </button>
  `);
});

modalContent.addEventListener("click", event => {
  if (event.target.id === "sellerInfoClose") closeModal();
});

// Newsletter demo
document.getElementById("newsletterForm")
  .addEventListener("submit", event => {

    event.preventDefault();

    const email = document.getElementById("emailInput").value;

    document.getElementById("newsletterMessage").textContent =
      "Thanks for your interest! Newsletter service will be connected later.";

    event.target.reset();
  });

// Footer year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Initial setup
updateCartCount();
renderProducts();

console.log("Shopora Phase 1 loaded successfully!");
    
