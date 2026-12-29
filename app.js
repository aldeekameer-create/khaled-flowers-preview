const STORE_KEY = "mahmast_store_settings";
const PRODUCTS_KEY = "mahmast_store_products";
const ORDERS_KEY = "mahmast_store_orders";
const ADMINS_KEY = "mahmast_store_admins";
const VISITS_KEY = "mahmast_store_visits";

const defaultSettings = {
  storeName: "محمص جوز ولوز",
  storeSubtitle: "مكسرات • حلويات • مشروبات • سناكات",
  heroTitle: "أحلى لحظاتك تبدأ من السناك",
  heroText: "مكسرات محمصة، شوكولاتة، كاندي ومشروبات باردة والعروض الحالية من المحل.",
  heroKicker: "اختيارات طازجة لكل مزاج",
  heroImage: "assets/nuts-main.jpg",
  heroImageAlt: "assets/nuts-main.jpg",
  themePrimary: "#54271F",
  themeAccent: "#F39A1A",
  aboutTitle: "كل السناكات اللي بتحبها\nبمكان واحد",
  aboutText: "مكسرات وكاندي ومشروبات وشيبس وعروض يومية، جاهزين نستقبلكم في رام الله.",
  aboutImage: "assets/nuts-main.jpg",
  logoImage: "assets/nuts-logo-real.jpg",
  whatsapp: "97059XXXXXXX",
  facebook: "https://www.facebook.com/profile.php?id=61576425305292&locale=ar_AR",
  seoTitle: "محمص جوز ولوز - رام الله",
  seoDescription: "محمص جوز ولوز في رام الله، فلسطين | مكسرات محمصة، حلويات، كاندي، مشروبات وشيبس وعروض يومية.",
  seoKeywords: "محمص جوز ولوز, مكسرات رام الله, حلويات, كاندي, شيبس, مشروبات",
  customUrl: "https://aldeekameer-create.github.io/khaled-flowers-preview/",
  branch1Name: "الفرع الأول",
  branch1Address: "",
  branch1Phone: "",
  branch2Name: "الفرع الثاني",
  branch2Address: "",
  branch2Phone: "",
  branch3Name: "الفرع الثالث",
  branch3Address: "",
  branch3Phone: "",
  branches: [
    { id:"branch-main", name:"الفرع الأول", address:"", phone:"" },
    { id:"branch-two", name:"الفرع الثاني", address:"", phone:"" },
    { id:"branch-three", name:"الفرع الثالث", address:"", phone:"" }
  ],
  accounts: [
    { id:"super-admin", username:"admin", password:"1234", role:"super", branch:"all", permissions:["all"] }
  ],
  categoryNutsImage: "assets/nuts-main.jpg",
  categoryCandyImage: "assets/category-candy.jpg",
  categoryDrinksImage: "assets/category-drinks.jpg",
  categoryChipsImage: "assets/category-chips.jpg"
};

const seedProducts = [
  { id:"o-sugar", name:"سكر فضي", price:2, category:"عروض اليوم", description:"الباكيت بسعر العرض", image:"assets/offer-sugar-real.jpg", badge:"عرض المحل", inStock:true },
  { id:"o-juice", name:"عصير أرضي", price:1.5, category:"عروض اليوم", description:"العرض بالنكهتين", image:"assets/offer-juice-real.jpg", badge:"عرض خاص", inStock:true },
  { id:"o-ammar", name:"شوكلاته عمار", price:1, category:"عروض اليوم", description:"قطعة واحدة فقط بشيكل واحد", image:"assets/offer-chocolate-real.jpg", badge:"عرض اليوم", inStock:true },
  { id:"o-finger", name:"اصبع شوكولاتة", price:1.5, category:"عروض اليوم", description:"عرض الاصبع حسب المنشور", image:"assets/offer-finger-real.jpg", badge:"عرض المحل", inStock:true },
  { id:"nuts-1", name:"مكسرات مشكلة", price:25, pricePerKg:25, category:"مكسرات", description:"تشكيلة مميزة من المكسرات المحمصة", image:"assets/nuts-main.jpg", badge:"مختارة بعناية", inStock:true, weightEnabled:true },
  { id:"candy-1", name:"كاندي ملون", price:12, category:"كاندي وحلويات", description:"حلوى ملونة بنكهات متنوعة", image:"assets/category-candy.jpg", badge:"جديد", inStock:true },
  { id:"drink-1", name:"مشروبات باردة", price:3, category:"مشروبات", description:"اختيارات منعشة للجو الحار", image:"assets/category-drinks.jpg", badge:"بارد", inStock:true },
  { id:"chips-1", name:"شيبس وعجينة مقرمشة", price:6, category:"شيبس", description:"نكهات مقرمشة جاهزة للمشاركة", image:"assets/category-chips.jpg", badge:"الأكثر طلباً", inStock:true }
];

