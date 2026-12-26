// --- 0. CONNEXION SUPABASE (PLACÉE EN HAUT POUR ÉVITER TOUTE ERREUR) ---
const SUPABASE_URL = 'https://fgkzdqagimbkmsnsfozm.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_TePYNaRaV3ur1yVkL4X64w_2L_1NdJc';

let supabaseClient = null;
try {
  if (typeof supabase !== 'undefined' && SUPABASE_URL.trim().startsWith('https://')) {
    supabaseClient = supabase.createClient(SUPABASE_URL.trim(), SUPABASE_ANON_KEY.trim());
  }
} catch (e) {
  console.error('Erreur init Supabase :', e);
}

async function saveOrderToSupabase(order) {
  if (!supabaseClient) return;
  try {
    const { error } = await supabaseClient.from('orders').insert([{
      id: order.id,
      date: order.date,
      customer: order.customer,
      phone: order.phone,
      email: order.email,
      zone: order.zone,
      address: order.address,
      payment: order.payment,
      status: order.status,
      items: order.items,
      subtotal: order.subtotal,
      discount: order.discount,
      delivery_fee: order.deliveryFee,
      total: order.total
    }]);
    if (error) console.error('Erreur Supabase:', error);
  } catch (err) {
    console.error('Connexion Supabase impossible:', err);
  }
}

// --- 1. DONNÉES DES 35 PRODUITS ---
const products = [
  // LATTAFA (Parfums, Brumes, Huiles, Crèmes)
  { id: 1, name: "Yara Candy", brand: "Lattafa", category: "parfum", scent: "floral gourmand", price: 18000, image: "images/Yara.jpg", notes: "Fruits rouges, Mandarine, Vanille, Musc" },
  { id: 2, name: "Angham", brand: "Lattafa", category: "parfum", scent: "ambré gourmand", price: 22000, image: "images/Lattafa Angham.jpg", notes: "Gingembre, Lavande, Praline, Vanille" },
  { id: 3, name: "Eclaire", brand: "Lattafa", category: "parfum", scent: "gourmand", price: 22000, image: "images/Eclaire lattafa.png", notes: "Caramel, Lait, Miel, Vanille" },
  { id: 4, name: "Khamrah Qahwa", brand: "Lattafa", category: "parfum", scent: "épicé gourmand", price: 24000, image: "images/khamrah qahwa.jpg", notes: "Cannelle, Cardamome, Café, Fève Tonka" },
  { id: 5, name: "Khamrah Classique", brand: "Lattafa", category: "parfum", scent: "épicé ambré", price: 22000, image: "images/khamrah lattafa.png", notes: "Dattes, Praline, Vanille, Benjoin" },
  { id: 6, name: "Yara Tous", brand: "Lattafa", category: "parfum", scent: "floral gourmand", price: 18000, image: "images/yara tous.jpg", notes: "Mangue, Coco, Jasmin, Vanille" },
  { id: 7, name: "Yara Moi", brand: "Lattafa", category: "parfum", scent: "floral boisé", price: 18000, image: "images/yara Moi.jpg", notes: "Poire, Jasmin, Caramel, Bois de santal" },
  { id: 8, name: "Asad", brand: "Lattafa", category: "parfum", scent: "épicé boisé", price: 19000, image: "images/asad.jpg", notes: "Poivre noir, Café, Ambre, Bois" },
  { id: 9, name: "Nebras", brand: "Lattafa", category: "parfum", scent: "gourmand ambré", price: 22000, image: "images/nebras.jpg", notes: "Baies rouges, Cacao, Vanille, Musc" },
  { id: 10, name: "Brume Yara Pink", brand: "Lattafa", category: "brume", scent: "floral gourmand", price: 8000, image: "images/brume de corp yara.jpg", notes: "Orchidée, Fruits tropicaux, Vanille" },
  { id: 11, name: "Brume Eclaire", brand: "Lattafa", category: "brume", scent: "gourmand", price: 8500, image: "images/brume-eclaire.jpg", notes: "Caramel, Sucre, Miel, Vanille" },
  { id: 12, name: "Crème Parfumée Yara", brand: "Lattafa", category: "creme", scent: "floral gourmand", price: 9000, image: "images/creme de corp yara.jpg", notes: "Orchidée, Vanille crémeuse, Musc" },

  // AHMED AL MAGHRIBI
  { id: 13, name: "Bin Shaikh", brand: "Ahmed Al Maghribi", category: "parfum", scent: "ambré boisé", price: 32000, image: "images/binshaikh.jpg", notes: "Safran, Oud, Rose, Ambre" },
  { id: 14, name: "Kaaf", brand: "Ahmed Al Maghribi", category: "parfum", scent: "floral boisé", price: 25000, image: "images/kaaf.jpg", notes: "Pastèque, Lavande, Bois de santal, Musc" },
  { id: 15, name: "Oud & Roses", brand: "Ahmed Al Maghribi", category: "parfum", scent: "floral boisé", price: 28000, image: "images/oud-roses.jpg", notes: "Rose, Oud doux, Pivoine, Ambre" },
  { id: 16, name: "Ignite Oud", brand: "Ahmed Al Maghribi", category: "parfum", scent: "épicé boisé", price: 30000, image: "images/ignite-oud.jpg", notes: "Cuir, Géranium, Patchouli, Oud" },
  { id: 17, name: "Marj", brand: "Ahmed Al Maghribi", category: "parfum", scent: "ambré épicé", price: 32000, image: "images/marj.jpg", notes: "Épices chaudes, Miel, Bois d'agar" },
  { id: 18, name: "Summer Oud", brand: "Ahmed Al Maghribi", category: "parfum", scent: "boisé épicé", price: 27000, image: "images/summer-oud.jpg", notes: "Mandarine, Encens, Ambre gris" },
  { id: 19, name: "Huile Parfumée Musk & Roses", brand: "Ahmed Al Maghribi", category: "huile", scent: "floral", price: 12000, image: "images/huile-musk-roses.jpg", notes: "Musc blanc, Rose fraîche, Poudre" },
  { id: 20, name: "Huile Parfumée Oud Noir", brand: "Ahmed Al Maghribi", category: "huile", scent: "boisé ambré", price: 14000, image: "images/huile-oud.jpg", notes: "Oud intense, Ambre, Safran" },
  { id: 21, name: "Crème Corporelle Oud & Roses", brand: "Ahmed Al Maghribi", category: "creme", scent: "floral boisé", price: 11000, image: "images/creme-oud-roses.jpg", notes: "Rose, Musc soyeux, Bois précieux" },

  // PARIS CORNER
  { id: 22, name: "Khair Pistachio", brand: "Paris Corner", category: "parfum", scent: "gourmand", price: 21000, image: "images/khair-pistachio.jpg", notes: "Pistache, Glace, Cardamome, Vanille" },
  { id: 23, name: "Taskeen Caramel Cascade", brand: "Paris Corner", category: "parfum", scent: "gourmand", price: 21000, image: "images/taskeen-caramel.jpg", notes: "Caramel, Lait chaud, Fève Tonka" },
  { id: 24, name: "Rifaaqat", brand: "Paris Corner", category: "parfum", scent: "épicé ambré", price: 20000, image: "images/rifaaqat.jpg", notes: "Poivre noir, Élémi, Vanille, Daim" },
  { id: 25, name: "Ministry of Gourmand Mango", brand: "Paris Corner", category: "parfum", scent: "gourmand floral", price: 22000, image: "images/mango-jugoso.jpg", notes: "Mangue, Pêche, Jasmin, Musc" },
  { id: 26, name: "Qissa Delicious", brand: "Paris Corner", category: "parfum", scent: "gourmand", price: 20000, image: "images/qissa-delicious.jpg", notes: "Chocolat noir, Guimauve, Vanille" },
  { id: 27, name: "Brume Khair Pistachio", brand: "Paris Corner", category: "brume", scent: "gourmand", price: 8500, image: "images/brume-pistachio.jpg", notes: "Pistache, Noisette, Barbe à papa" },
  { id: 28, name: "Huile Parfumée Vanille & Ambre", brand: "Paris Corner", category: "huile", scent: "ambré gourmand", price: 10000, image: "images/huile-vanille.jpg", notes: "Vanille de Madagascar, Ambre doré" },
  { id: 29, name: "Crème Parfumée Caramel", brand: "Paris Corner", category: "creme", scent: "gourmand", price: 9500, image: "images/creme-caramel.jpg", notes: "Caramel fondant, Lait, Vanille" },

  // FRENCH AVENUE
  { id: 30, name: "Liquid Brun", brand: "French Avenue", category: "parfum", scent: "épicé gourmand", price: 26000, image: "images/liquid-brun.jpg", notes: "Cannelle, Fleur d'oranger, Vanille bourbon" },
  { id: 31, name: "Vulcan Feu", brand: "French Avenue", category: "parfum", scent: "boisé épicé", price: 27000, image: "images/vulcan-feu.jpg", notes: "Mangue, Gingembre, Citron, Cèdre" },
  { id: 32, name: "Aether Extrait", brand: "French Avenue", category: "parfum", scent: "boisé", price: 25000, image: "images/aether.jpg", notes: "Pomme verte, Bergamote, Cèdre, Musc" },
  { id: 33, name: "Spectre Ghost", brand: "French Avenue", category: "parfum", scent: "épicé ambré", price: 25000, image: "images/spectre-ghost.jpg", notes: "Gingembre, Cardamome, Vanille, Bois" },
  { id: 34, name: "Brume Ambre & Bois", brand: "French Avenue", category: "brume", scent: "ambré boisé", price: 9000, image: "images/brume-ambre.jpg", notes: "Ambre chaud, Bois de santal, Vanille" },
  { id: 35, name: "Huile Parfumée Bois Précieux", brand: "French Avenue", category: "huile", scent: "boisé", price: 13000, image: "images/huile-bois.jpg", notes: "Cèdre, Vétiver, Oud léger" }
];




