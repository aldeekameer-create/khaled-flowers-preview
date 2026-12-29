const STORE_KEY = "mahmast_store_settings";
const PRODUCTS_KEY = "mahmast_store_products";

const defaultSettings = {
  storeName: "محمص جوز ولوز",
  storeSubtitle: "مكسرات • حلويات • مشروبات • سناكات",
  heroTitle: "أحلى لحظاتك تبدأ من السناك",
  heroText: "مكسرات محمصة، شوكولاتة، كاندي ومشروبات باردة والعروض الحالية من المحل.",
  heroKicker: "اختيارات طازجة لكل مزاج",
  heroImage: "assets/offer-sugar-real.jpg",
  whatsapp: "97059XXXXXXX",
  facebook: "https://www.facebook.com/profile.php?id=61576425305292&locale=ar_AR"
};

const seedProducts = [
  { id:"o-sugar", name:"سكر فضي", price:2, category:"عروض اليوم", description:"الباكيت بسعر العرض", image:"assets/offer-sugar-real.jpg", badge:"عرض المحل", inStock:true },
  { id:"o-juice", name:"عصير أرضي", price:1.5, category:"عروض اليوم", description:"العرض بالنكهتين", image:"assets/offer-juice-real.jpg", badge:"عرض خاص", inStock:true },
  { id:"o-ammar", name:"شوكلاته عمار", price:1, category:"عروض اليوم", description:"قطعة واحدة فقط بشيكل واحد", image:"assets/offer-chocolate-real.jpg", badge:"عرض اليوم", inStock:true },
  { id:"o-finger", name:"اصبع شوكولاتة", price:1.5, category:"عروض اليوم", description:"عرض الاصبع حسب المنشور", image:"assets/offer-finger-real.jpg", badge:"عرض المحل", inStock:true },
  { id:"nuts-1", name:"مكسرات مشكلة", price:25, category:"مكسرات", description:"تشكيلة مميزة من المكسرات المحمصة", image:"assets/category-nuts.jpg", badge:"مختارة بعناية", inStock:true },
  { id:"candy-1", name:"كاندي ملون", price:12, category:"كاندي وحلويات", description:"حلوى ملونة بنكهات متنوعة", image:"assets/category-candy.jpg", badge:"جديد", inStock:true },
  { id:"drink-1", name:"مشروبات باردة", price:3, category:"مشروبات", description:"اختيارات منعشة للجو الحار", image:"assets/category-drinks.jpg", badge:"بارد", inStock:true },
  { id:"chips-1", name:"شيبس وعجينة مقرمشة", price:6, category:"شيبس", description:"نكهات مقرمشة جاهزة للمشاركة", image:"assets/category-chips.jpg", badge:"الأكثر طلباً", inStock:true }
];

const categories = [
  { name:"مكسرات", image:"assets/category-nuts.jpg", subtitle:"محمص ومختلط" },
  { name:"كاندي وحلويات", image:"assets/category-candy.jpg", subtitle:"ألوان ونكهات" },
  { name:"مشروبات", image:"assets/category-drinks.jpg", subtitle:"باردة ومنعشة" },
  { name:"شيبس", image:"assets/category-chips.jpg", subtitle:"مقرمشات خفيفة" }
];

let settings = loadSettings();
let products = loadProducts();
let activeFilter = "الكل";
let cart = {};

function loadSettings() {
  try {
    const saved = localStorage.getItem(STORE_KEY);
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
  } catch (_) {
    return defaultSettings;
  }
}

function loadProducts() {
  try {
    const saved = localStorage.getItem(PRODUCTS_KEY);
    if (saved) return JSON.parse(saved);
  } catch (_) {}
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(seedProducts));
  return seedProducts;
}

function saveProducts() {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  renderProducts();
  renderAdminProducts();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  })[char]);
}

function applySettings() {
  document.getElementById("storeName").textContent = settings.storeName;
  document.getElementById("footerName").textContent = settings.storeName;
  document.getElementById("storeSubtitle").textContent = settings.storeSubtitle;
  document.getElementById("heroKicker").textContent = settings.heroKicker || "اختيارات طازجة لكل مزاج";
  document.getElementById("heroTitle").innerHTML = escapeHTML(settings.heroTitle).replace(/\n/g, "<br>");
  document.getElementById("heroText").textContent = settings.heroText;
  document.getElementById("heroImage").src = settings.heroImage;
  document.getElementById("facebookLink").href = settings.facebook;
  document.title = settings.storeName;
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = categories.map(category => `
    <button class="category-card" type="button" data-category="${escapeHTML(category.name)}">
      <img src="${escapeHTML(category.image)}" alt="${escapeHTML(category.name)}">
      <span>${escapeHTML(category.name)}<small>${escapeHTML(category.subtitle)}</small></span>
    </button>
  `).join("");
  grid.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.category;
      document.querySelectorAll("#filterRow button").forEach(tab =>
        tab.classList.toggle("active", tab.dataset.filter === activeFilter));
      renderProducts();
      document.getElementById("shop").scrollIntoView({ behavior:"smooth" });
    });
  });
}

