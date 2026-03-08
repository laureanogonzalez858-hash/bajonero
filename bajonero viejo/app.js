/* ============================================
   BAJONERO VIEJO — App Logic (Real images, no emojis)
   ============================================ */

const MENU = [
  {
    id: 1, name: "Bajonera",
    desc: "Pan de papa, medallon 120gr, cheddar, bacon, huevo frito, lechuga, tomate. Porcion de papas.",
    price: 15000, img: "img/bajonera.jpg", category: "Hamburguesas", tag: "Favorita"
  },
  {
    id: 2, name: "American Burger",
    desc: "Pan de papa, medallon 120gr, cheddar, rucula, tomate. Porcion de papas.",
    price: 10000, img: "img/american.jpg", category: "Hamburguesas", tag: null
  },
  {
    id: 3, name: "Cheese Bacon",
    desc: "Pan de papa, medallon 120gr, cheddar, bacon (panceta), lechuga, tomate. Porcion de papas.",
    price: 12000, img: "img/cheese-bacon.jpg", category: "Hamburguesas", tag: null
  },
  {
    id: 4, name: "Doble Cheese Bacon",
    desc: "Pan de papa, doble medallon de 120gr, cheddar, bacon (panceta), lechuga, tomate. Porcion de papas.",
    price: 15000, img: "img/doble-cheese-bacon.jpg", category: "Hamburguesas", tag: "Mas vendida"
  },
  {
    id: 5, name: "Doble Caramelizada",
    desc: "Pan de papa, doble medallon 120gr, cheddar, cebolla caramelizada. Porcion de papas.",
    price: 16500, img: "img/caramelizada.jpg", category: "Hamburguesas", tag: null
  },
  {
    id: 6, name: "Sanguche de Vacio",
    desc: "Pan ciabatta braseado de 180gr, vacio, rucula, tomate, queso. Porcion de papas.",
    price: 14000, img: "img/sanguche-vacio.jpg", category: "Sanguches", tag: null
  },
  {
    id: 7, name: "Promo 2 Sanguches de Vacio",
    desc: "2 sanguches de vacio en pan ciabatta braseado de 180gr, rucula, tomate, queso. Porcion de papas.",
    price: 28000, img: "img/promo-sanguches.jpg", category: "Promos", tag: "Promo"
  },
  {
    id: 8, name: "Combo Bajonera + Papas + Bebida",
    desc: "Hamburguesa Bajonera completa con porcion de papas y bebida a eleccion.",
    price: 18000, img: "img/bajonera.jpg", category: "Combos", tag: "Combo"
  },
  {
    id: 9, name: "Combo Cheese Bacon + Papas + Bebida",
    desc: "Hamburguesa Cheese Bacon completa con porcion de papas y bebida a eleccion.",
    price: 15000, img: "img/cheese-bacon.jpg", category: "Combos", tag: "Combo"
  },
  {
    id: 10, name: "Papas Fritas",
    desc: "Porcion de papas fritas crocantes.",
    price: 4000, img: "img/papas.jpg", category: "Papas", tag: null
  },
  {
    id: 11, name: "Papas con Cheddar",
    desc: "Porcion de papas fritas con cheddar fundido.",
    price: 5500, img: "img/papas.jpg", category: "Papas", tag: null
  },
  {
    id: 12, name: "Gaseosa",
    desc: "Gaseosa linea Coca-Cola.",
    price: 2500, img: "img/gaseosa.jpg", category: "Bebidas", tag: null
  },
  {
    id: 13, name: "Agua",
    desc: "Agua mineral.",
    price: 1500, img: "img/agua.jpg", category: "Bebidas", tag: null
  }
];

const CATEGORIES = ["Todas", "Hamburguesas", "Sanguches", "Promos", "Combos", "Papas", "Bebidas"];
let activeCategory = "Todas";
let orderItems = [];
let deliveryMode = "pickup"; // "pickup" or "delivery"
let scheduleMode = "asap";   // "asap" or "scheduled"
const DELIVERY_FEE = 3500;
const WHATSAPP_NUMBER = "542804967021";