// --- 2. ÉTAT DES FILTRES & SÉLECTEURS ---
let activeCategory = 'all';
let activeBrand = 'all';
let activeScent = 'all';

const grid = document.getElementById('parfumGrid');
const searchInput = document.getElementById('searchInput');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');

function formatPrice(value) {
  return value.toLocaleString('fr-FR') + ' FCFA';
}

// --- 3. AFFICHAGE DES PRODUITS (CATALOGUE.HTML) ---
function renderProducts() {
  if (!grid) return;
  const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

  const filtered = products.filter((p) => {
    const matchCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchBrand = activeBrand === 'all' || p.brand === activeBrand;
    const matchScent = activeScent === 'all' || p.scent.includes(activeScent);
    const matchSearch =
      p.name.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.notes.toLowerCase().includes(query) ||
      p.scent.toLowerCase().includes(query);

    return matchCategory && matchBrand && matchScent && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1 / -1; color: var(--beige); opacity: 0.7;">Aucun produit ne correspond à votre recherche.</p>`;
    return;
  }

  grid.innerHTML = filtered.map((p) => `
    <article class="parfum-card" style="${p.out_of_stock ? 'opacity:0.78;' : ''}">
     <img src="${encodeURI(p.image)}" alt="${p.name}" class="parfum-img" onerror="this.onerror=null; this.src='logo.png';">
      <div class="card-meta">
        <span>${p.brand}</span>
        <span>${p.category.toUpperCase()}</span>
      </div>
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
        <span class="badge">${p.scent}</span>
        <span style="display:inline-block; padding:3px 9px; border-radius:999px; font-size:0.72rem; font-weight:700; background:${p.out_of_stock ? '#ef4444' : '#1e3a8a'}; color:#ffffff;">
          ${p.out_of_stock ? 'Épuisé' : 'En stock'}
        </span>
      </div>
      <h3>${p.name}</h3>
      <p class="notes">${p.notes}</p>
      <div class="card-footer">
        <span class="price">${formatPrice(p.price)}</span>
        <button class="add-to-cart-btn"
          ${p.out_of_stock ? 'disabled style="opacity:0.45; cursor:not-allowed; pointer-events:none; background:#555;"' : `onclick="addToCart(${p.id})"`}>
          ${p.out_of_stock ? 'Épuisé' : '+ Panier'}
        </button>
      </div>
    </article>
  `).join('');
}

// --- 3B. AFFICHAGE DES 4 PARFUMS VEDETTES (INDEX.HTML) ---
function renderFeatured() {
  const featuredGrid = document.getElementById('featuredGrid');
  if (!featuredGrid) return;
  const featured = products.slice(0, 4);
  featuredGrid.innerHTML = featured.map((p) => `
    <article class="parfum-card">
      <img src="${encodeURI(p.image)}" alt="${p.name}" class="parfum-img" onerror="this.onerror=null; this.src='logo.png';">
      <div class="card-meta">
        <span>${p.brand}</span>
        <span>${p.category.toUpperCase()}</span>
      </div>
      <span class="badge">${p.scent}</span>
      <h3>${p.name}</h3>
      <p class="notes">${p.notes}</p>
      <div class="card-footer">
        <span class="price">${formatPrice(p.price)}</span>
        <a href="catalogue.html" class="add-to-cart-btn" style="text-decoration:none;">Voir</a>
      </div>
    </article>
  `).join('');
}
renderFeatured();

// --- 4. GESTION DES FILTRES ---
function setupFilterGroup(containerId, dataKey, callback) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const buttons = container.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      callback(btn.dataset[dataKey]);
      renderProducts();
    });
  });
}

