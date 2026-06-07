const REGEX = {
  email: /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/,
  password: /^(?=.*[A-Z])(?=.*[0-9]).{8,}$/,   
  name: /^[a-zA-ZÀ-ÿ\s\-']{2,50}$/,
  phone: /^(\+213|0)(5|6|7)[0-9]{8}$/           
};

const DEFAULT_USERS = [
  {
    id: 1,
    nom: "Admin",
    prenom: "Belnia",
    email: "admin@belniabag.com",
    password: "Admin123",
    role: "admin",
    createdAt: "2024-01-01"
  },
  {
    id: 2,
    nom: "Dupont",
    prenom: "Sophie",
    email: "sophie@example.com",
    password: "Sophie123",
    role: "user",
    createdAt: "2024-03-15"
  }
];

function getUsers() {
  const stored = localStorage.getItem("belnia_users");
  if (!stored) {
    localStorage.setItem("belnia_users", JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  }
  return JSON.parse(stored);
}

function saveUsers(users) {
  localStorage.setItem("belnia_users", JSON.stringify(users));
}

function getSession() {
  const s = localStorage.getItem("belnia_session");
  return s ? JSON.parse(s) : null;
}

function setSession(user) {
  const sessionData = {
    id: user.id,
    nom: user.nom,
    prenom: user.prenom,
    email: user.email,
    role: user.role,
    loginAt: new Date().toISOString()
  };
  localStorage.setItem("belnia_session", JSON.stringify(sessionData));
}

function clearSession() {
  localStorage.removeItem("belnia_session");
}

function isLoggedIn() {
  return getSession() !== null;
}

function getCart() {
  const c = localStorage.getItem("belnia_cart");
  return c ? JSON.parse(c) : [];
}

function saveCart(cart) {
  localStorage.setItem("belnia_cart", JSON.stringify(cart));
}

function addToCart(product, colorIndex = 0, selectedSize = 'Non choisie') {
  let cart = getCart();
  const existingIdx = cart.findIndex(i => i.id === product.id && i.colorIndex === colorIndex && i.selectedSize === selectedSize);
  if (existingIdx >= 0) {
    cart[existingIdx].qty += 1;
  } else {
    cart.push({
      id: product.id,
      brand: product.brand,
      name: product.name,
      price: product.price,
      image: product.colorImages ? product.colorImages[colorIndex] : product.image,
      colorIndex,
      colorName: product.colorNames ? product.colorNames[colorIndex] : (product.colorName  || 'standard'),
      selectedSize,
      qty: 1
    });
  }
  saveCart(cart);
  updateCartBadge();
  showToast(`✓ ${product.name} ajouté au panier`);
}

function removeFromCart(id, colorIndex) {
  let cart = getCart();
  cart = cart.filter(i => !(i.id === id && i.colorIndex === colorIndex));
  saveCart(cart);
  updateCartBadge();
}

function updateCartQty(id, colorIndex, delta) {
  let cart = getCart();
  const idx = cart.findIndex(i => i.id === id && i.colorIndex === colorIndex);
  if (idx >= 0) {
    cart[idx].qty = Math.max(1, cart[idx].qty + delta);
    saveCart(cart);
  }
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + (item.price[currentCurrency] * item.qty), 0);
}

function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const badges = document.querySelectorAll(".cart-badge");
  badges.forEach(b => {
    b.textContent = total;
    b.classList.toggle("visible", total > 0);
  });
}

function getFavorites() {
  const f = localStorage.getItem("belnia_favorites");
  return f ? JSON.parse(f) : [];
}

function saveFavorites(favs) {
  localStorage.setItem("belnia_favorites", JSON.stringify(favs));
}

function toggleFavorite(productId) {
  let favs = getFavorites();
  const idx = favs.indexOf(productId);
  let added = false;
  if (idx >= 0) {
    favs.splice(idx, 1);
    showToast("♡ Retiré des favoris");
  } else {
    favs.push(productId);
    showToast("♥ Ajouté aux favoris");
    added = true;
  }
  saveFavorites(favs);
  updateFavBadge();
  return added;
}

function isFavorite(productId) {
  return getFavorites().includes(productId);
}

function updateFavBadge() {
  const favs = getFavorites();
  const badges = document.querySelectorAll(".fav-badge");
  badges.forEach(b => {
    b.textContent = favs.length;
    b.classList.toggle("visible", favs.length > 0);
  });
}