const categories = [
  { name:"مكسرات", key:"categoryNutsImage", fallback:"assets/nuts-main.jpg", subtitle:"محمص ومختلط" },
  { name:"كاندي وحلويات", key:"categoryCandyImage", fallback:"assets/category-candy.jpg", subtitle:"ألوان ونكهات" },
  { name:"مشروبات", key:"categoryDrinksImage", fallback:"assets/category-drinks.jpg", subtitle:"باردة ومنعشة" },
  { name:"شيبس", key:"categoryChipsImage", fallback:"assets/category-chips.jpg", subtitle:"مقرمشات خفيفة" }
];

let settings = loadSettings();
let products = loadProducts();
let activeFilter = "الكل";
let cart = {};
let currentAdmin = null;

function loadSettings() {
  try {
    const saved = localStorage.getItem(STORE_KEY);
    if (saved) {
      const stored = { ...defaultSettings, ...JSON.parse(saved) };
      if (stored.heroImage === "assets/offer-sugar-real.jpg") {
        stored.heroImage = "assets/nuts-main.jpg";
      }
      if (stored.aboutImage === "assets/offer-juice-real.jpg") {
        stored.aboutImage = "assets/nuts-main.jpg";
      }
      return stored;
    }
  } catch (_) {
    return defaultSettings;
  }
  return defaultSettings;
}

function loadProducts() {
  try {
    const saved = localStorage.getItem(PRODUCTS_KEY);
    if (saved) {
      const stored = JSON.parse(saved).map(product => {
        if (product.category === "مكسرات" && product.id === "nuts-1") {
          return { ...product, weightEnabled:true, pricePerKg:Number(product.pricePerKg || product.price) };
        }
        return product;
      });
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(stored));
      return stored;
    }
  } catch (_) {}
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(seedProducts));
  return seedProducts;
}

function saveProducts() {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  renderProducts();
  renderAdminProducts();
  renderTicker();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  })[char]);
}

function applySettings() {
  document.documentElement.style.setProperty("--brown", settings.themePrimary || "#54271F");
  document.documentElement.style.setProperty("--orange", settings.themeAccent || "#F39A1A");
  document.getElementById("storeName").textContent = settings.storeName;
  document.getElementById("footerName").textContent = settings.storeName;
  document.getElementById("storeSubtitle").textContent = settings.storeSubtitle;
  document.getElementById("heroKicker").textContent = settings.heroKicker || "اختيارات طازجة لكل مزاج";
  document.getElementById("heroTitle").innerHTML = escapeHTML(settings.heroTitle).replace(/\n/g, "<br>");
  document.getElementById("heroText").textContent = settings.heroText;
  document.getElementById("heroImage").src = settings.heroImage;
  if (document.getElementById("aboutImage")) document.getElementById("aboutImage").src = settings.aboutImage;
  if (document.getElementById("logoImage")) document.getElementById("logoImage").src = settings.logoImage;
  if (document.getElementById("aboutTitle")) document.getElementById("aboutTitle").innerHTML = escapeHTML(settings.aboutTitle).replace(/\n/g, "<br>");
  if (document.getElementById("aboutText")) document.getElementById("aboutText").textContent = settings.aboutText;
  document.getElementById("facebookLink").href = settings.facebook;
  document.title = settings.seoTitle || settings.storeName;
  document.getElementById("seoTitle").textContent = document.title;
  document.getElementById("seoDescription").setAttribute("content", settings.seoDescription || "");
  document.getElementById("seoKeywords").setAttribute("content", settings.seoKeywords || "");
  document.getElementById("seoCanonical").setAttribute("href", settings.customUrl || location.href);
  renderBranchOptions();
  renderCategories();
}

function getBranches() {
  if (Array.isArray(settings.branches) && settings.branches.length) {
    return settings.branches.filter(branch => branch.name);
  }
  return [1, 2, 3].map(number => ({
    id: `branch-${number}`,
    name: settings[`branch${number}Name`],
    address: settings[`branch${number}Address`],
    phone: settings[`branch${number}Phone`]
  })).filter(branch => branch.name);
}

