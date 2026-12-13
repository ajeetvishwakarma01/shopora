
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
function renderProducts() {
  let filtered = products.filter(product => {

    const matchesCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText) ||
      product.seller.toLowerCase().includes(searchText);

    const matchesPrice =
      activePrice === "all" ||
      product.price < Number(activePrice);

    return matchesCategory && matchesSearch && matchesPrice;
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
          <img src="${escapeHTML(product.image)}"
               alt="${escapeHTML(product.name)}"
               loading="lazy">

          <span class="product-tag">
            ${escapeHTML(product.tag)}
          </span>

          <button class="wishlist-heart ${selected ? "selected" : ""}"
                  data-wishlist="${product.id}">
            ${selected ? "♥" : "♡"}
          </button>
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

          <button class="add-cart"
                  data-cart="${product.id}">
            + Add to Cart
          </button>

          <button class="add-cart"
                  data-details="${product.id}">
            View Details
          </button>

        </div>
      </article>
    `;
  }).join("");

  document.getElementById("emptyMessage").hidden =
    filtered.length !== 0;

  document.getElementById("productSubtitle").textContent =
    filtered.length + " products found";
 
// Advanced Product Filters

const filterCategory =
  document.getElementById("filterCategory");

const filterPrice =
  document.getElementById("filterPrice");

filterCategory.addEventListener("change", () => {
  activeCategory = filterCategory.value;

  document.querySelectorAll(".category-card")
    .forEach(card => {
      card.classList.toggle(
        "active",
        card.dataset.category === activeCategory
      );
    });

  renderProducts();
});

filterPrice.addEventListener("change", () => {
  activePrice = filterPrice.value;
  renderProducts();
});

document.getElementById("clearFilters")
  .addEventListener("click", () => {

    activeCategory = "All";
    activePrice = "all";
    searchText = "";

    searchInput.value = "";
    filterCategory.value = "All";
    filterPrice.value = "all";
    sortSelect.value = "default";

    document.querySelectorAll(".category-card")
      .forEach(card => {
        card.classList.toggle(
          "active",
          card.dataset.category === "All"
        );
      });

    renderProducts();
    showToast("All filters cleared!");
  });

// Product Details

productsGrid.addEventListener("click", event => {

  const button = event.target.closest("[data-details]");

  if (!button) return;

  const id = Number(button.dataset.details);
  const product = products.find(p => p.id === id);

  if (!product) return;

  openModal(`
    <span class="eyebrow">PRODUCT DETAILS</span>

    <div class="details-layout">

      <div>
        <img class="details-image"
             src="${escapeHTML(product.image)}"
             alt="${escapeHTML(product.name)}">
      </div>

      <div class="details-info">

        <span class="product-category">
          ${escapeHTML(product.category)}
        </span>

        <h2>${escapeHTML(product.name)}</h2>

        <div class="details-price">
          ${formatPrice(product.price)}
        </div>

        <p class="details-description">
          Discover this product on Shopora.
          Explore quality products from multiple sellers.
        </p>

        <p><b>Seller:</b> ${escapeHTML(product.seller)}</p>

        <button class="primary-btn"
                id="detailsAddCart">
          Add to Cart
        </button>

      </div>
    </div>
  `);

  document.getElementById("detailsAddCart")
    .addEventListener("click", () => {

      const existing = cart.find(item => item.id === id);

      if (existing) {
        existing.quantity++;
      } else {
        cart.push({ id, quantity: 1 });
      }

      saveData();
      updateCartCount();
      closeModal();
      showToast("Product added to cart!");
    });
});
        }
    