function formatPrice(n) {
  return "$" + n.toLocaleString("es-AR");
}

// ============================================
// LOGO SPLASH
// ============================================
function runGraffitiSplash() {
  // La animación CSS del logo dura ~2s, esperamos un poco más y ocultamos
  setTimeout(() => {
    document.getElementById("splash").classList.add("hidden");
    document.querySelector(".navbar").classList.add("visible");
  }, 3200);
}

// ============================================
// CATEGORIES
// ============================================
function renderCategoryTabs() {
  const container = document.getElementById("category-tabs");
  container.innerHTML = CATEGORIES.map(cat =>
    `<button class="category-tab ${cat === activeCategory ? 'active' : ''}" data-category="${cat}">${cat}</button>`
  ).join("");
  container.addEventListener("click", (e) => {
    const tab = e.target.closest(".category-tab");
    if (!tab) return;
    activeCategory = tab.dataset.category;
    container.querySelectorAll(".category-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    renderMenu();
    initMenuCardReveal();
  });
}

// ============================================
// SCROLL REVEAL
// ============================================
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("revealed"); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right, .reveal-scale").forEach(el => observer.observe(el));
}

function initMenuCardReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card = entry.target;
        setTimeout(() => card.classList.add("revealed"), parseInt(card.dataset.index || 0) * 100);
        observer.unobserve(card);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".menu-card").forEach(card => observer.observe(card));
}