function renderBranchOptions() {
  const select = document.getElementById("branchSelect");
  if (!select) return;
  const branches = getBranches();
  select.innerHTML = `<option value="">اختر أقرب فرع</option>` + branches.map((branch, index) =>
    `<option value="${index}">${escapeHTML(branch.name)}${branch.address ? ` — ${escapeHTML(branch.address)}` : ""}</option>`
  ).join("");
}

function renderTicker() {
  const track = document.getElementById("tickerTrack");
  if (!track) return;
  const active = products.filter(product => product.inStock);
  const offers = active.length ? active : products;
  const items = offers.map(product => {
    const price = product.category === "مكسرات" && product.weightEnabled
      ? `${Number(product.pricePerKg || product.price).toLocaleString("ar")} شيكل للكغم`
      : `${Number(product.price).toLocaleString("ar")} شيكل`;
    return `<span>${escapeHTML(product.name)} — ${price}</span><i>•</i>`;
  }).join("");
  track.innerHTML = items + items;
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = categories.map(category => `
    <button class="category-card" type="button" data-category="${escapeHTML(category.name)}">
      <img src="${escapeHTML(settings[category.key] || category.fallback)}" alt="${escapeHTML(category.name)}">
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
          ${product.category === "مكسرات" && product.weightEnabled ? `
            <div class="weight-options">
              <div class="weight-control">
                <button type="button" data-weight-minus="${escapeHTML(product.id)}" aria-label="إنقاص الكيلو">−</button>
                <span>${formatWeight(cart[product.id]?.kilograms)}</span>
                <button type="button" data-weight-plus="${escapeHTML(product.id)}" aria-label="زيادة ربع كيلو" ${product.inStock ? "" : "disabled"}>+</button>
              </div>
              <label>أو ادفع مبلغاً
                <input type="number" min="1" step="0.5" value="${cart[product.id]?.amount || ""}" data-weight-amount="${escapeHTML(product.id)}" placeholder="${Number(product.pricePerKg || product.price).toLocaleString("ar")} شيكل/كغم">
              </label>
            </div>
          ` : `
          <div class="quantity">
            <button type="button" data-minus="${escapeHTML(product.id)}" aria-label="إنقاص الكمية">−</button>
            <span>${cart[product.id] || 0}</span>
            <button type="button" data-plus="${escapeHTML(product.id)}" aria-label="زيادة الكمية" ${product.inStock ? "" : "disabled"}>+</button>
          </div>
          `}
        </div>
      </div>
    </article>
  `).join("");
  grid.querySelectorAll("[data-plus]").forEach(button =>
    button.addEventListener("click", () => changeQuantity(button.dataset.plus, 1)));
  grid.querySelectorAll("[data-minus]").forEach(button =>
    button.addEventListener("click", () => changeQuantity(button.dataset.minus, -1)));
  grid.querySelectorAll("[data-weight-plus]").forEach(button =>
    button.addEventListener("click", () => changeWeight(button.dataset.weightPlus, 0.25)));
  grid.querySelectorAll("[data-weight-minus]").forEach(button =>
    button.addEventListener("click", () => changeWeight(button.dataset.weightMinus, -0.25)));
  grid.querySelectorAll("[data-weight-amount]").forEach(input =>
    input.addEventListener("change", () => setWeightByAmount(input.dataset.weightAmount, Number(input.value))));
}

function changeQuantity(id, delta) {
  const product = products.find(item => item.id === id);
  if (!product || !product.inStock) return;
  cart[id] = Math.max(0, (cart[id] || 0) + delta);
  if (!cart[id]) delete cart[id];
  updateCart();
  renderProducts();
}

function formatWeight(kilograms) {
  if (!kilograms) return "0 كغم";
  return `${Number(kilograms).toLocaleString("ar")} كغم`;
}

function changeWeight(id, delta) {
  const product = products.find(item => item.id === id);
  if (!product || !product.inStock) return;
  const current = cart[id]?.type === "weight" ? cart[id].kilograms : 0;
  const kilograms = Math.max(0, current + delta);
  if (!kilograms) delete cart[id];
  else cart[id] = { type:"weight", kilograms, amount: 0 };
  updateCart();
  renderProducts();
}

function setWeightByAmount(id, amount) {
  const product = products.find(item => item.id === id);
  if (!product || !product.inStock || amount <= 0) return;
  const pricePerKg = Number(product.pricePerKg || product.price);
  const kilograms = amount / pricePerKg;
  cart[id] = { type:"weight", kilograms, amount };
  updateCart();
  renderProducts();
}

