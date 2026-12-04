const categories = [
  { id: 'cat-dry', name: 'Cat Dry Food', emoji: '🐈', kind: 'cat' },
  { id: 'cat-wet', name: 'Cat Wet Food', emoji: '🐟', kind: 'cat' },
  { id: 'cat-treats', name: 'Cat Treats', emoji: '🧶', kind: 'cat' },
  { id: 'dog-dry', name: 'Dog Dry Food', emoji: '🐕', kind: 'dog' },
  { id: 'dog-wet', name: 'Dog Wet Food', emoji: '🥣', kind: 'dog' },
  { id: 'dog-treats', name: 'Dog Treats', emoji: '🦴', kind: 'dog' },
  { id: 'small-pet', name: 'Small Pet & Bird', emoji: '🐦', kind: 'small' },
  { id: 'care', name: 'Care & Essentials', emoji: '🐾', kind: 'care' },
];

const imageSets = {
  cat: [
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Friskies_cat%27s_petfood_with_salmon_IMG_20170725.jpg/500px-Friskies_cat%27s_petfood_with_salmon_IMG_20170725.jpg',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Gastrointestinal_Haiball_cat_dry_food_%28Royal_Canin%29.jpg/500px-Gastrointestinal_Haiball_cat_dry_food_%28Royal_Canin%29.jpg',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Aozi_Cat_Food.jpg/500px-Aozi_Cat_Food.jpg',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Easy_opening_for_pouch.jpg/500px-Easy_opening_for_pouch.jpg',
    'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=600&q=80',
  ],
  dog: [
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/8kg_Beneful_Original_Dog_Food_Bag_%2833239682124%29.jpg/500px-8kg_Beneful_Original_Dog_Food_Bag_%2833239682124%29.jpg',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Dog_Food_%281%29.jpg/500px-Dog_Food_%281%29.jpg',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/A_Bowl_Of_Doggie_Bone_%2818272371%29.jpeg/500px-A_Bowl_Of_Doggie_Bone_%2818272371%29.jpeg',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/2022-03-07_Hundewurst_der_Landmetzgerei_Schmall_im_Tegut_Tauberbischofsheim.jpg/500px-2022-03-07_Hundewurst_der_Landmetzgerei_Schmall_im_Tegut_Tauberbischofsheim.jpg',
    'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=600&q=80',
  ],
  small: [
    'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1591561582301-7ce6588cc286?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=600&q=80',
  ],
  care: [
    'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1582798358481-d199fb7347bb?auto=format&fit=crop&w=600&q=80',
  ],
};

const productWords = {
  'cat-dry': { names: ['Salmon & brown rice', 'Indoor chicken blend', 'Sensitive tummy turkey', 'Ocean fish recipe', 'Kitten growth formula'], sizes: ['1 kg', '2 kg', '4 kg', '1.5 kg', '3 kg'] },
  'cat-wet': { names: ['Tuna in jelly', 'Chicken pâté', 'Salmon dinner', 'Whitefish chunks', 'Turkey gravy meal'], sizes: ['85 g', '156 g', '85 g', '2 × 85 g', '156 g'] },
  'cat-treats': { names: ['Crunchy salmon bites', 'Creamy chicken lick', 'Catnip pillow treats', 'Freeze-dried tuna', 'Dental chicken sticks'], sizes: ['60 g', '4 × 14 g', '40 g', '30 g', '50 g'] },
  'dog-dry': { names: ['Lamb & rice recipe', 'Adult chicken meal', 'Puppy growth blend', 'Beef & garden veg', 'Sensitive salmon recipe'], sizes: ['2 kg', '4 kg', '2 kg', '3 kg', '5 kg'] },
  'dog-wet': { names: ['Beef stew dinner', 'Chicken in gravy', 'Lamb & veg loaf', 'Turkey casserole', 'Salmon supper'], sizes: ['400 g', '400 g', '800 g', '400 g', '400 g'] },
  'dog-treats': { names: ['Soft chicken training bites', 'Peanut butter biscuits', 'Dental chew sticks', 'Beef jerky strips', 'Baked pumpkin cookies'], sizes: ['100 g', '150 g', '7 sticks', '90 g', '120 g'] },
  'small-pet': { names: ['Garden seed mix', 'Timothy hay bundle', 'Premium parakeet blend', 'Rabbit meadow pellets', 'Hamster harvest mix'], sizes: ['500 g', '500 g', '1 kg', '1 kg', '500 g'] },
  care: { names: ['Gentle daily shampoo', 'Soft grooming brush', 'Comfy feeding bowl', 'Natural litter freshener', 'Everyday chew toy'], sizes: ['250 ml', 'One size', 'Medium', '500 g', 'One size'] },
};

