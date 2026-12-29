const WHATSAPP_NUMBER = "97059XXXXXXX";
const STORE_NAME = "محمص جوز ولوز";
const PRODUCTS_KEY = "nuts_sweets_products";

const seedProducts = [
  {
    id: "nuts-1",
    name: "خلطة مكسرات ملكية",
    price: 30,
    category: "مكسرات",
    description: "جوز ولوز وفستق وخلطة محمصة طازجة",
    image: "assets/nuts-hero.jpg",
    badge: "الأكثر طلباً",
    inStock: true
  },
  {
    id: "nuts-2",
    name: "سكر فضي",
    price: 2,
    category: "كاندي وحلويات",
    description: "باكيت سكر فاضي، عرض خاص",
    image: "assets/candy.jpg",
    badge: "عرض 2 شيكل",
    inStock: true
  },
  {
    id: "nuts-3",
    name: "شوكلاتة مختارة",
    price: 25,
    category: "كاندي وحلويات",
    description: "تشكيلة شوكولاتة بطعم غني ونكهة فاخرة",
    image: "assets/chocolate.jpg",
    badge: "",
    inStock: true
  },
  {
    id: "nuts-4",
    name: "مشروبات باردة",
    price: 8,
    category: "مشروبات",
    description: "مشروبات منعشة جاهزة للشرب",
    image: "assets/candy.jpg",
    badge: "عند الطلب",
    inStock: true
  },
  {
    id: "nuts-5",
    name: "شيبس بنكهات",
    price: 6,
    category: "شيبس",
    description: "نكهات محبوبة ومقرمشة لكل الأوقات",
    image: "assets/candy.jpg",
    badge: "سعر الباكيت 2 شيكل",
    inStock: true
  },
  {
    id: "nuts-6",
    name: "طرد سناكات متكامل",
    price: 45,
    category: "عروض وطرود",
    description: "مكسرات وحلويات ومشروبات في عرض واحد",
    image: "assets/nuts-hero.jpg",
    badge: "عرض خاص",
    inStock: true
  }
];

let products = loadProducts();
let activeProduct = null;
let activeFilter = "الكل";
let cart = {};

function loadProducts() {
  try {
    const saved = localStorage.getItem(PRODUCTS_KEY);
    if (saved) {
      const stored = JSON.parse(saved);
      if (stored.length && stored[0]?.name === "خلطة مكسرات ملكية") return stored;
    }
  } catch (error) {
    console.warn("تعذر قراءة بيانات المتجر", error);
  }
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(seedProducts));
  return seedProducts;
}