function cartItems() {
  return Object.entries(cart).map(([id, value]) => {
    const product = products.find(item => item.id === id);
    if (!product) return null;
    if (value?.type === "weight") {
      const pricePerKg = Number(product.pricePerKg || product.price);
      const kilograms = Number(value.kilograms);
      return {
        product,
        quantity: kilograms,
        quantityLabel: formatWeight(kilograms),
        lineTotal: value.amount ? Number(value.amount) : kilograms * pricePerKg
      };
    }
    return {
      product,
      quantity: value,
      quantityLabel: `${value} قطعة`,
      lineTotal: Number(product.price) * Number(value)
    };
  }).filter(Boolean);
}

function cartTotal() {
  return cartItems().reduce((sum, item) => sum + item.lineTotal, 0);
}

function updateCart() {
  const items = cartItems();
  const count = items.length;
  document.getElementById("headerCartCount").textContent = count;
  document.getElementById("floatingCount").textContent = count;
  document.getElementById("floatingTotal").textContent = `${cartTotal().toLocaleString("ar")} شيكل`;
  document.getElementById("floatingCart").classList.toggle("hidden", count === 0);
}

function trackVisit() {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const stats = JSON.parse(localStorage.getItem(VISITS_KEY) || '{"total":0,"today":0,"day":"","branches":{}}');
    if (stats.day !== today) {
      stats.day = today;
      stats.today = 0;
    }
    if (!sessionStorage.getItem("mahmast_visit_counted")) {
      stats.total = Number(stats.total || 0) + 1;
      stats.today = Number(stats.today || 0) + 1;
      sessionStorage.setItem("mahmast_visit_counted", "1");
    }
    localStorage.setItem(VISITS_KEY, JSON.stringify(stats));
  } catch (_) {}
}

function getAnalytics() {
  let visits = { total:0, today:0, branches:{} };
  let orders = [];
  try { visits = JSON.parse(localStorage.getItem(VISITS_KEY) || JSON.stringify(visits)); } catch (_) {}
  try { orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]"); } catch (_) {}
  if (currentAdmin?.role !== "super" && currentAdmin?.branch) {
    orders = orders.filter(order => order.branch === currentAdmin.branch);
  }
  return {
    visits,
    orders,
    sales: orders.reduce((sum, order) => sum + Number(order.total || 0), 0)
  };
}

function renderDashboardStats() {
  const container = document.getElementById("dashboardStats");
  if (!container) return;
  const analytics = getAnalytics();
  const branchLabel = currentAdmin?.role === "super" ? "جميع الفروع" : (currentAdmin?.branch || "فرعي");
  container.innerHTML = `
    <div class="dashboard-stat"><span>زيارات الموقع</span><strong>${analytics.visits.total.toLocaleString("ar")}</strong></div>
    <div class="dashboard-stat"><span>زيارات اليوم</span><strong>${analytics.visits.today.toLocaleString("ar")}</strong></div>
    <div class="dashboard-stat"><span>الطلبات المؤكدة</span><strong>${analytics.orders.length.toLocaleString("ar")}</strong></div>
    <div class="dashboard-stat"><span>${branchLabel}</span><strong>${analytics.sales.toLocaleString("ar")} شيكل</strong></div>
  `;
}