const brands = ['Paw & Co.', 'GoodPup', 'Whisker Kitchen', 'Little Meadow', 'Happy Bowl'];
const products = categories.flatMap((category, categoryIndex) => {
  const data = productWords[category.id];
  return Array.from({ length: 25 }, (_, index) => {
    const variant = index + 1;
    const imageSet = imageSets[category.kind];
    return {
      id: `${category.id}-${String(variant).padStart(2, '0')}`,
      categoryId: category.id,
      category: category.name,
      name: `${data.names[index % data.names.length]}${variant > data.names.length ? ` No. ${variant}` : ''}`,
      size: data.sizes[index % data.sizes.length],
      brand: brands[(index + categoryIndex) % brands.length],
      price: 4500 + ((categoryIndex * 1700 + index * 2350) % 38700),
      image: imageSet[(index + categoryIndex) % imageSet.length],
      badge: index % 7 === 0 ? 'Bestseller' : '',
      rating: (4.6 + ((index + categoryIndex) % 4) / 10).toFixed(1),
    };
  });
});

const money = (amount) => `${Number(amount).toLocaleString('en-US')} Ks`;
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.error(`Unable to read ${key} from browser storage`, error);
    return fallback;
  }
};
const saveStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Unable to save ${key} to browser storage`, error);
    showToast('Could not save your changes in this browser.');
  }
};

let state = {
  category: 'all',
  search: '',
  sort: 'featured',
  visible: 12,
  cart: readStorage('paw-pantry-cart', []),
  favorites: readStorage('paw-pantry-favorites', []),
};

const grid = document.querySelector('#product-grid');
const toast = document.querySelector('#toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function renderCategories() {
  const buttons = [{ id: 'all', name: 'All Products', emoji: '✳' }, ...categories];
  document.querySelector('#category-list').innerHTML = buttons.map((category) => `
    <button class="category-chip ${state.category === category.id ? 'active' : ''}" data-category="${category.id}">
      <span class="cat-emoji">${category.emoji}</span>${category.name}
    </button>`).join('');
}

function visibleProducts() {
  let list = products.filter((product) => {
    const matchesCategory = state.category === 'all' || product.categoryId === state.category;
    const term = state.search.trim().toLowerCase();
    const matchesSearch = !term || `${product.name} ${product.category} ${product.brand} ${product.size}`.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });
  if (state.sort === 'price-low') list = list.sort((a, b) => a.price - b.price);
  if (state.sort === 'price-high') list = list.sort((a, b) => b.price - a.price);
  if (state.sort === 'name') list = list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function renderProducts() {
  const list = visibleProducts();
  document.querySelector('#active-category-label').textContent = state.category === 'all'
    ? 'All Products'
    : categories.find((category) => category.id === state.category)?.name || 'All Products';
  document.querySelector('#result-count').textContent = `${list.length} little reasons to wag`;
  grid.innerHTML = list.length ? list.slice(0, state.visible).map((product) => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <button class="favorite-button ${state.favorites.includes(product.id) ? 'is-favorite' : ''}" data-favorite="${product.id}" aria-label="Add ${escapeHtml(product.name)} to favorites">${state.favorites.includes(product.id) ? '♥' : '♡'}</button>
      </div>
      <div class="product-info">
        <span class="product-category">${escapeHtml(product.brand)} · ${escapeHtml(product.size)}</span>
        <h3 class="product-name">${escapeHtml(product.name)}</h3>
        <div class="product-bottom">
          <span class="product-price">${money(product.price)}<small class="product-rating">★ ${product.rating}</small></span>
          <button class="add-button" data-add="${product.id}" aria-label="Add ${escapeHtml(product.name)} to cart">+</button>
        </div>
      </div>
    </article>`).join('') : '<div class="empty-products">Nothing in the pantry matches that search. Try another name.</div>';
  const more = document.querySelector('#load-more');
  more.classList.toggle('hidden', state.visible >= list.length || list.length === 0);
  document.querySelector('#cart-count').textContent = state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function setCategory(id) {
  state.category = id;
  state.visible = 12;
  renderCategories();
  renderProducts();
}

function openOverlay(content, className = '') {
  const root = document.querySelector('#overlay-root');
  root.innerHTML = `<div class="overlay ${className}" data-overlay><section class="drawer" role="dialog" aria-modal="true">${content}</section></div>`;
  root.querySelector('[data-overlay]').addEventListener('click', (event) => {
    if (event.target.matches('[data-overlay]') || event.target.closest('[data-close]')) root.innerHTML = '';
  });
}

