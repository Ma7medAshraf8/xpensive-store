const FALLBACK_IMAGE = "images/placeholder.png";
let activeCategory = "all";
let activeQuery = "";
let currentDiscount = Number(localStorage.getItem("xpensiveDiscount")) || 0;

function categoryList() {
  return Object.entries(window.CATEGORIES || {});
}

function allCategoryProducts() {
  return categoryList().flatMap(([categoryKey, category]) =>
    category.products.map((product) => ({ ...product, categoryKey, categoryLabel: category.label }))
  );
}

function allProducts() {
  const standaloneProducts = (window.ALL_PRODUCTS || []).map((product) => ({
    ...product,
    categoryKey: "all-products",
    categoryLabel: "كل المنتجات"
  }));
  const collectionProducts = (window.COLLECTIONS || []).flatMap((collection) =>
    collection.products.map((product) => ({
      ...product,
      collectionId: collection.id,
      collectionName: collection.nameAr || collection.name,
      categoryKey: "collections",
      categoryLabel: collection.nameAr || collection.name
    }))
  );
  return [...allCategoryProducts(), ...standaloneProducts, ...collectionProducts];
}

function findProduct(id) {
  return allProducts().find((product) => String(product.id) === String(id));
}

function productSizes(product) {
  return String(product?.sizes || "").split(",").map((size) => size.trim()).filter(Boolean);
}

function safeImage(product, cover = false) {
  if (!product) return FALLBACK_IMAGE;
  return cover ? product.fallbackCover || product.fallbackImage || FALLBACK_IMAGE : product.fallbackImage || FALLBACK_IMAGE;
}

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function setCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
}

function getWishlist() {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
}

function setWishlist(items) {
  localStorage.setItem("wishlist", JSON.stringify(items));
}

function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.innerText = msg;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 3000);
}

function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  document.querySelectorAll(".cart-badge").forEach((badge) => {
    badge.innerText = total;
    badge.style.display = total > 0 ? "flex" : "none";
  });
}

const updateCartIcon = updateCartBadge;

function addToCart(name, price, image, sizes, selectedSize = "", quantity = 1, id = "") {
  const cart = getCart();
  const sizeString = Array.isArray(sizes) ? sizes.join(",") : String(sizes || "");
  const existing = cart.find((item) => item.name === name && item.selectedSize === selectedSize);

  if (existing) existing.quantity += Number(quantity);
  else cart.push({ id, name, price: Number(price), image, sizes: sizeString, selectedSize, quantity: Number(quantity) });

  setCart(cart);
  showToast("تمت إضافة المنتج إلى السلة");
}

function addToCartById(id, selectedSize = "", quantity = 1) {
  const product = findProduct(id);
  if (!product) return;
  addToCart(product.name, product.price, product.image, product.sizes, selectedSize, quantity, product.id);
}

function toggleWishlist(name, price, image, id = "") {
  const wishlist = getWishlist();
  const found = wishlist.findIndex((item) => item.name === name);
  if (found >= 0) {
    wishlist.splice(found, 1);
    showToast("تم حذف المنتج من المفضلة");
  } else {
    wishlist.push({ id, name, price: Number(price), image });
    showToast("تمت إضافة المنتج إلى المفضلة");
  }
  setWishlist(wishlist);
  renderWishlist();
}

function toggleWishlistById(id) {
  const product = findProduct(id);
  if (product) toggleWishlist(product.name, product.price, product.image, product.id);
}