function renderProducts() {
  const query = (document.getElementById("productSearch")?.value || "").trim();
  const grid = document.getElementById("productGrid");
  const visible = products.filter(product => {
    const matchesCategory = activeFilter === "الكل" ||
      (activeFilter === "عروض اليوم" ? product.category === "عروض اليوم" : product.category === activeFilter);
    const matchesSearch = !query || `${product.name} ${product.description} ${product.category}`.includes(query);
    return matchesCategory && matchesSearch;
  });
  if (!visible.length) {
    grid.innerHTML = '<div class="empty-state">لا توجد منتجات مطابقة</div>';
    return;
  }
  grid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy">
        ${product.badge ? `<span class="product-badge ${product.inStock ? "" : "sold-badge"}">${escapeHTML(product.inStock ? product.badge : "نفذت الكمية")}</span>` : ""}
      </div>
      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description)}</p>
        <div class="product-foot">
          <div class="price">${Number(product.price).toLocaleString("ar")} <small>شيكل</small></div>
          <div class="quantity">
            <button type="button" data-minus="${escapeHTML(product.id)}" aria-label="إنقاص الكمية">−</button>
            <span>${cart[product.id] || 0}</span>
            <button type="button" data-plus="${escapeHTML(product.id)}" aria-label="زيادة الكمية">+</button>
          </div>
        </div>
      </div>
    </article>
  `).join("");
  grid.querySelectorAll("[data-plus]").forEach(button =>
    button.addEventListener("click", () => changeQuantity(button.dataset.plus, 1)));
  grid.querySelectorAll("[data-minus]").forEach(button =>
    button.addEventListener("click", () => changeQuantity(button.dataset.minus, -1)));
}

function changeQuantity(id, delta) {
  const product = products.find(item => item.id === id);
  if (!product || !product.inStock) return;
  cart[id] = Math.max(0, (cart[id] || 0) + delta);
  if (!cart[id]) delete cart[id];
  updateCart();
  renderProducts();
}

function cartItems() {
  return Object.entries(cart).map(([id, quantity]) => ({
    product: products.find(item => item.id === id),
    quantity
  })).filter(item => item.product);
}

function cartTotal() {
  return cartItems().reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);
}

function updateCart() {
  const items = cartItems();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("headerCartCount").textContent = count;
  document.getElementById("floatingCount").textContent = count;
  document.getElementById("floatingTotal").textContent = `${cartTotal().toLocaleString("ar")} شيكل`;
  document.getElementById("floatingCart").classList.toggle("hidden", count === 0);
}

function openCheckout() {
  const items = cartItems();
  if (!items.length) return;
  document.getElementById("cartReview").innerHTML = `
    ${items.map(item => `<div class="cart-review-row"><span>${escapeHTML(item.product.name)} × ${item.quantity}</span><strong>${(Number(item.product.price) * item.quantity).toLocaleString("ar")} شيكل</strong></div>`).join("")}
    <div class="cart-review-row"><span>الإجمالي</span><strong>${cartTotal().toLocaleString("ar")} شيكل</strong></div>
  `;
  document.getElementById("checkoutModal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModals() {
  document.querySelectorAll(".modal.open").forEach(modal => modal.classList.remove("open"));
  document.body.style.overflow = "";
}

document.getElementById("headerCart").addEventListener("click", openCheckout);
document.getElementById("floatingCart").addEventListener("click", openCheckout);
document.querySelectorAll("[data-close-checkout]").forEach(element =>
  element.addEventListener("click", closeModals));

document.getElementById("productSearch").addEventListener("input", renderProducts);
document.getElementById("filterRow").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll("#filterRow button").forEach(tab => tab.classList.toggle("active", tab === button));
  renderProducts();
});

document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const items = cartItems();
  let message = `مرحباً ${settings.storeName} 🍬، أرغب بطلب:\n`;
  items.forEach(item => {
    message += `- ${item.product.name}: ${item.quantity} × ${Number(item.product.price).toLocaleString("ar")} شيكل\n`;
  });
  message += `- الإجمالي: ${cartTotal().toLocaleString("ar")} شيكل\n`;
  message += `- الاسم: ${data.get("name")}\n`;
  message += `- الهاتف: ${data.get("phone")}\n`;
  message += `- العنوان: ${data.get("address")}\n`;
  if (data.get("note")) message += `- ملاحظة: ${data.get("note")}\n`;
  window.open(`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