setupFilterGroup('categoryFilters', 'category', (val) => { activeCategory = val; });
setupFilterGroup('brandFilters', 'brand', (val) => { activeBrand = val; });
setupFilterGroup('scentFilters', 'scent', (val) => { activeScent = val; });

if (searchInput) {
  searchInput.addEventListener('input', renderProducts);
}

// --- 5. GESTION DU PANIER (LOCALSTORAGE + PROMO + WHATSAPP + ADMIN) ---
let cart = JSON.parse(localStorage.getItem('ap_cart') || '[]');
let promoApplied = localStorage.getItem('ap_promo') === 'NEZ10';
const WHATSAPP_NUMBER = "2250555269161";

function saveCart() {
  localStorage.setItem('ap_cart', JSON.stringify(cart));
}

function toggleCart(open) {
  if (!cartDrawer || !cartOverlay) return;
  cartDrawer.classList.toggle('open', open);
  cartOverlay.classList.toggle('open', open);
}

document.getElementById('cartToggleBtn')?.addEventListener('click', () => toggleCart(true));
document.getElementById('closeCartBtn')?.addEventListener('click', () => toggleCart(false));
cartOverlay?.addEventListener('click', () => toggleCart(false));

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  toggleCart(true);
}

function changeQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  saveCart();
  updateCartUI();
}

function getCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  return { subtotal, discount, finalTotal: subtotal - discount };
}

function getDeliveryFee() {
  const zone = document.getElementById('custZone')?.value || 'Abidjan';
  if (zone.toLowerCase().includes('intérieur') || zone.toLowerCase().includes('interieur')) {
    return 2500;
  }
  if (zone.toLowerCase().includes('retrait')) {
    return 0;
  }
  return 1500;
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const { finalTotal } = getCartTotals();
  const deliveryFee = cart.length > 0 ? getDeliveryFee() : 0;

  if (cartCountEl) cartCountEl.textContent = totalCount;
  const navCartCountEl = document.getElementById('navCartCount');
  if (navCartCountEl) navCartCountEl.textContent = totalCount;

  const deliveryEl = document.getElementById('cartDeliveryFee');
  if (deliveryEl) {
    deliveryEl.textContent = cart.length === 0
      ? '0 FCFA'
      : (deliveryFee === 0 ? 'Gratuite' : formatPrice(deliveryFee));
  }

  if (cartTotalEl) cartTotalEl.textContent = formatPrice(finalTotal + deliveryFee);

  const promoMsg = document.getElementById('promoMsg');
  if (promoMsg && promoApplied) {
    promoMsg.style.color = '#4ade80';
    promoMsg.textContent = 'Code NEZ10 appliqué (-10%) !';
  }

  if (!cartItemsEl) return;
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-cart">Votre panier est vide.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h5>${item.name}</h5>
        <span>${formatPrice(item.price)}</span>
      </div>
      <div class="cart-item-actions">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join('');
}

document.getElementById('custZone')?.addEventListener('change', updateCartUI);

// Application du code promo NEZ10
document.getElementById('applyPromoBtn')?.addEventListener('click', () => {
  const code = document.getElementById('promoInput')?.value.trim().toUpperCase();
  const promoMsg = document.getElementById('promoMsg');
  if (!promoMsg) return;

  if (code === 'NEZ10') {
    promoApplied = true;
    localStorage.setItem('ap_promo', 'NEZ10');
    promoMsg.style.color = '#4ade80';
    promoMsg.textContent = 'Code NEZ10 appliqué (-10%) !';
  } else {
    promoApplied = false;
    localStorage.removeItem('ap_promo');
    promoMsg.style.color = '#f87171';
    promoMsg.textContent = 'Code invalide. Essayez NEZ10.';
  }
  updateCartUI();
});

// Sauvegarde commande (LocalStorage + Supabase)
function saveOrderForAdmin(order) {
  const orders = JSON.parse(localStorage.getItem('ap_orders') || '[]');
  orders.unshift(order);
  localStorage.setItem('ap_orders', JSON.stringify(orders));
  if (typeof saveOrderToSupabase === 'function') {
    saveOrderToSupabase(order);
  }
}

// Commande via WhatsApp (complète avec commune, adresse & frais de livraison)
document.getElementById('whatsappCheckoutBtn')?.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Votre panier est vide.');
    return;
  }

  const name = document.getElementById('custName')?.value.trim() || '';
  const phone = document.getElementById('custPhone')?.value.trim() || '';
  const email = document.getElementById('custEmail')?.value.trim() || '';
  const zone = document.getElementById('custZone')?.value || 'Abidjan';
  const address = document.getElementById('custAddress')?.value.trim() || 'Non précisée';
  const waveRef = document.getElementById('waveRefInput')?.value.trim() || '';
  const selectedPayment = document.querySelector('.payment-option-btn.active')?.dataset.payment || 'cod';

  if (!name || !phone) {
    alert('Veuillez renseigner votre nom et votre numéro de téléphone.');
    return;
  }

  const fee = getDeliveryFee();
  const { subtotal, discount, finalTotal } = getCartTotals();
  const totalWithDelivery = finalTotal + fee;

  let message = "Bonjour Art-Parfumerie ! Je souhaite commander :\n\n";
  cart.forEach((item) => {
    message += `• ${item.name} x${item.qty} — ${formatPrice(item.price * item.qty)}\n`;
  });
  message += `\nSous-total : ${formatPrice(subtotal)}`;
  if (promoApplied) {
    message += `\nCode promo NEZ10 : -${formatPrice(discount)}`;
  }
  message += `\nLivraison (${zone}) : ${fee === 0 ? 'Gratuite' : formatPrice(fee)}`;
  message += `\n*Total à payer : ${formatPrice(totalWithDelivery)}*\n`;
  message += `\n--- Infos client ---`;
  message += `\nNom : ${name}`;
  message += `\nTéléphone : ${phone}`;
  message += `\nCommune / Zone : ${zone}`;
  message += `\nAdresse exacte : ${address}`;
  message += `\nPaiement : ${selectedPayment === 'wave' ? `Wave${waveRef ? ' (Réf: ' + waveRef + ')' : ''}` : 'À la livraison'}`;

  saveOrderForAdmin({
    id: 'CMD-' + Date.now().toString().slice(-6),
    date: new Date().toLocaleString('fr-FR'),
    customer: name,
    phone,
    email,
    zone,
    address,
    payment: selectedPayment === 'wave' ? `Wave${waveRef ? ' (' + waveRef + ')' : ''}` : 'À la livraison',
    status: 'En attente',
    items: cart.map((i) => `${i.name} x${i.qty}`),
    subtotal,
    discount,
    deliveryFee: fee,
    total: totalWithDelivery
  });

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
});