function register({ nom, prenom, email, password, phone }) {
  const errors = {};

  if (!REGEX.name.test(nom)) errors.nom = "Nom invalide (2-50 lettres)";
  if (!REGEX.name.test(prenom)) errors.prenom = "Prénom invalide (2-50 lettres)";
  if (!REGEX.email.test(email)) errors.email = "Email invalide";
  if (!REGEX.password.test(password)) errors.password = "Mot de passe : min 8 caractères, 1 majuscule, 1 chiffre";
  if (phone && !REGEX.phone.test(phone)) errors.phone = "Numéro invalide (ex: 0612345678)";

  if (Object.keys(errors).length > 0) return { success: false, errors };

  const users = getUsers();
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, errors: { email: "Email déjà utilisé" } };
  }

  const newUser = {
    id: Date.now(),
    nom, prenom, email, password, phone: phone || "",
    role: "user",
    createdAt: new Date().toISOString().split("T")[0]
  };

  users.push(newUser);
  saveUsers(users);
  setSession(newUser);

  return { success: true, user: newUser };
}

function login(email, password) {
  if (!REGEX.email.test(email)) {
    return { success: false, errors: { email: "Email invalide" } };
  }
  if (!password || password.length < 1) {
    return { success: false, errors: { password: "Mot de passe requis" } };
  }

  const users = getUsers();
  const user = users.find(u =>
    u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!user) {
    return { success: false, errors: { general: "Email ou mot de passe incorrect" } };
  }

  setSession(user);
  return { success: true, user };
}

function logout() {
  clearSession();
  window.location.href = getBasePath() + "index.html";
}

function showToast(msg, type = "success") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function getBasePath() {
  const path = window.location.pathname;
  if (path.includes("/content/")) return "../";
  return "";
}

function updateNavUser() {
  const session = getSession();
  const userBtn = document.querySelector(".user-nav-btn");
  if (userBtn) {
    if (session) {
      userBtn.title = `${session.prenom} ${session.nom}`;
      userBtn.innerHTML = `<span style="font-size:0.7rem;font-weight:700;">${session.prenom[0]}${session.nom[0]}</span>`;
      userBtn.style.background = "var(--violet-pale)";
      userBtn.style.color = "var(--violet-deep)";
    }
  }
}

function initCursor() {
  let cursor = document.getElementById("custom-cursor");
  if (!cursor) {
    cursor = document.createElement("div");
    cursor.id = "custom-cursor";
    document.body.appendChild(cursor);
  }
  document.addEventListener("mousemove", e => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  });
  document.querySelectorAll("a, button, .product-card, .filter-btn, .payment-option").forEach(el => {
    el.addEventListener("mouseenter", () => cursor.classList.add("hovering"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("hovering"));
  });
}

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function initCurrencySelector() {
  const btn = document.querySelector(".currency-btn");
  const dropdown = document.querySelector(".currency-dropdown");
  if (!btn || !dropdown) return;

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("open");
  });

  dropdown.querySelectorAll(".currency-option").forEach(opt => {
    opt.addEventListener("click", () => {
      const code = opt.dataset.currency;
      setCurrency(code);
      updateCurrencyDisplay();
      dropdown.classList.remove("open");
      if (typeof renderProducts === "function") renderProducts();
      if (typeof renderCart === "function") renderCart();
      if (typeof renderFavorites === "function") renderFavorites();
    });
  });

  document.addEventListener("click", () => dropdown.classList.remove("open"));
}

function updateCurrencyDisplay() {
  const btn = document.querySelector(".currency-btn");
  if (!btn) return;
  const cur = CURRENCIES[currentCurrency];
  btn.innerHTML = `${cur.flag} ${currentCurrency} <span style="font-size:0.7rem">▼</span>`;
  document.querySelectorAll(".currency-option").forEach(opt => {
    opt.classList.toggle("selected", opt.dataset.currency === currentCurrency);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initCursor();
  initScrollReveal();
  initCurrencySelector();
  updateCurrencyDisplay();
  updateCartBadge();
  updateFavBadge();
  updateNavUser();

  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
      navLinks.style.flexDirection = "column";
      navLinks.style.position = "absolute";
      navLinks.style.top = "72px";
      navLinks.style.left = "0";
      navLinks.style.right = "0";
      navLinks.style.background = "white";
      navLinks.style.padding = "1rem 2rem";
      navLinks.style.borderBottom = "1px solid var(--violet-light)";
      navLinks.style.zIndex = "999";
    });
  }

  const overlay = document.querySelector(".overlay-bg");
  if (overlay) {
    overlay.addEventListener("click", () => {
      document.querySelector(".favorites-sidebar")?.classList.remove("open");
      document.querySelector(".cart-sidebar")?.classList.remove("open");
      overlay.classList.remove("visible");
    });
  }
});