// Simple beginner-friendly admin
const adminModal = document.getElementById("adminModal");
document.getElementById("adminEntry").addEventListener("click", () => {
  adminModal.classList.add("open");
  document.body.style.overflow = "hidden";
});
document.querySelectorAll("[data-close-admin]").forEach(element =>
  element.addEventListener("click", closeModals));

document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  if (document.getElementById("adminPassword").value === "1234") {
    document.getElementById("adminLogin").classList.add("hidden");
    document.getElementById("adminDashboard").classList.remove("hidden");
    fillSettingsForm();
    renderAdminProducts();
  } else {
    alert("كلمة المرور غير صحيحة");
  }
});

document.querySelectorAll("[data-admin-tab]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-admin-tab]").forEach(tab => tab.classList.remove("active"));
    button.classList.add("active");
    document.getElementById("productsAdmin").classList.toggle("hidden", button.dataset.adminTab !== "products");
    document.getElementById("settingsAdmin").classList.toggle("hidden", button.dataset.adminTab !== "settings");
  });
});

function renderAdminProducts() {
  const container = document.getElementById("adminProducts");
  container.innerHTML = products.map(product => `
    <article class="admin-row">
      <img src="${escapeHTML(product.image)}" alt="">
      <div><strong>${escapeHTML(product.name)}</strong><span>${Number(product.price).toLocaleString("ar")} شيكل • ${escapeHTML(product.category)}</span></div>
      <div class="admin-actions">
        <button type="button" data-edit="${escapeHTML(product.id)}" title="تعديل">✎</button>
        <button type="button" data-delete="${escapeHTML(product.id)}" title="حذف">×</button>
      </div>
    </article>
  `).join("");
  container.querySelectorAll("[data-edit]").forEach(button =>
    button.addEventListener("click", () => editProduct(button.dataset.edit)));
  container.querySelectorAll("[data-delete]").forEach(button =>
    button.addEventListener("click", () => {
      if (!confirm("حذف هذا المنتج؟")) return;
      products = products.filter(product => product.id !== button.dataset.delete);
      saveProducts();
    }));
}

document.getElementById("addProduct").addEventListener("click", resetProductForm);
document.getElementById("cancelProduct").addEventListener("click", resetProductForm);

function resetProductForm() {
  const form = document.getElementById("productForm");
  form.reset();
  form.elements.id.value = "";
  document.getElementById("productEditorTitle").textContent = "إضافة منتج";
  form.elements.name.focus();
}

function editProduct(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  const form = document.getElementById("productForm");
  form.elements.id.value = product.id;
  form.elements.name.value = product.name;
  form.elements.price.value = product.price;
  form.elements.category.value = product.category;
  form.elements.description.value = product.description;
  form.elements.image.value = product.image;
  form.elements.badge.value = product.badge || "";
  document.getElementById("productEditorTitle").textContent = "تعديل المنتج";
}

document.getElementById("productForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  let image = data.get("image")?.trim();
  const file = data.get("imageFile");
  if (file && file.size) image = await readFile(file);
  if (!image) image = "assets/category-candy.jpg";
  const id = data.get("id");
  const product = {
    id: id || `product-${Date.now()}`,
    name: data.get("name").trim(),
    price: Number(data.get("price")),
    category: data.get("category"),
    description: data.get("description").trim(),
    image,
    badge: data.get("badge").trim(),
    inStock: true
  };
  products = id ? products.map(item => item.id === id ? product : item) : [product, ...products];
  saveProducts();
  resetProductForm();
});

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function fillSettingsForm() {
  const form = document.getElementById("settingsForm");
  Object.keys(defaultSettings).forEach(key => {
    if (form.elements[key]) form.elements[key].value = settings[key] || "";
  });
}

document.getElementById("settingsForm").addEventListener("submit", event => {
  event.preventEventDefault();
  const data = new FormData(event.currentTarget);
  Object.keys(defaultSettings).forEach(key => {
    if (data.get(key)) settings[key] = data.get(key).trim();
  });
  localStorage.setItem(STORE_KEY, JSON.stringify(settings));
  applySettings();
  alert("تم حفظ معلومات الموقع");
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModals();
});

applySettings();
renderCategories();
renderProducts();
updateCart();