updateCartUI();
renderProducts();

if (window.location.hash === '#panier') {
  toggleCart(true);
}

// --- 6. HUB DES 4 JEUX OLFACTIFS (JEUX.HTML) ---
let playerPoints = Number(localStorage.getItem('ap_points') || 0);
let playerStreak = 0;

// Anti-farm : plafond de 40 points gagnables par jour
const DAILY_POINTS_CAP = 40;
const PROMO_THRESHOLD = 500;

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function getDailyEarned() {
  const savedDate = localStorage.getItem('ap_points_date');
  if (savedDate !== getTodayKey()) {
    localStorage.setItem('ap_points_date', getTodayKey());
    localStorage.setItem('ap_daily_earned', '0');
    return 0;
  }
  return Number(localStorage.getItem('ap_daily_earned') || 0);
}

const rankEl = document.getElementById('playerRank');
const pointsEl = document.getElementById('playerPoints');
const streakEl = document.getElementById('playerStreak');
const promoEl = document.getElementById('promoStatus');

function getRank(pts) {
  if (pts >= 800) return "Maître Parfumeur";
  if (pts >= 500) return "Nez d'Or";
  if (pts >= 200) return "Amateur Éclairé";
  return "Curieux";
}

function addScore(basePoints, isCorrect) {
  if (!isCorrect) {
    playerStreak = 0;
    updateStatsUI(1);
    return 0;
  }

  const earnedToday = getDailyEarned();
  if (earnedToday >= DAILY_POINTS_CAP) {
    updateStatsUI(1);
    return 0; // Plafond quotidien atteint : jouable pour le plaisir
  }

  playerStreak += 1;
  // Multiplicateur doux : x1, puis x1.5 au bout de 3 bonnes réponses max
  const mult = playerStreak >= 3 ? 1.5 : 1;
  // Réduit les gains de base (ex: 30 -> 10 max)
  const scaledBase = Math.max(2, Math.round(basePoints / 3));
  let gain = Math.round(scaledBase * mult);

  // Ne dépasse jamais le plafond quotidien de 40 pts/jour
  const remainingToday = DAILY_POINTS_CAP - earnedToday;
  if (gain > remainingToday) gain = remainingToday;

  playerPoints += gain;
  localStorage.setItem('ap_points', playerPoints);
  localStorage.setItem('ap_daily_earned', String(earnedToday + gain));
  updateStatsUI(mult);
  return gain;
}

function updateStatsUI(mult = 1) {
  if (rankEl) rankEl.textContent = getRank(playerPoints);
  if (pointsEl) pointsEl.textContent = playerPoints;
  if (streakEl) streakEl.textContent = `x${mult}`;
  if (promoEl) {
    if (playerPoints >= PROMO_THRESHOLD) {
      promoEl.textContent = "Code débloqué : NEZ10 (-10%)";
      promoEl.classList.add('unlocked');
    } else {
      const earnedToday = getDailyEarned();
      promoEl.textContent = earnedToday >= DAILY_POINTS_CAP
        ? `Limite du jour atteinte (${DAILY_POINTS_CAP} pts/j)`
        : `Promo -10% à ${PROMO_THRESHOLD} pts (${earnedToday}/${DAILY_POINTS_CAP} auj.)`;
    }
  }
}
updateStatsUI();

document.querySelectorAll('.game-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.game-tab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.game-panel').forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`game-${tab.dataset.game}`)?.classList.add('active');
  });
});


// --- 7. GESTIONNAIRE D'IMAGES SUPABASE (ADMIN + CATALOGUE) ---
const productSelect = document.getElementById('adminProductSelect');
if (productSelect && typeof products !== 'undefined') {
  productSelect.innerHTML = products
    .map(p => `<option value="${p.id}">#${p.id} - ${p.name} (${p.brand})</option>`)
    .join('');
}