function saveProducts() {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  renderProducts();
  renderAdminProducts();
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const visible = products.filter(product =>
    activeFilter === "الكل" || product.category === activeFilter
  );

  if (!visible.length) {
    grid.innerHTML = '<div class="empty-state">لا توجد باقات في هذا التصنيف حالياً</div>';
    return;
  }

  grid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${escapeAttr(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">
        ${product.badge && product.inStock ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
        ${!product.inStock ? '<span class="product-badge sold">نفذت الكمية</span>' : ""}
      </div>
      <div class="product-info">
        <h3>${escapeHtml(product.name)}</h3>
        <p>${escapeHtml(product.description)}</p>
        <div class="product-bottom">
          <div class="price">${Number(product.price).toLocaleString("ar")} <small>شيكل</small></div>
          <div class="qty-control" data-qty="${escapeAttr(product.id)}">
            <button type="button" data-minus="${escapeAttr(product.id)}" aria-label="إنقاص الكمية">−</button>
            <span>${cart[product.id] || 0}</span>
            <button type="button" data-plus="${escapeAttr(product.id)}" aria-label="زيادة الكمية">+</button>
          </div>
        </div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-plus]").forEach(button => {
    button.addEventListener("click", () => changeCartQuantity(button.dataset.plus, 1));
  });
  grid.querySelectorAll("[data-minus]").forEach(button => {
    button.addEventListener("click", () => changeCartQuantity(button.dataset.minus, -1));
  });

  grid.querySelectorAll(".product-card").forEach((card, index) => {
    card.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
    cardObserver.observe(card);
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function changeCartQuantity(id, delta) {
  const product = products.find(item => item.id === id);
  if (!product || !product.inStock) return;
  cart[id] = Math.max(0, (cart[id] || 0) + delta);
  if (cart[id] === 0) delete cart[id];
  updateCart();
  renderProducts();
}

function getCartItems() {
  return Object.entries(cart).map(([id, quantity]) => ({
    product: products.find(item => item.id === id),
    quantity
  })).filter(item => item.product);
}

function getCartTotal() {
  return getCartItems().reduce((total, item) =>
    total + Number(item.product.price) * item.quantity, 0);
}

function updateCart() {
  const items = getCartItems();
  const count = items.reduce((total, item) => total + item.quantity, 0);
  const bar = document.getElementById("cartBar");
  document.getElementById("cartCount").textContent = String(count);
  document.getElementById("cartBarCount").textContent = String(count);
  document.getElementById("cartBarTotal").textContent = `${getCartTotal().toLocaleString("ar")} شيكل`;
  bar.classList.toggle("hidden", count === 0);
}

document.getElementById("cartBar").addEventListener("click", () => {
  const items = getCartItems();
  if (!items.length) return;
  const total = getCartTotal();
  const cartProduct = {
    id: "cart",
    name: `سلة السناكات (${items.length} أصناف)`,
    price: total,
    image: "assets/nuts-close.jpg"
  };
  openCheckout(cartProduct);
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const cardObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("card-visible");
    cardObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });

window.addEventListener("scroll", () => {
  document.querySelector(".navbar").classList.toggle("scrolled", window.scrollY > 24);
}, { passive: true });

document.getElementById("filterTabs").addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll("#filterTabs button").forEach(tab => tab.classList.remove("active"));
  button.classList.add("active");
  renderProducts();
});

document.getElementById("customOrder").addEventListener("click", () => {
  const custom = {
    id: "custom",
    name: "طلب سناكات مخصص",
    price: "السعر حسب الاختيار",
    image: "assets/nuts-hero.jpg",
    inStock: true
  };
  openCheckout(custom);
});

function openCheckout(productOrId) {
  const product = typeof productOrId === "string"
    ? products.find(item => item.id === productOrId)
    : productOrId;
  if (!product) return;
  activeProduct = product;
  document.getElementById("checkoutSummary").innerHTML = `
    <img src="${escapeAttr(product.image)}" alt="${escapeHtml(product.name)}">
    <div><strong>${escapeHtml(product.name)}</strong><span>${typeof product.price === "number" ? `${product.price.toLocaleString("ar")} شيكل` : escapeHtml(product.price)}</span></div>
  `;
  document.getElementById("checkoutModal").classList.add("open");
  document.getElementById("checkoutModal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCheckout() {
  document.getElementById("checkoutModal").classList.remove("open");
  document.getElementById("checkoutModal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-close-modal]").forEach(element => element.addEventListener("click", closeCheckout));

document.getElementById("deliveryTime").addEventListener("change", event => {
  const dateField = document.getElementById("dateField");
  const dateInput = dateField.querySelector("input");
  const isSpecific = event.target.value === "تاريخ محدد";
  dateField.classList.toggle("hidden", !isSpecific);
  dateInput.required = isSpecific;
  if (isSpecific) dateInput.min = new Date().toISOString().split("T")[0];
});

document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!activeProduct) return;
  const data = new FormData(event.currentTarget);
  const sender = data.get("sender")?.trim();
  const recipient = data.get("recipient").trim();
  const recipientPhone = data.get("recipientPhone").trim();
  const city = data.get("city").trim();
  const address = data.get("address").trim();
  let delivery = data.get("deliveryTime");
  if (delivery === "تاريخ محدد") delivery = data.get("specificDate");
  const giftMessage = data.get("giftMessage").trim();
  const price = typeof activeProduct.price === "number"
    ? `${activeProduct.price.toLocaleString("ar")} شيكل`
    : activeProduct.price;

  let message = `مرحباً ${STORE_NAME} 🍬، أرغب بطلب:\n`;
  if (activeProduct.id === "cart") {
    const items = getCartItems();
    items.forEach(item => {
      message += `- ${item.product.name}: ${item.quantity} × ${Number(item.product.price).toLocaleString("ar")} شيكل\n`;
    });
    message += `- الإجمالي: ${getCartTotal().toLocaleString("ar")} شيكل\n`;
  } else {
    message += `- الصنف: ${activeProduct.name}\n`;
    message += `- السعر: ${price}\n`;
  }
  if (sender) message += `- المرسل: ${sender}\n`;
  message += `- المستلم: ${recipient} - ${recipientPhone}\n`;
  message += `- عنوان التوصيل: ${address}، ${city}\n`;
  message += `- الموعد: ${delivery}\n`;
  message += `- رسالة الكرت: ${giftMessage || "بدون رسالة"}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

const adminModal = document.getElementById("adminModal");
document.getElementById("adminLink").addEventListener("click", () => {
  adminModal.classList.add("open");
  adminModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
});
document.querySelectorAll("[data-close-admin]").forEach(element => element.addEventListener("click", closeAdmin));
function closeAdmin() {
  adminModal.classList.remove("open");
  adminModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  const password = document.getElementById("passwordInput").value;
  if (password === "1234") {
    document.getElementById("loginView").classList.add("hidden");
    document.getElementById("dashboardView").classList.remove("hidden");
    document.getElementById("passwordInput").value = "";
    document.getElementById("loginError").textContent = "";
    renderAdminProducts();
  } else {
    document.getElementById("loginError").textContent = "كلمة المرور غير صحيحة";
  }
});

function renderAdminProducts() {
  const container = document.getElementById("adminProducts");
  container.innerHTML = products.map(product => `
    <article class="admin-product">
      <img src="${escapeAttr(product.image)}" alt="">
      <div><strong>${escapeHtml(product.name)}</strong><span>${Number(product.price).toLocaleString("ar")} شيكل • ${escapeHtml(product.category)}</span></div>
      <div class="admin-actions">
        <button class="toggle ${product.inStock ? "on" : ""}" type="button" data-toggle="${escapeAttr(product.id)}" title="${product.inStock ? "متوفر" : "نفذت الكمية"}" aria-label="تبديل التوفر"></button>
        <button type="button" data-edit="${escapeAttr(product.id)}" title="تعديل">✎</button>
        <button type="button" data-delete="${escapeAttr(product.id)}" title="حذف">⌫</button>
      </div>
    </article>
  `).join("");

  container.querySelectorAll("[data-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      const product = products.find(item => item.id === button.dataset.toggle);
      product.inStock = !product.inStock;
      saveProducts();
    });
  });
  container.querySelectorAll("[data-edit]").forEach(button => {
    button.addEventListener("click", () => editProduct(button.dataset.edit));
  });
  container.querySelectorAll("[data-delete]").forEach(button => {
    button.addEventListener("click", () => {
      if (!confirm("هل تريد حذف هذا الصنف؟")) return;
      products = products.filter(item => item.id !== button.dataset.delete);
      saveProducts();
    });
  });
}

document.getElementById("showAddForm").addEventListener("click", resetProductForm);
document.getElementById("cancelEdit").addEventListener("click", resetProductForm);

function resetProductForm() {
  const form = document.getElementById("productForm");
  form.reset();
  form.elements.id.value = "";
  document.getElementById("productFormTitle").textContent = "إضافة صنف جديد";
  document.getElementById("cancelEdit").classList.add("hidden");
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
  document.getElementById("productFormTitle").textContent = "تعديل الصنف";
  document.getElementById("cancelEdit").classList.remove("hidden");
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.getElementById("productForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  let image = data.get("image").trim();
  const file = data.get("imageFile");

  if (file && file.size) {
    image = await readFileAsDataUrl(file);
  }

  const id = data.get("id");
  const productData = {
    id: id || `product-${Date.now()}`,
    name: data.get("name").trim(),
    price: Number(data.get("price")),
    category: data.get("category"),
    description: data.get("description").trim(),
    image,
    badge: data.get("badge").trim(),
    inStock: id ? products.find(item => item.id === id)?.inStock ?? true : true
  };

  if (id) {
    products = products.map(item => item.id === id ? productData : item);
  } else {
    products.unshift(productData);
  }
  saveProducts();
  resetProductForm();
});

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("تعذر قراءة الصورة"));
    reader.readAsDataURL(file);
  });
}

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  closeCheckout();
  closeAdmin();
});

renderProducts();