// ============================================
// COUNTERS
// ============================================
function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { animateCounter(entry.target); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll(".stat-number").forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1500; const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor((1 - Math.pow(1-progress,3)) * target);
    if (progress < 1) requestAnimationFrame(tick); else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

// ============================================
// RENDER MENU
// ============================================
function renderMenu() {
  const grid = document.getElementById("menu-grid");
  const filtered = activeCategory === "Todas" ? MENU : MENU.filter(item => item.category === activeCategory);
  grid.innerHTML = filtered.map((item, i) => `
    <div class="menu-card" data-id="${item.id}" data-index="${i}" onclick="openCustomize(${item.id})">
      ${item.tag ? `<span class="menu-card-tag">${item.tag}</span>` : ""}
      <div class="menu-card-img">
        ${item.img
          ? `<img src="${item.img}" alt="${item.name}" loading="lazy">`
          : `<div class="img-placeholder">${item.name.charAt(0)}</div>`
        }
      </div>
      <div class="menu-card-body">
        <h3 class="menu-card-name">${item.name}</h3>
        <p class="menu-card-desc">${item.desc}</p>
        <div class="menu-card-footer">
          <span class="menu-card-price">${formatPrice(item.price)}</span>
          <button class="menu-card-btn" aria-label="Personalizar">+</button>
        </div>
      </div>
    </div>
  `).join("");
}

// ============================================
// MODAL
// ============================================
let currentBurger = null;

function openCustomize(id) {
  currentBurger = MENU.find(b => b.id === id);
  if (!currentBurger) return;

  const iconEl = document.getElementById("modal-burger-icon");
  if (currentBurger.img) {
    iconEl.innerHTML = `<img src="${currentBurger.img}" alt="${currentBurger.name}">`;
  } else {
    iconEl.innerHTML = `<div style="width:100%;height:100%;background:#222;display:flex;align-items:center;justify-content:center;font-family:'Permanent Marker';color:rgba(255,255,255,0.15);font-size:1.5rem">${currentBurger.name.charAt(0)}</div>`;
  }
  document.getElementById("modal-title").textContent = currentBurger.name;
  document.getElementById("modal-desc").textContent = currentBurger.desc;
  document.getElementById("modal-price").textContent = formatPrice(currentBurger.price);

  const modal = document.getElementById("customize-modal");
  modal.querySelectorAll(".option-card").forEach(card => {
    card.classList.remove("selected");
    const input = card.querySelector("input");
    if (input) input.checked = false;
  });
  document.getElementById("order-notes").value = "";
  updateModalTotal();
  document.getElementById("modal-overlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCustomize() {
  document.getElementById("modal-overlay").classList.remove("active");
  document.body.style.overflow = "";
  currentBurger = null;
}

function updateModalTotal() {
  if (!currentBurger) return 0;
  let total = currentBurger.price;
  document.querySelectorAll("#customize-modal .option-card.selected").forEach(card => {
    total += parseInt(card.dataset.extra || 0);
  });
  document.getElementById("modal-total-price").textContent = formatPrice(total);
  return total;
}

function initModalInteractions() {
  const modal = document.getElementById("customize-modal");
  modal.addEventListener("click", (e) => {
    const card = e.target.closest(".option-card");
    if (!card) return;
    const input = card.querySelector("input");
    if (!input) return;
    if (input.type === "checkbox") {
      input.checked = !input.checked;
      card.classList.toggle("selected", input.checked);
    }
    updateModalTotal();
  });
  document.getElementById("modal-close").addEventListener("click", closeCustomize);
  document.getElementById("modal-overlay").addEventListener("click", (e) => {
    if (e.target === document.getElementById("modal-overlay")) closeCustomize();
  });
  document.getElementById("btn-add-order").addEventListener("click", addToOrder);
}

// ============================================
// ORDER + DELIVERY
// ============================================
function addToOrder() {
  if (!currentBurger) return;
  const total = updateModalTotal();
  const extras = [];
  document.querySelectorAll("#customize-modal .option-card.selected input:checked").forEach(input => {
    extras.push(input.closest(".option-card").querySelector(".option-name").textContent.trim());
  });
  const notes = document.getElementById("order-notes").value.trim();
  orderItems.push({ id: Date.now(), name: currentBurger.name, extras, notes, total });
  closeCustomize();
  updateOrderUI();
  document.getElementById("order-fab").style.display = "flex";
}

function removeFromOrder(id) {
  orderItems = orderItems.filter(item => item.id !== id);
  updateOrderUI();
  if (orderItems.length === 0) {
    document.getElementById("order-fab").style.display = "none";
    document.getElementById("order-sidebar").classList.remove("open");
  }
}

function updateOrderUI() {
  const count = orderItems.length;
  document.getElementById("order-count").textContent = count;
  const container = document.getElementById("sidebar-items");
  const footer = document.getElementById("sidebar-footer");

  if (count === 0) {
    container.innerHTML = '<p class="empty-order">Tu pedido esta vacio</p>';
    footer.style.display = "none";
    return;
  }
  footer.style.display = "block";
  container.innerHTML = orderItems.map(item => `
    <div class="order-item">
      <div class="order-item-info">
        <h4>${item.name}</h4>
        <p class="order-item-details">
          ${item.extras.length ? item.extras.join(", ") : "Sin extras"}
          ${item.notes ? "<br>Nota: " + item.notes : ""}
        </p>
      </div>
      <span class="order-item-price">${formatPrice(item.total)}</span>
      <button class="order-item-remove" onclick="removeFromOrder(${item.id})" aria-label="Eliminar">&times;</button>
    </div>
  `).join("");

  const subtotal = orderItems.reduce((sum, item) => sum + item.total, 0);
  const fee = deliveryMode === "delivery" ? DELIVERY_FEE : 0;
  const feeLabel = document.getElementById("delivery-fee-label");
  if (fee > 0) {
    feeLabel.textContent = `Envio: ${formatPrice(fee)}`;
  } else {
    feeLabel.textContent = "Retiro en Capitan Murga 145";
  }
  document.getElementById("sidebar-total").textContent = formatPrice(subtotal + fee);
}

function initDeliveryToggle() {
  const toggle = document.getElementById("delivery-toggle");
  toggle.addEventListener("click", (e) => {
    const option = e.target.closest(".delivery-option");
    if (!option) return;
    deliveryMode = option.dataset.mode;
    toggle.querySelectorAll(".delivery-option").forEach(o => o.classList.remove("active"));
    option.classList.add("active");
    updateOrderUI();
  });
}

// ============================================
// SCHEDULE
// ============================================
function buildTimeSlots() {
  const select = document.getElementById("order-time");
  if (!select) return;
  select.innerHTML = "";
  for (let h = 19; h <= 22; h++) {
    [0, 15, 30, 45].forEach(m => {
      if (h === 22 && m > 30) return; // cierre 23hs, último pedido 22:30
      const hh = String(h).padStart(2, "0");
      const mm = String(m).padStart(2, "0");
      const opt = document.createElement("option");
      opt.value = `${hh}:${mm}`;
      opt.textContent = `${hh}:${mm} hs`;
      select.appendChild(opt);
    });
  }
}

function initScheduleToggle() {
  buildTimeSlots();
  const toggle = document.getElementById("schedule-toggle");
  const picker = document.getElementById("schedule-time-picker");
  toggle.addEventListener("click", (e) => {
    const option = e.target.closest(".schedule-option");
    if (!option) return;
    scheduleMode = option.dataset.mode;
    toggle.querySelectorAll(".schedule-option").forEach(o => o.classList.remove("active"));
    option.classList.add("active");
    picker.style.display = scheduleMode === "scheduled" ? "block" : "none";
  });
}

function initOrderSidebar() {
  document.getElementById("order-fab").addEventListener("click", () => {
    document.getElementById("order-sidebar").classList.toggle("open");
  });
  document.getElementById("sidebar-close").addEventListener("click", () => {
    document.getElementById("order-sidebar").classList.remove("open");
  });
  document.getElementById("btn-send-order").addEventListener("click", () => {
    if (orderItems.length === 0) return;
    const modeLabel = deliveryMode === "delivery" ? "ENVIO" : "RETIRO en Capitan Murga 145";
    const timeSelect = document.getElementById("order-time");
    const timeLabel = scheduleMode === "scheduled" && timeSelect
      ? `Programado para las ${timeSelect.value} hs`
      : "Lo antes posible";
    let msg = `*Pedido Bajonero Viejo*\nModalidad: ${modeLabel}\nHorario: ${timeLabel}\n\n`;
    orderItems.forEach((item, i) => {
      msg += `${i+1}. *${item.name}*\n`;
      if (item.extras.length) msg += `   Extras: ${item.extras.join(", ")}\n`;
      if (item.notes) msg += `   Nota: ${item.notes}\n`;
      msg += `   Precio: ${formatPrice(item.total)}\n\n`;
    });
    const subtotal = orderItems.reduce((sum, item) => sum + item.total, 0);
    const fee = deliveryMode === "delivery" ? DELIVERY_FEE : 0;
    if (fee > 0) msg += `Envio: ${formatPrice(fee)}\n`;
    msg += `*Total: ${formatPrice(subtotal + fee)}*`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  });
}

// ============================================
// NAVBAR
// ============================================
function initNavbar() {
  const toggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  toggle.addEventListener("click", () => { toggle.classList.toggle("active"); mobileMenu.classList.toggle("open"); });
  mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => { toggle.classList.remove("active"); mobileMenu.classList.remove("open"); });
  });
  let navVisible = false;
  window.addEventListener("scroll", () => {
    if (!navVisible && window.scrollY > 100) { document.querySelector(".navbar").classList.add("visible"); navVisible = true; }
  });
}

// ============================================
// PARALLAX
// ============================================
function initParallax() {
  const img = document.querySelector(".hero-burger img");
  const hero = document.querySelector(".hero");
  if (!img) return;
  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;
    if (scrolled < hero.offsetHeight) {
      const p = scrolled / hero.offsetHeight;
      img.style.transform = `translateY(${p * 30}px)`;
    }
  });
}

// ============================================
// KEYBOARD
// ============================================
function initKeyboard() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCustomize();
      document.getElementById("order-sidebar").classList.remove("open");
      document.getElementById("nav-toggle").classList.remove("active");
      document.getElementById("mobile-menu").classList.remove("open");
    }
  });
}

// ============================================
// INIT
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  renderCategoryTabs();
  renderMenu();
  runGraffitiSplash();
  initNavbar();
  initModalInteractions();
  initOrderSidebar();
  initDeliveryToggle();
  initScheduleToggle();
  initKeyboard();
  setTimeout(() => {
    initScrollReveal();
    initMenuCardReveal();
    initCounters();
    initParallax();
  }, 200);
});