document.getElementById('adminUploadBtn')?.addEventListener('click', async (e) => {
  e.preventDefault();
  const statusEl = document.getElementById('adminUploadStatus');
  const fileInput = document.getElementById('adminImageFile');
  const productId = parseInt(productSelect?.value, 10);
  const file = fileInput?.files?.[0];

  if (!file || !productId) {
    statusEl.textContent = '⚠️ Choisis un parfum et une image.';
    statusEl.style.color = '#f87171';
    return;
  }

  if (!supabaseClient) {
    statusEl.textContent = '❌ Connexion Supabase non initialisée.';
    statusEl.style.color = '#f87171';
    return;
  }

  statusEl.textContent = '⏳ Envoi en cours...';
  statusEl.style.color = '#facc15';

  const ext = file.name.split('.').pop();
  const fileName = `parfum-${productId}-${Date.now()}.${ext}`;

  const { error: uploadError } = await supabaseClient
    .storage
    .from('parfums')
    .upload(fileName, file, { upsert: true });
  if (uploadError) {
    statusEl.textContent = '❌ Erreur upload : ' + uploadError.message;
    statusEl.style.color = '#f87171';
    return;
  }

  const { data: urlData } = supabaseClient
    .storage
    .from('parfums')
    .getPublicUrl(fileName);

  const { error: dbError } = await supabaseClient
    .from('product_images')
    .upsert({ product_id: productId, image_url: urlData.publicUrl });

  if (dbError) {
    statusEl.textContent = '❌ Erreur base de données : ' + dbError.message;
    statusEl.style.color = '#f87171';
    return;
  }

  statusEl.textContent = '✅ Photo enregistrée ! Elle est maintenant visible sur le site.';
  statusEl.style.color = '#4ade80';
  fileInput.value = '';
});
async function loadSupabaseData() {
  if (typeof supabaseClient === 'undefined' || !supabaseClient) return;

  // 1. Charger TOUS les produits, ajouts, suppressions et prix depuis Supabase
  const { data: customData, error: prodError } = await supabaseClient
    .from('custom_products')
    .select('*');

 if (!prodError && customData) {
    customData.forEach(row => {
      if (row.deleted) {
        const idx = products.findIndex(p => String(p.id) === String(row.id));
        if (idx !== -1) products.splice(idx, 1);
      } else {
        const existing = products.find(p => String(p.id) === String(row.id));
        if (existing) {
          if (row.price !== null && row.price !== undefined) {
            existing.price = Number(row.price);
          }
          if (row.name) existing.name = row.name;
          if (row.brand) existing.brand = row.brand;
          if (row.category) existing.category = row.category;
          if (row.scent) existing.scent = row.scent;
          if (row.notes) existing.notes = row.notes;
          if (row.image) existing.image = row.image;
          existing.out_of_stock = Boolean(row.out_of_stock);
        } else {
          products.push({
            id: Number(row.id),
            name: row.name || 'Nouveau parfum',
            brand: row.brand || 'Art-Parfumerie',
            category: row.category || 'parfum',
            scent: row.scent || 'parfum',
            price: Number(row.price) || 0,
            image: row.image || 'logo.png',
            notes: row.notes || '',
            out_of_stock: Boolean(row.out_of_stock)
          });
        }
      }
    });
  }

  // 2. Charger les 24 photos depuis Supabase Storage (en dernier pour être prioritaire)
  const { data: imgData, error: imgError } = await supabaseClient
    .from('product_images')
    .select('product_id, image_url');

  if (!imgError && imgData) {
    imgData.forEach(row => {
      const product = products.find(p => String(p.id) === String(row.product_id));
      if (product && row.image_url) {
        product.image = row.image_url;
      }
    });
  }

  // 3. Rafraîchir l'affichage partout
  if (typeof renderProducts === 'function') renderProducts();
  if (typeof renderFeatured === 'function') renderFeatured();
  if (typeof refreshAdminUI === 'function') refreshAdminUI();
}
loadSupabaseData();

// --- 8. MENU PARAMÈTRES (⚙️), THÈME & RECHERCHE RAPIDE ---
const settingsBtn = document.getElementById('settingsToggleBtn');
const settingsMenu = document.getElementById('settingsMenu');

settingsBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  settingsMenu?.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (settingsMenu && !settingsMenu.contains(e.target) && e.target !== settingsBtn) {
    settingsMenu.classList.remove('open');
  }
});

// Thème Noir / Blanc
function applyTheme(theme) {
  document.body.classList.toggle('light-theme', theme === 'light');
  localStorage.setItem('ap_theme', theme);
  document.querySelectorAll('.setting-opt-btn[data-theme]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === theme);
  });
}
applyTheme(localStorage.getItem('ap_theme') || 'dark');

document.querySelectorAll('.setting-opt-btn[data-theme]').forEach(btn => {
  btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
});

// Recherche rapide dans la navbar
document.getElementById('navSearchForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = document.getElementById('navSearchInput')?.value.trim() || '';
  if (searchInput) {
    searchInput.value = val;
    renderProducts();
    searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else {
    window.location.href = `catalogue.html?q=${encodeURIComponent(val)}`;
  }
});
// --- 9. LECTURE AUTOMATIQUE DE LA RECHERCHE ?q=... SUR CATALOGUE.HTML ---
(function applyUrlSearch() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  if (q && searchInput) {
    searchInput.value = q;
    if (typeof renderProducts === 'function') renderProducts();
    setTimeout(() => {
      searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);
  }
})();

// --- 10. TRADUCTION FR / EN ---
const i18n = {
  fr: {
    searchPlaceholder: "Rechercher un parfum...",
    navHome: "Accueil",
    navCatalogue: "Catalogue",
    navGames: "Jeu Olfactif",
    navChat: "Chat",
    navContact: "Contact",
    navCart: "Panier",
    labelTheme: "Apparence",
    themeDark: "Noir",
    themeLight: "Blanc",
    labelLang: "Langue"
  },
  en: {
    searchPlaceholder: "Search a perfume...",
    navHome: "Home",
    navCatalogue: "Catalog",
    navGames: "Scent Game",
    navChat: "Chat",
    navContact: "Contact",
    navCart: "Cart",
    labelTheme: "Theme",
    themeDark: "Dark",
    themeLight: "Light",
    labelLang: "Language"
  }
};