function cartTotals() {
  const subtotal = state.cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  return { subtotal, delivery: subtotal === 0 || subtotal >= 50000 ? 0 : 2500, total: subtotal + (subtotal === 0 || subtotal >= 50000 ? 0 : 2500) };
}

function addToCart(id) {
  const item = state.cart.find((line) => line.id === id);
  if (item) item.quantity += 1;
  else state.cart.push({ id, quantity: 1 });
  saveStorage('paw-pantry-cart', state.cart);
  renderProducts();
  showToast('Added to your little shopping bag.');
}

function renderCart() {
  if (!state.cart.length) {
    openOverlay(`<div class="dialog-head"><h2>Your basket</h2><button class="close-button" data-close aria-label="Close">×</button></div><div class="cart-empty"><strong>It’s a little empty in here.</strong>Your best friend’s next favorite is waiting for you.</div><button class="primary-button full-button" data-close>Keep browsing <span>↗</span></button>`);
    return;
  }
  const lines = state.cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    if (!product) return '';
    return `<div class="cart-line">
      <img src="${product.image}" alt="" />
      <div><div class="cart-line-name">${escapeHtml(product.name)}</div><div class="cart-line-price">${money(product.price)}</div>
        <div class="quantity-control"><button data-quantity="${product.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button data-quantity="${product.id}" data-change="1" aria-label="Increase quantity">+</button></div>
      </div><button class="cart-remove" data-remove="${product.id}">Remove</button>
    </div>`;
  }).join('');
  const totals = cartTotals();
  openOverlay(`<div class="dialog-head"><h2>Your basket <span style="color:#899187;font-size:13px;font-weight:400">(${state.cart.reduce((sum, item) => sum + item.quantity, 0)})</span></h2><button class="close-button" data-close aria-label="Close">×</button></div>
    ${lines}<div class="cart-summary"><div class="summary-row"><span>Subtotal</span><span>${money(totals.subtotal)}</span></div><div class="summary-row"><span>Delivery</span><span>${totals.delivery ? money(totals.delivery) : 'Free'}</span></div><div class="summary-row total"><span>Total</span><span>${money(totals.total)}</span></div></div>
    <button class="primary-button full-button" type="button" disabled>Checkout coming soon</button><p class="cod-note">Orders will be enabled after the database is connected.</p>`);
}

document.querySelector('#category-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (button) setCategory(button.dataset.category);
});
grid.addEventListener('click', (event) => {
  const add = event.target.closest('[data-add]');
  const favorite = event.target.closest('[data-favorite]');
  if (add) addToCart(add.dataset.add);
  if (favorite) {
    const id = favorite.dataset.favorite;
    state.favorites = state.favorites.includes(id) ? state.favorites.filter((entry) => entry !== id) : [...state.favorites, id];
    saveStorage('paw-pantry-favorites', state.favorites);
    renderProducts();
  }
});
document.querySelector('#search-input').addEventListener('input', (event) => { state.search = event.target.value; state.visible = 12; renderProducts(); });
document.querySelector('#sort-select').addEventListener('change', (event) => { state.sort = event.target.value; renderProducts(); });
document.querySelector('#load-more').addEventListener('click', () => { state.visible += 12; renderProducts(); });
document.querySelector('#shop-now').addEventListener('click', () => document.querySelector('#shop').scrollIntoView({ behavior: 'smooth' }));
document.querySelector('#cart-open').addEventListener('click', renderCart);
document.querySelector('#overlay-root').addEventListener('click', (event) => {
  const quantity = event.target.closest('[data-quantity]');
  if (quantity) {
    const item = state.cart.find((entry) => entry.id === quantity.dataset.quantity);
    if (item) {
      item.quantity += Number(quantity.dataset.change);
      if (item.quantity <= 0) state.cart = state.cart.filter((entry) => entry.id !== item.id);
      saveStorage('paw-pantry-cart', state.cart);
      renderProducts();
      renderCart();
    }
  }
  const remove = event.target.closest('[data-remove]');
  if (remove) {
    state.cart = state.cart.filter((entry) => entry.id !== remove.dataset.remove);
    saveStorage('paw-pantry-cart', state.cart);
    renderProducts();
    renderCart();
  }
});
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    document.querySelector('#search-input').focus();
  }
  if (event.key === 'Escape') document.querySelector('#overlay-root').innerHTML = '';
});

renderCategories();
renderProducts();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch((error) => console.error('Service worker registration failed', error));
  });
}