function openCheckout() {
  const items = cartItems();
  if (!items.length) return;
  document.getElementById("cartReview").innerHTML = `
    ${items.map(item => `
      <div class="cart-review-row">
      <div><strong>${escapeHTML(item.product.name)}</strong><small>${escapeHTML(item.quantityLabel)}</small></div>
      <div class="cart-row-actions"><b>${item.lineTotal.toLocaleString("ar")} شيكل</b><button type="button" data-remove-cart="${escapeHTML(item.product.id)}" aria-label="حذف المنتج">حذف</button></div>
      </div>`).join("")}
    <div class="cart-review-row"><span>الإجمالي</span><strong>${cartTotal().toLocaleString("ar")} شيكل</strong></div>
  `;
  document.querySelectorAll("[data-remove-cart]").forEach(button =>
    button.addEventListener("click", () => {
      delete cart[button.dataset.removeCart];
      updateCart();
      openCheckout();
      if (!cartItems().length) closeModals();
    }));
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
  const branchIndex = Number(data.get("branch"));
  const branches = getBranches();
  const branch = branches[branchIndex];
  if (!branch) {
    alert("اختر الفرع الذي تريد إرسال الطلب إليه");
    return;
  }
  if (!branch.phone) {
    alert("رقم واتساب الفرع غير مضبوط بعد. يمكن لصاحب المحل إدخاله في إعدادات الفروع.");
    return;
  }
  const phone = String(branch.phone).replace(/\D/g, "");
  if (!phone) {
    alert("رقم واتساب الفرع غير صالح");
    return;
  }
  let message = `مرحباً ${settings.storeName} 🍬، أرغب بطلب:\n`;
  message += `- الفرع: ${branch.name}\n`;
  if (branch.address) message += `- عنوان الفرع: ${branch.address}\n`;
  message += `- طريقة الاستلام: ${data.get("deliveryType")}\n`;
  items.forEach(item => {
    message += `- ${item.product.name}: ${item.quantityLabel} — ${item.lineTotal.toLocaleString("ar")} شيكل\n`;
  });
  message += `- الإجمالي: ${cartTotal().toLocaleString("ar")} شيكل\n`;
  message += `- الاسم: ${data.get("name")}\n`;
  message += `- الهاتف: ${data.get("phone")}\n`;
  message += `- العنوان: ${data.get("address")}\n`;
  if (data.get("note")) message += `- ملاحظة: ${data.get("note")}\n`;
  const order = {
    id: `طلب-${Date.now()}`,
    branch: branch.name,
    deliveryType: data.get("deliveryType"),
    customer: data.get("name"),
    phone: data.get("phone"),
    address: data.get("address"),
    note: data.get("note"),
    items: items.map(item => ({
      name: item.product.name,
      quantity: item.quantityLabel,
      price: item.lineTotal
    })),
    total: cartTotal(),
    createdAt: new Date().toISOString()
  };
  try {
    const saved = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
    localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...saved].slice(0, 100)));
  } catch (_) {}
  cart = {};
  updateCart();
  renderProducts();
  closeModals();
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

// Simple beginner-friendly admin
const adminModal = document.getElementById("adminModal");
document.getElementById("adminEntry").addEventListener("click", () => {
  adminModal.classList.add("open");
  document.body.style.overflow = "hidden";
});
document.getElementById("topAdmin").addEventListener("click", () => {
  adminModal.classList.add("open");
  document.body.style.overflow = "hidden";
});
document.getElementById("footerAdmin").addEventListener("click", () => {
  adminModal.classList.add("open");
  document.body.style.overflow = "hidden";
});
document.querySelectorAll("[data-close-admin]").forEach(element =>
  element.addEventListener("click", closeModals));

document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  const username = document.getElementById("adminUsername").value.trim();
  const password = document.getElementById("adminPassword").value;
  const accounts = Array.isArray(settings.accounts) ? settings.accounts : defaultSettings.accounts;
  const account = accounts.find(item => item.username === username && item.password === password);
  if (!account) {
    alert("اسم المستخدم أو كلمة المرور غير صحيحة");
    return;
  }
  currentAdmin = account;
  document.getElementById("adminLogin").classList.add("hidden");
  document.getElementById("adminDashboard").classList.remove("hidden");
  fillSettingsForm();
  renderAdminProducts();
  renderBranchesEditor();
  renderAccountsEditor();
  applyPermissionVisibility();
  renderDashboardStats();
});

document.querySelectorAll("[data-admin-tab]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-admin-tab]").forEach(tab => tab.classList.remove("active"));
    button.classList.add("active");
    document.getElementById("productsAdmin").classList.toggle("hidden", button.dataset.adminTab !== "products");
    document.getElementById("ordersAdmin").classList.toggle("hidden", button.dataset.adminTab !== "orders");
    document.getElementById("settingsAdmin").classList.toggle("hidden", button.dataset.adminTab !== "settings");
    if (button.dataset.adminTab === "orders") {
      renderOrders();
      renderDashboardStats();
    }
  });
});

function renderAdminProducts() {
  const container = document.getElementById("adminProducts");
  const canEditProducts = hasPermission("products");
  container.innerHTML = products.map(product => `
    <article class="admin-row">
      <img src="${escapeHTML(product.image)}" alt="">
      <div><strong>${escapeHTML(product.name)}</strong><span>${Number(product.price).toLocaleString("ar")} شيكل • ${escapeHTML(product.category)}</span></div>
      ${canEditProducts ? `<div class="admin-actions">
        <button type="button" class="stock-toggle ${product.inStock ? "on" : ""}" data-stock="${escapeHTML(product.id)}" title="${product.inStock ? "متوفر" : "نفذت الكمية"}">${product.inStock ? "متوفر" : "نفذ"}</button>
        <button type="button" data-edit="${escapeHTML(product.id)}" title="تعديل">✎</button>
        <button type="button" data-delete="${escapeHTML(product.id)}" title="حذف">×</button>
      </div>` : ""}
    </article>
  `).join("");
  container.querySelectorAll("[data-edit]").forEach(button =>
    button.addEventListener("click", () => editProduct(button.dataset.edit)));
  container.querySelectorAll("[data-stock]").forEach(button =>
    button.addEventListener("click", () => {
      const product = products.find(item => item.id === button.dataset.stock);
      if (!product) return;
      product.inStock = !product.inStock;
      saveProducts();
    }));
  container.querySelectorAll("[data-delete]").forEach(button =>
    button.addEventListener("click", () => {
      if (!confirm("حذف هذا المنتج؟")) return;
      products = products.filter(product => product.id !== button.dataset.delete);
      saveProducts();
    }));
}

