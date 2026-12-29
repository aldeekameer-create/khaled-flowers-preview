const WHATSAPP_NUMBER = "970599207455";
const STORE_NAME = "أزهار خالد";
const PRODUCTS_KEY = "wird_wazine_products";

const seedProducts = [
  {
    id: "rose-1",
    name: "عناق الورد",
    price: 180,
    category: "باقات حب",
    description: "ورد وردي ناعم مع تغليف أبيض فاخر",
    image: "assets/romantic-bouquet.jpg",
    badge: "الأكثر طلباً",
    inStock: true
  },
  {
    id: "rose-2",
    name: "لحظات زهرية",
    price: 220,
    category: "أعياد ميلاد",
    description: "توليب وردي وأبيض بتنسيق أنيق",
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=85",
    badge: "توصيل اليوم",
    inStock: true
  },
  {
    id: "rose-3",
    name: "نجمة التخرج",
    price: 195,
    category: "تخرج ومناسبات",
    description: "ورد أبيض وذهبي لتخرج مميز",
    image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=85",
    badge: "",
    inStock: true
  },
  {
    id: "rose-4",
    name: "هدية الفجر",
    price: 240,
    category: "تنسيقات فازات",
    description: "تنسيق موسمي فاخر بإناء سيراميك",
    image: "https://images.unsplash.com/photo-1508610040650-5d9cd2c6d12d?auto=format&fit=crop&w=900&q=85",
    badge: "جديد",
    inStock: true
  },
  {
    id: "rose-5",
    name: "سعادة شوكولاتة",
    price: 165,
    category: "هدايا وشوكولاتة",
    description: "ورد مع علبة شوكولاتة مختارة بعناية",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=85",
    badge: "هدية مثالية",
    inStock: true
  },
  {
    id: "rose-6",
    name: "موسم الحب",
    price: 210,
    category: "باقات حب",
    description: "باقة حمراء متكاملة بتغليف أنيق",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=85",
    badge: "",
    inStock: true
  }
];

let products = loadProducts();
let activeProduct = null;
let activeFilter = "الكل";

function loadProducts() {
  try {
    const saved = localStorage.getItem(PRODUCTS_KEY);
    if (saved) {
      const stored = JSON.parse(saved);
      return stored.map(product => ({
        ...product,
        image: product.image === "assets/khaled-showcase.jpg"
          ? "assets/romantic-bouquet.jpg"
          : product.image
      }));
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
          <button class="whatsapp-card-button" type="button" data-order="${escapeAttr(product.id)}" ${product.inStock ? "" : "disabled"}>
            اطلب الآن عبر واتساب
          </button>
        </div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-order]").forEach(button => {
    button.addEventListener("click", () => openCheckout(button.dataset.order));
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
    name: "باقة مخصصة",
    price: "السعر حسب الاختيار",
    image: "assets/hero-bouquet.jpg",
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

  let message = `مرحباً ${STORE_NAME} 🌷، أرغب بطلب:\n`;
  message += `- الباقة: ${activeProduct.name}\n`;
  message += `- السعر: ${price}\n`;
  if (sender) message += `- المرسل: ${sender}\n`;
  message += `- المستلم: ${recipient} - ${recipientPhone}\n`;
  message += `- عنوان التوصيل: ${address}، ${city}\n`;
  message += `- الموعد: ${delivery}\n`;
  message += `- رسالة الكرت: ${giftMessage || "بدون رسالة"}`;

  document.getElementById("cartCount").textContent =
    String(Number(document.getElementById("cartCount").textContent) + 1);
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
      if (!confirm("هل تريد حذف هذه الباقة؟")) return;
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
  document.getElementById("productFormTitle").textContent = "إضافة باقة جديدة";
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
  document.getElementById("productFormTitle").textContent = "تعديل الباقة";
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