function productCard(product, extraClass = "") {
  const hasDiscount = product.originalPrice && product.discountPercent;
  const priceHtml = hasDiscount
    ? `<div class="price price-sale"><span>EGP ${product.price}</span><del>EGP ${product.originalPrice}</del><strong>خصم ${product.discountPercent}%</strong></div>`
    : `<div class="price">EGP ${product.price}</div>`;
  return `
    <article class="product-card reveal-card ${extraClass}">
      <div class="product-image">
        <a href="product.html?id=${encodeURIComponent(product.id)}">
          <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='${safeImage(product)}'">
        </a>
        <div class="product-actions">
          <button type="button" onclick="toggleWishlistById('${product.id}')" title="المفضلة"><i class="fa-regular fa-heart"></i></button>
          <a href="product.html?id=${encodeURIComponent(product.id)}" title="عرض المنتج"><i class="fa-regular fa-eye"></i></a>
        </div>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description || ""}</p>
        ${priceHtml}
        <div class="sizes">المقاسات: ${product.sizes}</div>
        <button onclick="addToCart('${product.name}', ${product.price}, '${product.image}', '${product.sizes}', '', 1, '${product.id}')">اطلبي الآن</button>
      </div>
    </article>`;
}

function renderProducts(category = activeCategory) {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  activeCategory = category;
  let products = category === "all"
    ? allCategoryProducts()
    : (window.CATEGORIES?.[category]?.products || []).map((product) => ({ ...product, categoryKey: category }));

  if (activeQuery) {
    products = products.filter((product) => `${product.name} ${product.description || ""}`.includes(activeQuery));
  }

  grid.innerHTML = products.length ? products.map((product) => productCard(product)).join("") : `<p class="empty-cart">لا توجد منتجات مطابقة</p>`;
  refreshReveal();
}

function renderShopProducts(category = "all") {
  const grid = document.getElementById("shopProductsGrid");
  if (!grid) return;

  activeCategory = category;
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.filter === category);
  });

  let products = [];
  if (category === "all") {
    products = allCategoryProducts();
  } else {
    products = (window.CATEGORIES?.[category]?.products || []).map((product) => ({ ...product, categoryKey: category }));
  }

  if (products.length === 0) {
    grid.innerHTML = `<p class="empty-cart">لا توجد منتجات في هذا القسم حالياً</p>`;
    return;
  }

  grid.innerHTML = products.map((product) => productCard(product, "shop-card")).join("");
  refreshReveal();
}

function filterProducts(category) {
  document.querySelectorAll(".filter-tab, .filter-buttons button").forEach((button) => button.classList.remove("active"));
  document.querySelectorAll(`[data-filter="${category}"]`).forEach((button) => button.classList.add("active"));
  renderProducts(category);
}

function searchProducts(query) {
  activeQuery = String(query || "").trim();
  renderProducts(activeCategory);
}

function renderAllProducts() {
  const grid = document.getElementById("allProductsGrid");
  if (!grid) return;
  const products = window.ALL_PRODUCTS?.length ? window.ALL_PRODUCTS : allCategoryProducts();
  grid.innerHTML = products.map((product) => productCard(product, "flat-card all-product-card")).join("");
  refreshReveal();
}

function goToCategory(cat) {
  window.location.href = `shop.html?category=${encodeURIComponent(cat)}`;
}

function renderEidCollection() {
  const grid = document.getElementById("eidProductsGrid");
  const collection = (window.COLLECTIONS || []).find((item) => item.id === "eid-2026") || (window.COLLECTIONS || [])[0];
  if (!grid || !collection) return;
  grid.innerHTML = collection.products.map((product) => productCard({ ...product, collectionId: collection.id }, "flat-card eid-outfit-card")).join("");
  refreshReveal();
}

function renderCollections() {
  const grid = document.getElementById("collectionsGrid");
  if (!grid) return;
  grid.innerHTML = (window.COLLECTIONS || []).map((collection) => `
    <article class="collection-card" onclick="location.href='collection-page.html?id=${collection.id}'">
      <img class="collection-cover" src="${collection.cover}" alt="${collection.nameAr || collection.name}" onerror="this.onerror=null;this.src='${safeImage(collection, true)}'">
      <div class="collection-info">
        <h2>${collection.nameAr || collection.name}</h2>
        <p>${collection.description}</p>
        <button class="collection-btn" type="button">شوفي الكولكشن</button>
      </div>
    </article>`).join("");
  refreshReveal();
}