function renderOrders() {
  const container = document.getElementById("ordersList");
  let orders = [];
  try { orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]"); } catch (_) {}
  if (currentAdmin?.role !== "super" && currentAdmin?.branch) {
    orders = orders.filter(order => order.branch === currentAdmin.branch);
  }
  if (!orders.length) {
    container.innerHTML = '<div class="empty-state">لا توجد طلبات مسجلة بعد</div>';
    return;
  }
  container.innerHTML = orders.map(order => `
    <article class="order-row">
      <div class="order-head"><strong>${escapeHTML(order.id)}</strong><span>${escapeHTML(order.branch)} • ${escapeHTML(order.deliveryType)}</span></div>
      <p><b>العميل:</b> ${escapeHTML(order.customer)} — ${escapeHTML(order.phone)}</p>
      <p><b>العنوان:</b> ${escapeHTML(order.address)}</p>
      ${order.note ? `<p><b>ملاحظة:</b> ${escapeHTML(order.note)}</p>` : ""}
      <p>${order.items.map(item => `${escapeHTML(item.name)} × ${item.quantity}`).join(" • ")}</p>
      <strong class="order-total">${Number(order.total).toLocaleString("ar")} شيكل</strong>
    </article>
  `).join("");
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
  if (form.elements.pricePerKg) form.elements.pricePerKg.value = product.pricePerKg || "";
  if (form.elements.weightEnabled) form.elements.weightEnabled.checked = Boolean(product.weightEnabled);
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
    pricePerKg: data.get("pricePerKg") ? Number(data.get("pricePerKg")) : undefined,
    weightEnabled: data.get("weightEnabled") === "on",
    category: data.get("category"),
    description: data.get("description").trim(),
    image,
    badge: data.get("badge").trim(),
    inStock: id ? products.find(item => item.id === id)?.inStock ?? true : true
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
  form.querySelectorAll('input[type="file"]').forEach(input => {
    input.addEventListener("change", () => {
      const file = input.files?.[0];
      if (!file) return;
      let preview = input.closest("label").querySelector(".upload-preview");
      if (!preview) {
        preview = document.createElement("img");
        preview.className = "upload-preview";
        preview.alt = "";
        input.closest("label").appendChild(preview);
      }
      preview.src = URL.createObjectURL(file);
    });
  });
  renderBranchesEditor();
  renderAccountsEditor();
}

function hasPermission(permission) {
  return currentAdmin?.role === "super" ||
    currentAdmin?.permissions?.includes("all") ||
    currentAdmin?.permissions?.includes(permission);
}

function applyPermissionVisibility() {
  if (!currentAdmin) return;
  document.getElementById("addProduct").style.display = hasPermission("products") ? "" : "none";
  document.querySelector(".product-editor").style.display = hasPermission("products") ? "" : "none";
  document.querySelector('[data-admin-tab="settings"]').style.display = hasPermission("site") ? "" : "none";
  document.querySelector('[data-admin-tab="orders"]').style.display = hasPermission("orders") ? "" : "none";
  document.querySelector(".admin-head-actions").style.display = hasPermission("site") ? "flex" : "flex";
}

function renderBranchesEditor() {
  const container = document.getElementById("branchesEditor");
  if (!container) return;
  const branches = getBranches();
  container.innerHTML = branches.map((branch, index) => `
    <div class="branch-row" data-branch-row="${escapeHTML(branch.id || `branch-${index}`)}">
      <input name="branchName" value="${escapeHTML(branch.name || "")}" placeholder="اسم الفرع">
      <input name="branchAddress" value="${escapeHTML(branch.address || "")}" placeholder="عنوان الفرع">
      <input name="branchPhone" value="${escapeHTML(branch.phone || "")}" placeholder="رقم واتساب الدولي">
      <button type="button" data-delete-branch="${escapeHTML(branch.id || `branch-${index}`)}" aria-label="حذف الفرع">×</button>
    </div>
  `).join("");
  container.querySelectorAll("[data-delete-branch]").forEach(button => {
    button.addEventListener("click", () => {
      if (!confirm("حذف هذا الفرع؟")) return;
      button.closest(".branch-row")?.remove();
      settings.branches = collectBranches();
      renderBranchesEditor();
      renderBranchOptions();
    });
  });
}