function applyLanguage(lang) {
  const dict = i18n[lang] || i18n.fr;
  localStorage.setItem('ap_lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });

  document.querySelectorAll('.setting-opt-btn[data-lang]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

applyLanguage(localStorage.getItem('ap_lang') || 'fr');

document.querySelectorAll('.setting-opt-btn[data-lang]').forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// --- 11. CHAT / CONSEILLER OLFACTIF ---
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');

function addChatMessage(text, sender = 'bot') {
  if (!chatMessages) return;
  const div = document.createElement('div');
  div.className = `chat-msg ${sender}`;
  div.innerHTML = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(msg) {
  const m = msg.toLowerCase();
  if (m.includes('gourmand') || m.includes('sucré') || m.includes('vanille')) {
    return "Pour un parfum gourmand, je te conseille <strong>Eclaire</strong> (Lattafa), <strong>Khamrah Qahwa</strong> ou <strong>Khair Pistachio</strong> !";
  }
  if (m.includes('promo') || m.includes('réduction') || m.includes('code')) {
    return "Utilise le code <strong>NEZ10</strong> dans ton panier pour avoir <strong>-10%</strong> (ou joue dans l'Arène Olfactive pour le débloquer) !";
  }
  if (m.includes('commander') || m.includes('livraison') || m.includes('payer')) {
    return "Ajoute tes parfums au panier, choisis ta commune et clique sur <strong>Commander sur WhatsApp</strong>. Livraison à Abidjan (1 500–2 000 FCFA) et à l'intérieur (2 500 FCFA) !";
  }
  return "Merci pour ton message ! Tu peux explorer le <a href='catalogue.html' style='color:#c4b5fd;'>catalogue</a> ou nous écrire directement sur WhatsApp au <strong>05 55 26 91 61</strong>.";
}

chatForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = chatInput?.value.trim();
  if (!text) return;
  addChatMessage(text, 'user');
  chatInput.value = '';
  setTimeout(() => addChatMessage(getBotReply(text), 'bot'), 400);
});

document.querySelectorAll('[data-chat]').forEach(btn => {
  btn.addEventListener('click', () => {
    const q = btn.dataset.chat;
    addChatMessage(q, 'user');
    setTimeout(() => addChatMessage(getBotReply(q), 'bot'), 350);
  });
});

// --- 12. MOTEUR ANTI-RÉPÉTITION DES 4 JEUX OLFACTIFS ---
(function initOlfactoryGames() {
  if (!document.getElementById('game-pyramid')) return;

  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
  const getNotesArray = (p) => (p.notes || '').split(',').map((n) => n.trim()).filter(Boolean);
  const getPool = () => products.filter((p) => getNotesArray(p).length >= 3);

  // Banque de fausses notes supplémentaires pour ne jamais manquer d'intrus
  const EXTRA_NOTES = [
    "Cuir fumé", "Tabac blond", "Vétiver", "Fleur de tiaré", "Iris poudré",
    "Mousse de chêne", "Baie de genièvre", "Fève de cacao", "Pêche blanche",
    "Bois de cachemire", "Anis étoilé", "Néroli", "Ylang-ylang", "Cypriol",
    "Citron vert", "Basilic frais", "Noix de muscade", "Cerise noire"
  ];

  // Mémoire anti-répétition
  let lastPyrIds = [];
  let lastIntProductIds = [];
  let lastIntNotes = [];
  let lastDuelPairKeys = [];

  // =====================================================
  // JEU 1 : LA PYRAMIDE AVEUGLE (Pièges dans la même famille)
  // =====================================================
  let pyrTarget = null;
  let pyrReward = 10;
  let pyrRevealStep = 0;

  const pyrBaseEl = document.getElementById('pyrBase');
  const pyrHeartEl = document.getElementById('pyrHeart');
  const pyrTopEl = document.getElementById('pyrTop');
  const pyrHeartBox = document.getElementById('pyrHeartBox');
  const pyrTopBox = document.getElementById('pyrTopBox');
  const pyrRewardEl = document.getElementById('pyrReward');
  const pyrRevealBtn = document.getElementById('pyrRevealBtn');
  const pyrOptionsEl = document.getElementById('pyrOptions');
  const pyrFeedbackEl = document.getElementById('pyrFeedback');
  const pyrNextBtn = document.getElementById('pyrNextBtn');

  function loadPyramidRound() {
    const pool = getPool();
    if (pool.length < 4) return;

    let available = pool.filter((p) => !lastPyrIds.includes(p.id));
    if (available.length === 0) {
      lastPyrIds = [];
      available = pool;
    }

    pyrTarget = available[Math.floor(Math.random() * available.length)];
    lastPyrIds.push(pyrTarget.id);
    if (lastPyrIds.length > Math.min(10, pool.length - 1)) lastPyrIds.shift();

    const notes = getNotesArray(pyrTarget);
    pyrReward = 10;
    pyrRevealStep = 0;

    pyrBaseEl.textContent = notes[notes.length - 1] || notes[0];
    pyrHeartEl.textContent = 'Masqué';
    pyrTopEl.textContent = 'Masqué';
    pyrHeartBox.classList.add('locked');
    pyrTopBox.classList.add('locked');
    pyrRewardEl.textContent = pyrReward;
    pyrRevealBtn.disabled = false;
    pyrFeedbackEl.textContent = '';
    pyrNextBtn.style.display = 'none';

    // Priorise des parfums de la MÊME famille olfactive pour rendre le défi plus fin
    const sameScent = pool.filter((p) => p.id !== pyrTarget.id && p.scent === pyrTarget.scent);
    const others = pool.filter((p) => p.id !== pyrTarget.id && p.scent !== pyrTarget.scent);
    const wrongOptions = [...shuffle(sameScent), ...shuffle(others)].slice(0, 3);
    const options = shuffle([pyrTarget, ...wrongOptions]);

    pyrOptionsEl.innerHTML = options.map((p) =>
      `<button type="button" class="quiz-option-btn" data-id="${p.id}">${p.name} <small style="opacity:0.7;">(${p.brand})</small></button>`
    ).join('');

    pyrOptionsEl.querySelectorAll('.quiz-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => handlePyramidGuess(Number(btn.dataset.id), btn));
    });
  }

  function handlePyramidGuess(chosenId, btn) {
    pyrOptionsEl.querySelectorAll('.quiz-option-btn').forEach((b) => (b.disabled = true));
    pyrRevealBtn.disabled = true;

    const notes = getNotesArray(pyrTarget);
    pyrHeartEl.textContent = notes[1] || notes[0];
    pyrTopEl.textContent = notes[0];
    pyrHeartBox.classList.remove('locked');
    pyrTopBox.classList.remove('locked');

    if (chosenId === pyrTarget.id) {
      btn.classList.add('correct');
      const gain = addScore(pyrReward * 3, true);
      pyrFeedbackEl.style.color = '#4ade80';
      pyrFeedbackEl.innerHTML = `Bravo ! C'était bien <strong>${pyrTarget.name}</strong> (+${gain} pts).`;
    } else {
      btn.classList.add('wrong');
      addScore(0, false);
      pyrFeedbackEl.style.color = '#f87171';
      pyrFeedbackEl.innerHTML = `Raté ! C'était <strong>${pyrTarget.name}</strong> (${pyrTarget.brand}).`;
    }
    pyrNextBtn.style.display = 'inline-block';
  }

  pyrRevealBtn?.addEventListener('click', () => {
    const notes = getNotesArray(pyrTarget);
    if (pyrRevealStep === 0) {
      pyrHeartEl.textContent = notes[1] || notes[0];
      pyrHeartBox.classList.remove('locked');
      pyrReward = Math.max(4, pyrReward - 3);
      pyrRevealStep = 1;
    } else if (pyrRevealStep === 1) {
      pyrTopEl.textContent = notes[0];
      pyrTopBox.classList.remove('locked');
      pyrReward = Math.max(2, pyrReward - 3);
      pyrRevealStep = 2;
      pyrRevealBtn.disabled = true;
    }
    pyrRewardEl.textContent = pyrReward;
  });

  pyrNextBtn?.addEventListener('click', loadPyramidRound);
  loadPyramidRound();

  // =====================================================
  // JEU 2 : L'INTRUS OLFACTIF (Vrais intrus variés + anti-répétition)
  // =====================================================
  let intTimerInterval = null;
  let intTimeLeft = 10;
  let intIntruderNote = '';

  const intTimerEl = document.getElementById('intTimer');
  const intTimerBar = document.getElementById('intTimerBar');
  const intQuestionEl = document.getElementById('intQuestion');
  const intOptionsEl = document.getElementById('intOptions');
  const intFeedbackEl = document.getElementById('intFeedback');
  const intStartBtn = document.getElementById('intStartBtn');

  function startIntruderRound() {
    clearInterval(intTimerInterval);
    const pool = getPool();
    if (pool.length < 4) return;

    // Évite de reposer le même parfum dans les 6 derniers tours
    let availProducts = pool.filter((p) => !lastIntProductIds.includes(p.id));
    if (availProducts.length === 0) {
      lastIntProductIds = [];
      availProducts = pool;
    }
    const target = availProducts[Math.floor(Math.random() * availProducts.length)];
    lastIntProductIds.push(target.id);
    if (lastIntProductIds.length > 6) lastIntProductIds.shift();

    const targetNotes = shuffle(getNotesArray(target)).slice(0, 3);
    const targetNotesLower = targetNotes.map((n) => n.toLowerCase());

    // Mélange les vraies notes des autres parfums + EXTRA_NOTES
    const candidateIntruders = [...new Set([
      ...pool.filter((p) => p.id !== target.id).flatMap(getNotesArray),
      ...EXTRA_NOTES
    ])].filter((n) =>
      !targetNotesLower.includes(n.toLowerCase()) &&
      !lastIntNotes.includes(n.toLowerCase())
    );

    const fallbackPool = candidateIntruders.length > 0 ? candidateIntruders : EXTRA_NOTES;
    intIntruderNote = fallbackPool[Math.floor(Math.random() * fallbackPool.length)];
    lastIntNotes.push(intIntruderNote.toLowerCase());
    if (lastIntNotes.length > 8) lastIntNotes.shift();

    const options = shuffle([...targetNotes, intIntruderNote]);

    intQuestionEl.innerHTML = `Quelle note <strong>n'est PAS</strong> dans <strong>${target.name}</strong> (${target.brand}) ?`;
    intFeedbackEl.textContent = '';
    intStartBtn.style.display = 'none';

    intOptionsEl.innerHTML = options.map((note) =>
      `<button type="button" class="quiz-option-btn" data-note="${note}">${note}</button>`
    ).join('');

    intOptionsEl.querySelectorAll('.quiz-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleIntruderGuess(btn.dataset.note, btn));
    });

    intTimeLeft = 10;
    updateTimerUI();
    intTimerInterval = setInterval(() => {
      intTimeLeft -= 1;
      updateTimerUI();
      if (intTimeLeft <= 0) {
        clearInterval(intTimerInterval);
        endIntruderRound(false, `Temps écoulé ! L'intrus était <strong>${intIntruderNote}</strong>.`);
      }
    }, 1000);
  }

  function updateTimerUI() {
    if (intTimerEl) intTimerEl.textContent = intTimeLeft;
    if (intTimerBar) {
      intTimerBar.style.width = `${(intTimeLeft / 10) * 100}%`;
      intTimerBar.style.background = intTimeLeft <= 3 ? '#ef4444' : (intTimeLeft <= 6 ? '#f59e0b' : '#a78bfa');
    }
  }

  function handleIntruderGuess(note, btn) {
    clearInterval(intTimerInterval);
    if (note === intIntruderNote) {
      btn.classList.add('correct');
      const bonus = intTimeLeft >= 7 ? 30 : 18;
      const gain = addScore(bonus, true);
      endIntruderRound(true, `Bien vu ! <strong>${intIntruderNote}</strong> était l'intrus (+${gain} pts).`);
    } else {
      btn.classList.add('wrong');
      addScore(0, false);
      endIntruderRound(false, `Faux ! L'intrus était <strong>${intIntruderNote}</strong>.`);
    }
  }

  function endIntruderRound(win, msg) {
    intOptionsEl.querySelectorAll('.quiz-option-btn').forEach((b) => (b.disabled = true));
    intFeedbackEl.style.color = win ? '#4ade80' : '#f87171';
    intFeedbackEl.innerHTML = msg;
    intStartBtn.textContent = 'Nouvel intrus';
    intStartBtn.style.display = 'inline-block';
  }

  intStartBtn?.addEventListener('click', startIntruderRound);

  // =====================================================
  // JEU 3 : LE DUEL DES MAISONS (4 types de questions)
  // =====================================================
  let duelLives = 3;
  let duelScore = 0;
  let duelWinnerId = null;

  const duelLivesEl = document.getElementById('duelLives');
  const duelScoreEl = document.getElementById('duelScore');
  const duelQuestionEl = document.getElementById('duelQuestion');
  const duelOptionsEl = document.getElementById('duelOptions');
  const duelFeedbackEl = document.getElementById('duelFeedback');
  const duelNextBtn = document.getElementById('duelNextBtn');

  function loadDuelRound() {
    if (duelLives <= 0) {
      duelLives = 3;
      duelScore = 0;
    }
    duelLivesEl.textContent = duelLives;
    duelScoreEl.textContent = duelScore;
    duelFeedbackEl.textContent = 'Gagné ! (Limite du jour atteinte : ${DAILY_POINTS_CAP} pts/j)';
    duelNextBtn.style.display = 'none';

    const pool = getPool();
    if (pool.length < 2) return;

    let p1, p2, key;
    for (let tries = 0; tries < 10; tries++) {
      p1 = pool[Math.floor(Math.random() * pool.length)];
      p2 = pool[Math.floor(Math.random() * pool.length)];
      if (p1.id === p2.id) continue;
      key = [p1.id, p2.id].sort().join('-');
      if (!lastDuelPairKeys.includes(key)) break;
    }
    lastDuelPairKeys.push(key);
    if (lastDuelPairKeys.length > 8) lastDuelPairKeys.shift();

    // Alterne entre 4 types de questions
    const modes = ['note'];
    if (p1.price !== p2.price) modes.push('price');
    if (p1.brand !== p2.brand) modes.push('brand');
    if (p1.scent !== p2.scent) modes.push('scent');
    const mode = modes[Math.floor(Math.random() * modes.length)];

    if (mode === 'price') {
      duelWinnerId = p1.price > p2.price ? p1.id : p2.id;
      duelQuestionEl.textContent = "Lequel de ces deux parfums est le plus cher ?";
    } else if (mode === 'brand') {
      duelWinnerId = p1.id;
      duelQuestionEl.innerHTML = `Lequel appartient à la maison <strong>${p1.brand}</strong> ?`;
    } else if (mode === 'scent') {
      duelWinnerId = p1.id;
      duelQuestionEl.innerHTML = `Lequel est de la famille <strong>${p1.scent}</strong> ?`;
    } else {
      const p1Notes = getNotesArray(p1);
      const p2NotesLower = getNotesArray(p2).map((n) => n.toLowerCase());
      const uniqueNote = p1Notes.find((n) => !p2NotesLower.includes(n.toLowerCase())) || p1Notes[0];
      duelWinnerId = p1.id;
      duelQuestionEl.innerHTML = `Lequel contient la note <strong>${uniqueNote}</strong> ?`;
    }

    const pair = shuffle([p1, p2]);
    duelOptionsEl.innerHTML = pair.map((p) => `
      <button type="button" class="quiz-option-btn" data-id="${p.id}" style="display:flex; flex-direction:column; align-items:center; gap:8px; padding:12px;">
        <img src="${encodeURI(p.image)}" alt="${p.name}" onerror="this.onerror=null; this.src='logo.png';" style="width:90px; height:90px; object-fit:cover; border-radius:12px;">
        <strong>${p.name}</strong>
        <span style="font-size:0.75rem; opacity:0.75;">${mode === 'brand' ? '???' : p.brand}</span>
      </button>
    `).join('');

    duelOptionsEl.querySelectorAll('.quiz-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        duelOptionsEl.querySelectorAll('.quiz-option-btn').forEach((b) => (b.disabled = true));
        const chosenId = Number(btn.dataset.id);
        if (chosenId === duelWinnerId) {
          btn.classList.add('correct');
          duelScore += 1;
          duelScoreEl.textContent = duelScore;
          const gain = addScore(18, true);
          duelFeedbackEl.style.color = '#4ade80';
          duelFeedbackEl.textContent = `Gagné ! (Limite du jour atteinte : ${DAILY_POINTS_CAP} pts/j)`;
          duelNextBtn.textContent = 'Duel suivant';
        } else {
          btn.classList.add('wrong');
          duelLives -= 1;
          duelLivesEl.textContent = duelLives;
          addScore(0, false);
          duelFeedbackEl.style.color = '#f87171';
          duelFeedbackEl.textContent = duelLives > 0 ? 'Perdu ! -1 vie.' : 'Game Over ! Cliquez pour recommencer.';
          duelNextBtn.textContent = duelLives > 0 ? 'Duel suivant' : 'Nouvelle partie';
        }
        duelNextBtn.style.display = 'inline-block';
      });
    });
  }

  duelNextBtn?.addEventListener('click', loadDuelRound);
  loadDuelRound();

  // =====================================================
  // JEU 4 : LE NEZ DU JOUR (WORDLE OLFACTIF)
  // =====================================================
  const dailyInput = document.getElementById('dailyInput');
  const dailyDatalist = document.getElementById('dailyDatalist');
  const dailyGuessBtn = document.getElementById('dailyGuessBtn');
  const dailyHistoryEl = document.getElementById('dailyHistory');
  const dailyFeedbackEl = document.getElementById('dailyFeedback');
  const dailyTriesEl = document.getElementById('dailyTries');

  const todaySeed = getTodayKey().split('-').reduce((acc, n, i) => acc + Number(n) * (i + 3), 0);
  const dailyTarget = products[todaySeed % products.length];
  let dailyTriesLeft = 4;

  if (dailyDatalist) {
    dailyDatalist.innerHTML = products.map((p) => `<option value="${p.name}">`).join('');
  }

  dailyGuessBtn?.addEventListener('click', () => {
    if (dailyTriesLeft <= 0) return;
    const val = dailyInput.value.trim().toLowerCase();
    const guess = products.find((p) => p.name.toLowerCase() === val);
    if (!guess) {
      dailyFeedbackEl.style.color = '#f87171';
      dailyFeedbackEl.textContent = 'Choisis un parfum dans la liste proposée.';
      return;
    }

    dailyTriesLeft -= 1;
    dailyTriesEl.textContent = dailyTriesLeft;
    dailyInput.value = '';

    const sameBrand = guess.brand === dailyTarget.brand;
    const sameScent = guess.scent === dailyTarget.scent;
    const badge = (ok, label) =>
      `<span style="padding:2px 8px; border-radius:999px; font-size:0.72rem; background:${ok ? '#16a34a' : '#dc2626'}; color:#fff;">${label}</span>`;

    const row = document.createElement('div');
    row.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:6px; padding:8px; margin-top:8px; border-radius:10px; background:rgba(255,255,255,0.06); font-size:0.82rem; flex-wrap:wrap;';
    row.innerHTML = `<strong>${guess.name}</strong> <div style="display:flex; gap:4px;">${badge(sameBrand, guess.brand)} ${badge(sameScent, guess.scent)}</div>`;
    dailyHistoryEl.prepend(row);

    if (guess.id === dailyTarget.id) {
      const gain = addScore(30, true);
      dailyFeedbackEl.style.color = '#4ade80';
      dailyFeedbackEl.innerHTML = `Incroyable ! Le parfum du jour était <strong>${dailyTarget.name}</strong> (+${gain} pts).`;
      dailyTriesLeft = 0;
      dailyGuessBtn.disabled = true;
    } else if (dailyTriesLeft <= 0) {
      addScore(0, false);
      dailyFeedbackEl.style.color = '#f87171';
      dailyFeedbackEl.innerHTML = `Dommage ! Le parfum du jour était <strong>${dailyTarget.name}</strong> (${dailyTarget.brand}).`;
      dailyGuessBtn.disabled = true;
    } else if (dailyTriesLeft === 2) {
      const hintNote = getNotesArray(dailyTarget)[0] || '';
      dailyFeedbackEl.style.color = '#facc15';
      dailyFeedbackEl.innerHTML = `Indice bonus : le parfum du jour contient la note <strong>${hintNote}</strong>.`;
    } else {
      dailyFeedbackEl.style.color = '#facc15';
      dailyFeedbackEl.textContent = 'Continue, utilise les pastilles vertes/rouges pour déduire !';
    }
  });
})();

// --- COMPTEUR DE VISITES (1 fois par session / page) ---
(async function trackVisit() {
  if (typeof supabaseClient === 'undefined' || !supabaseClient) return;
  const page = window.location.pathname.split('/').pop() || 'index.html';
  if (page === 'admin.html') return; // Ne compte pas tes propres visites admin

  const key = 'ap_visited_' + page;
  if (sessionStorage.getItem(key)) return;
  sessionStorage.setItem(key, '1');

  await supabaseClient.from('site_visits').insert([{ page }]);
})();