function renderCollectionPage() {
  const details = document.getElementById("collectionDetails");
  const grid = document.getElementById("collectionProductsGrid");
  if (!details || !grid) return;
  const id = new URLSearchParams(location.search).get("id") || "eid-2026";
  const collection = (window.COLLECTIONS || []).find((item) => item.id === id) || (window.COLLECTIONS || [])[0];
  if (!collection) return;
  const title = collection.nameAr || collection.name;
  document.title = `${title} - Xpensive`;
  const crumb = document.getElementById("collectionCrumb");
  if (crumb) crumb.textContent = title;
  details.innerHTML = `
    <div><h1>${title}</h1><p>${collection.description}</p></div>
    <img src="${collection.cover}" alt="${title}" onerror="this.onerror=null;this.src='${safeImage(collection, true)}'">`;
  grid.classList.toggle("collection-products-vertical", collection.id === "eid-2026");
  grid.innerHTML = collection.products.map((product) => productCard(
    { ...product, collectionId: collection.id },
    collection.id === "eid-2026" ? "eid-outfit-card" : ""
  )).join("");
  refreshReveal();
}

function renderProductPage() {
  const box = document.getElementById("productDetails");
  if (!box) return;
  const id = new URLSearchParams(location.search).get("id") || "ab-1";
  const product = findProduct(id) || allProducts()[0];
  const sizes = productSizes(product);
  document.title = `${product.name} - Xpensive`;
  const crumb = document.getElementById("crumbName");
  if (crumb) crumb.textContent = product.name;
  box.innerHTML = `
    <div class="product-gallery">
      <img id="mainProductImage" class="main-product-image" src="${product.image}" alt="${product.name}" onclick="this.classList.toggle('zoomed')" onerror="this.onerror=null;this.src='${safeImage(product)}'">
      <div class="thumbs"><button type="button" onclick="changeProductImage('${product.image}')"><img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='${safeImage(product)}'"></button></div>
    </div>
    <div class="product-copy">
      <h1>${product.name}</h1>
      <div class="product-price">EGP ${product.price}</div>
      <p>${product.description || "تصميم أنيق بخامة مريحة من Xpensive."}</p>
      <div class="size-picker"><h3>اختاري المقاس</h3><div>${sizes.map((size) => `<button class="size-btn" type="button" data-tooltip="اختاري ${size}" onclick="selectSize(this, '${size}')">${size}</button>`).join("")}</div></div>
      <details class="size-table"><summary>جدول المقاسات</summary><table><tr><th>المقاس</th><th>الصدر</th><th>الوسط</th></tr><tr><td>S</td><td>86-90</td><td>66-72</td></tr><tr><td>M</td><td>91-96</td><td>73-78</td></tr><tr><td>L</td><td>97-104</td><td>79-86</td></tr><tr><td>XL</td><td>105-112</td><td>87-94</td></tr></table></details>
      <div class="qty-control"><span>الكمية</span><button onclick="changeQty(-1)">-</button><strong id="productQty">1</strong><button onclick="changeQty(1)">+</button></div>
      <div class="product-cta"><button class="primary-btn" onclick="addCurrentProduct('${product.id}')">أضيفي للسلة</button><button class="secondary-btn" onclick="toggleWishlistById('${product.id}')">أضيفي للمفضلة</button></div>
    </div>`;
  const relatedBox = document.getElementById("relatedProducts");
  if (relatedBox) relatedBox.innerHTML = allCategoryProducts().filter((item) => item.categoryKey === product.categoryKey && item.id !== product.id).slice(0, 4).map((item) => productCard(item)).join("");
  refreshReveal();
}

function changeProductImage(src) {
  const image = document.getElementById("mainProductImage");
  if (image) image.src = src;
}

function selectSize(button, size) {
  document.querySelectorAll(".size-btn").forEach((btn) => btn.classList.remove("selected"));
  button.classList.add("selected");
  button.closest(".product-copy").dataset.size = size;
}

function changeQty(delta) {
  const qty = document.getElementById("productQty");
  if (qty) qty.textContent = Math.max(1, Number(qty.textContent) + delta);
}