function collectBranches() {
  return [...document.querySelectorAll(".branch-row")].map(row => ({
    id: row.dataset.branchRow,
    name: row.querySelector('[name="branchName"]').value.trim(),
    address: row.querySelector('[name="branchAddress"]').value.trim(),
    phone: row.querySelector('[name="branchPhone"]').value.trim()
  })).filter(branch => branch.name);
}

document.getElementById("addBranch")?.addEventListener("click", () => {
  const branches = collectBranches();
  branches.push({ id:`branch-${Date.now()}`, name:"فرع جديد", address:"", phone:"" });
  settings.branches = branches;
  renderBranchesEditor();
});

function renderAccountsEditor() {
  const container = document.getElementById("accountsEditor");
  if (!container || currentAdmin?.role !== "super") {
    if (container) container.innerHTML = '<p class="empty-state">إدارة المستخدمين متاحة للمدير العام فقط</p>';
    return;
  }
  const accounts = Array.isArray(settings.accounts) ? settings.accounts : defaultSettings.accounts;
  container.innerHTML = accounts.map(account => `
    <div class="account-row" data-account-row="${escapeHTML(account.id)}">
      <input name="accountUsername" value="${escapeHTML(account.username)}" placeholder="اسم المستخدم">
      <input name="accountPassword" value="${escapeHTML(account.password)}" placeholder="كلمة المرور">
      <select name="accountRole">
        <option value="super" ${account.role === "super" ? "selected" : ""}>مدير عام</option>
        <option value="sub" ${account.role !== "super" ? "selected" : ""}>مدير فرعي</option>
      </select>
      <select name="accountBranch">
        <option value="all" ${account.branch === "all" ? "selected" : ""}>جميع الفروع</option>
        ${getBranches().map(branch => `<option value="${escapeHTML(branch.name)}" ${account.branch === branch.name ? "selected" : ""}>${escapeHTML(branch.name)}</option>`).join("")}
      </select>
      <div class="permission-checks">
        ${["products","orders","site"].map(permission => `
          <label><input type="checkbox" name="permission-${permission}" ${account.permissions?.includes("all") || account.permissions?.includes(permission) ? "checked" : ""}> ${permission === "products" ? "المنتجات" : permission === "orders" ? "الطلبات" : "تعديل الموقع"}</label>
        `).join("")}
      </div>
      ${account.role === "super" ? "" : '<button type="button" data-delete-account="' + escapeHTML(account.id) + '">×</button>'}
    </div>
  `).join("");
  container.querySelectorAll("[data-delete-account]").forEach(button =>
    button.addEventListener("click", () => {
      if (!confirm("حذف هذا المستخدم؟")) return;
      settings.accounts = collectAccounts().filter(account => account.id !== button.dataset.deleteAccount);
      renderAccountsEditor();
    }));
}

function collectAccounts() {
  return [...document.querySelectorAll(".account-row")].map(row => {
    const role = row.querySelector('[name="accountRole"]').value;
    const permissions = role === "super" ? ["all"] : ["products","orders","site"].filter(permission =>
      row.querySelector(`[name="permission-${permission}"]`)?.checked);
    return {
      id: row.dataset.accountRow,
      username: row.querySelector('[name="accountUsername"]').value.trim(),
      password: row.querySelector('[name="accountPassword"]').value,
      role,
      branch: row.querySelector('[name="accountBranch"]')?.value || "all",
      permissions
    };
  }).filter(account => account.username && account.password);
}

document.getElementById("addAccount")?.addEventListener("click", () => {
  const accounts = collectAccounts();
  accounts.push({
    id: `admin-${Date.now()}`,
    username: "مدير جديد",
    password: "1234",
    role: "sub",
    branch: "all",
    permissions: ["products"]
  });
  settings.accounts = accounts;
  renderAccountsEditor();
});

let editMode = false;