function addCurrentProduct(id) {
  const product = findProduct(id);
  const size = document.querySelector(".product-copy")?.dataset.size || "";
  const qty = Number(document.getElementById("productQty")?.textContent || 1);
  if (!size) return showToast("اختاري المقاس أولا");
  addToCartById(id, size, qty);
}

function loadCart() {
  const cartBox = document.getElementById("cartItems");
  const totalBox = document.getElementById("totalPrice");
  if (!cartBox || !totalBox) return;
  const cart = getCart();
  cartBox.innerHTML = "";
  if (!cart.length) {
    cartBox.innerHTML = `<p class="empty-cart">السلة فارغة حاليا</p>`;
    totalBox.textContent = "0";
    const discountBox = document.getElementById("discountValue");
    if (discountBox) discountBox.textContent = "0";
    return;
  }
  let subtotal = 0;
  cart.forEach((item, index) => {
    subtotal += item.price * item.quantity;
    const sizesOptions = String(item.sizes).split(",").map((size) => `<option value="${size}" ${item.selectedSize === size ? "selected" : ""}>${size}</option>`).join("");
    cartBox.innerHTML += `
      <div class="cart-item">
        <div class="cart-image"><img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'"></div>
        <div class="cart-details">
          <h2>${item.name}</h2>
          <p class="cart-price">السعر: ${item.price} EGP</p>
          <label>اختاري المقاس</label>
          <select onchange="updateSize(${index}, this.value)"><option value="">اختاري المقاس</option>${sizesOptions}</select>
          <label>الكمية</label>
          <div class="quantity-box"><button onclick="decreaseQty(${index})">-</button><span>${item.quantity}</span><button onclick="increaseQty(${index})">+</button></div>
          <button class="remove-btn" onclick="removeFromCart(${index})">حذف المنتج</button>
        </div>
      </div>`;
  });
  const discount = Math.min(currentDiscount, subtotal);
  const discountBox = document.getElementById("discountValue");
  if (discountBox) discountBox.textContent = discount;
  totalBox.textContent = subtotal - discount;
}

function updateSize(index, size) {
  const cart = getCart();
  cart[index].selectedSize = size;
  setCart(cart);
}

function increaseQty(index) {
  const cart = getCart();
  cart[index].quantity += 1;
  setCart(cart);
  loadCart();
}

function decreaseQty(index) {
  const cart = getCart();
  if (cart[index].quantity > 1) cart[index].quantity -= 1;
  else cart.splice(index, 1);
  setCart(cart);
  loadCart();
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  setCart(cart);
  loadCart();
  showToast("تم حذف المنتج من السلة");
}

function applyCoupon() {
  const code = document.getElementById("couponCode").value.trim().toUpperCase();
  currentDiscount = code === "XPENSIVE10" ? 100 : 0;
  localStorage.setItem("xpensiveDiscount", String(currentDiscount));
  showToast(currentDiscount ? "تم تطبيق كود الخصم" : "كود الخصم غير صحيح");
  loadCart();
}

function validatePhone(phone) {
  return /^01[0125][0-9]{8}$/.test(String(phone).trim());
}

function saveOrder() {
  const order = {
    items: getCart(),
    total: document.getElementById("totalPrice")?.textContent || "0",
    customer: {
      name: document.getElementById("customerName")?.value || "",
      phone: document.getElementById("customerPhone")?.value || "",
      address: document.getElementById("customerAddress")?.value || ""
    },
    timestamp: new Date().toISOString()
  };
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));
  localStorage.setItem("customerData", JSON.stringify(order.customer));
  return order;
}