function openInlineEditor(key) {
  const element = document.querySelector(`[data-direct-edit="${key}"]`);
  if (!element) return;
  const editor = document.getElementById("inlineEditor");
  const title = document.getElementById("inlineEditorTitle");
  const body = document.getElementById("inlineEditorBody");
  const labels = {
    storeName:"اسم المتجر",
    storeSubtitle:"النص تحت اسم المتجر",
    heroKicker:"عبارة فوق عنوان الرئيسية",
    heroTitle:"عنوان الصفحة الرئيسية",
    heroText:"وصف الصفحة الرئيسية",
    heroImage:"صورة الصفحة الرئيسية",
    aboutTitle:"عنوان قسم عن المحل",
    aboutText:"نص قسم عن المحل",
    aboutImage:"صورة قسم عن المحل",
    logo:"شعار المتجر"
  };
  title.textContent = `تعديل ${labels[key] || "العنصر"}`;
  const isImage = ["heroImage","logo","aboutImage"].includes(key);
  const currentValue = isImage ? element.querySelector("img")?.src || element.src || "" : element.textContent.trim();
  body.innerHTML = isImage ? `
    <label>رابط الصورة
      <input id="inlineValue" type="url" value="${escapeHTML(currentValue)}">
    </label>
    <label>أو رفع صورة من الجهاز
      <input id="inlineFile" type="file" accept="image/*">
    </label>
    <button type="button" id="saveInlineElement">حفظ الصورة</button>
  ` : `
    <label>النص الجديد
      ${key.includes("Title") ? `<textarea id="inlineValue" rows="3">${escapeHTML(currentValue)}</textarea>` : `<input id="inlineValue" value="${escapeHTML(currentValue)}">`}
    </label>
    <button type="button" id="saveInlineElement">حفظ التعديل</button>
  `;
  editor.classList.add("open");
  editor.setAttribute("aria-hidden","false");
  document.getElementById("saveInlineElement").addEventListener("click", async () => {
    let value = document.getElementById("inlineValue").value.trim();
    const file = document.getElementById("inlineFile");
    if (isImage && file?.files[0]) value = await readFile(file.files[0]);
    if (!value) return;
    if (key === "heroImage") {
      settings.heroImage = value;
      document.getElementById("heroImage").src = value;
    } else if (key === "logo") {
      const img = element.querySelector("img");
      if (img) img.src = value;
      settings.logo = value;
    } else if (key === "storeName") {
      settings.storeName = value;
      applySettings();
    } else if (key === "storeSubtitle") {
      settings.storeSubtitle = value;
      applySettings();
    } else if (key === "heroKicker") {
      settings.heroKicker = value;
      applySettings();
    } else if (key === "heroTitle") {
      settings.heroTitle = value;
      applySettings();
    } else if (key === "heroText") {
      settings.heroText = value;
      applySettings();
    } else if (key === "aboutTitle") {
      settings.aboutTitle = value;
      applySettings();
    } else if (key === "aboutText") {
      settings.aboutText = value;
      applySettings();
    } else if (key === "aboutImage") {
      settings.aboutImage = value;
      document.getElementById("aboutImage").src = value;
    }
    localStorage.setItem(STORE_KEY, JSON.stringify(settings));
    editor.classList.remove("open");
  });
}

document.getElementById("editPageMode")?.addEventListener("click", () => {
  editMode = !editMode;
  document.body.classList.toggle("edit-mode", editMode);
  document.getElementById("editPageMode").textContent = editMode ? "إنهاء التعديل" : "تعديل الصفحة مباشرة";
});

document.querySelectorAll("[data-direct-edit]").forEach(element => {
  element.addEventListener("click", event => {
    if (!editMode) return;
    event.preventDefault();
    event.stopPropagation();
    openInlineEditor(element.dataset.directEdit);
  });
});

document.getElementById("closeInlineEditor")?.addEventListener("click", () =>
  document.getElementById("inlineEditor").classList.remove("open"));

document.getElementById("settingsForm").addEventListener("submit", async event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  Object.keys(defaultSettings).forEach(key => {
    if (data.get(key)) settings[key] = data.get(key).trim();
  });
  const fileTargets = [
    ["heroFile","heroImage"],
    ["aboutFile","aboutImage"],
    ["logoFile","logoImage"],
    ["categoryNutsFile","categoryNutsImage"],
    ["categoryCandyFile","categoryCandyImage"],
    ["categoryDrinksFile","categoryDrinksImage"],
    ["categoryChipsFile","categoryChipsImage"]
  ];
  for (const [fileName, settingName] of fileTargets) {
    const file = data.get(fileName);
    if (file && file.size) settings[settingName] = await readFile(file);
  }
  settings.branches = collectBranches();
  settings.accounts = collectAccounts();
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
renderTicker();
updateCart();
trackVisit();