function checkoutOrder() {
  const cart = getCart();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const total = document.getElementById("totalPrice").textContent;
  if (!cart.length) return showToast("السلة فارغة");
  if (cart.some((item) => !item.selectedSize)) return showToast("اختاري المقاس لكل المنتجات");
  if (!name || !phone || !address) return showToast("كملي بيانات الطلب");
  if (!validatePhone(phone)) return showToast("اكتبي رقم مصري صحيح");
  saveOrder();
  const productsText = cart.map((item, index) => `${index + 1}. ${item.name}\nالمقاس: ${item.selectedSize}\nالكمية: ${item.quantity}\nالسعر: ${item.price * item.quantity} EGP`).join("\n\n");
  const message = encodeURIComponent(`طلب جديد من Xpensive\n\nالمنتجات:\n${productsText}\n\nالإجمالي: ${total} EGP\n\nبيانات العميلة:\nالاسم: ${name}\nالموبايل: ${phone}\nالعنوان: ${address}\n\nشكرا لاختيارك Xpensive`);
  window.open(`https://wa.me/201093337455?text=${message}`, "_blank");
}

function fillCustomerData() {
  const data = JSON.parse(localStorage.getItem("customerData")) || {};
  ["Name", "Phone", "Address"].forEach((field) => {
    const input = document.getElementById(`customer${field}`);
    const key = field.toLowerCase();
    if (input && data[key]) input.value = data[key];
  });
}

function renderWishlist() {
  const grid = document.getElementById("wishlistGrid");
  if (!grid) return;
  const wishlist = getWishlist();
  if (!wishlist.length) {
    grid.innerHTML = `<p class="empty-cart">المفضلة فارغة حاليا</p>`;
    return;
  }
  grid.innerHTML = wishlist.map((item) => {
    const product = item.id ? findProduct(item.id) : allProducts().find((productItem) => productItem.name === item.name);
    return productCard(product || { ...item, sizes: "", description: "منتج محفوظ في المفضلة" });
  }).join("");
  refreshReveal();
}

function sendContact(event) {
  event.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMessage").value.trim();
  const text = encodeURIComponent(`رسالة من موقع Xpensive\nالاسم: ${name}\nالإيميل: ${email}\nالرسالة: ${message}`);
  window.open(`https://wa.me/201093337455?text=${text}`, "_blank");
}

function initMobileMenu() {
  const bars = document.querySelector(".fa-bars");
  const nav = document.querySelector("nav");
  if (!bars || !nav) return;
  bars.addEventListener("click", (event) => {
    event.stopPropagation();
    nav.classList.toggle("open");
  });
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !bars.contains(event.target)) nav.classList.remove("open");
  });
}

function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;
  window.addEventListener("scroll", () => btn.classList.toggle("show", window.scrollY > 420));
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

let revealObserver;
function initReveal() {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.12 });
  refreshReveal();
}

function refreshReveal() {
  if (!revealObserver) return;
  document.querySelectorAll(".reveal, .reveal-card, .product-card, .glass-panel, .collection-card, .category-card").forEach((el) => revealObserver.observe(el));
}

function initDarkMode() {
  if (localStorage.getItem("darkMode") === "true") document.body.classList.add("dark-mode");
  document.querySelectorAll(".dark-toggle").forEach((btn) => btn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("darkMode", document.body.classList.contains("dark-mode"));
  }));
}

function initCursor() {
  const dot = document.querySelector(".cursor-dot");
  if (!dot || matchMedia("(max-width: 900px)").matches) return;
  window.addEventListener("mousemove", (event) => {
    dot.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
  });
}

function initSplash() {
  const splash = document.getElementById("splash");
  if (!splash) return;
  setTimeout(() => splash.classList.add("hide"), 2000);
}

function initShopCategoryFromUrl() {
  const category = new URLSearchParams(location.search).get("category");
  if (document.getElementById("shopProductsGrid")) {
    renderShopProducts(category && window.CATEGORIES?.[category] ? category : "all");
  } else if (category && window.CATEGORIES?.[category]) {
    filterProducts(category);
  }
}

function initShopPage() {
  initShopCategoryFromUrl();
}

window.onload = function () {
  initSplash();
  initCursor();
  initMobileMenu();
  initBackToTop();
  initReveal();
  initDarkMode();
  updateCartBadge();
  renderProducts();
  initShopPage();
  renderAllProducts();
  renderEidCollection();
  renderCollections();
  renderCollectionPage();
  renderProductPage();
  renderWishlist();
  fillCustomerData();
  loadCart();
};
