// A standalone mock "backend" for NikTro.
// Everything is stored in the browser's localStorage. Every exported function
// returns a Promise resolving to { data: ... } — same shape a real axios call
// would return — so the rest of the app (pages, contexts) doesn't need to know
// the difference.

import { seedProducts, seedAdmin } from '../data/seedData';

const DELAY = 250; // simulated network latency, ms
const DELIVERY_FEE = 300;
const FREE_DELIVERY_THRESHOLD = 5000;
const COUPONS = { SAVE10: 0.1 };

const wait = (ms = DELAY) => new Promise((res) => setTimeout(res, ms));

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const uid = (prefix) => `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

const normalizeImagePath = (image) => {
  if (typeof image !== 'string') return image;
  return image.replace(/^(?:\.\/|\/)?/, '/');
};

const normalizeProductImages = (products) => products.map((product) => {
  if (typeof product.images === 'string') {
    return { ...product, images: [normalizeImagePath(product.images)] };
  }
  if (Array.isArray(product.images)) {
    const normalizedImages = product.images.map(normalizeImagePath);
    if (product.images.some((img, idx) => img !== normalizedImages[idx])) {
      return { ...product, images: normalizedImages };
    }
  }
  return product;
});

const getProductsRaw = () => normalizeProductImages(read('vm_products', []));
const setProductsRaw = (p) => write('vm_products', normalizeProductImages(p));

// ---- one-time seeding ----
function ensureSeeded() {
  const wasSeeded = localStorage.getItem('vm_seeded') === 'true';
  const existingProducts = getProductsRaw();
  const normalizedExisting = normalizeProductImages(existingProducts);

  if (!wasSeeded) {
    write('vm_products', normalizeProductImages(seedProducts));
    write('vm_users', [seedAdmin]);
    write('vm_orders', []);
    localStorage.setItem('vm_seeded', 'true');
  } else if (JSON.stringify(existingProducts) !== JSON.stringify(normalizedExisting)) {
    setProductsRaw(normalizedExisting);
  }
}
ensureSeeded();
const getUsersRaw = () => read('vm_users', []);
const setUsersRaw = (u) => write('vm_users', u);
const getOrdersRaw = () => read('vm_orders', []);
const setOrdersRaw = (o) => write('vm_orders', o);

function currentUser() {
  const token = localStorage.getItem('vm_token');
  if (!token) return null;
  const users = getUsersRaw();
  return users.find((u) => u._id === token) || null;
}

function requireUser() {
  const user = currentUser();
  if (!user) {
    const err = new Error('Not authorized, no token provided');
    err.response = { data: { message: 'Not authorized, no token provided' }, status: 401 };
    throw err;
  }
  return user;
}

function requireAdmin() {
  const user = requireUser();
  if (user.role !== 'admin') {
    const err = new Error('Admin access required');
    err.response = { data: { message: 'Admin access required' }, status: 403 };
    throw err;
  }
  return user;
}

function fail(message, status = 400) {
  const err = new Error(message);
  err.response = { data: { message }, status };
  throw err;
}

function sanitizeUser(u) {
  const { password, ...safe } = u;
  return safe;
}

// ---------------- Auth ----------------

export async function registerUser({ name, email, password }) {
  await wait();
  if (!name || !email || !password) fail('Name, email, and password are all required');
  const users = getUsersRaw();
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    fail('An account with that email already exists');
  }
  const user = { _id: uid('u'), name, email: email.toLowerCase(), password, role: 'customer', phone: '', address: '', wishlist: [] };
  users.push(user);
  setUsersRaw(users);
  return { data: { user: sanitizeUser(user), token: user._id } };
}

export async function loginUser({ email, password }) {
  await wait();
  const users = getUsersRaw();
  const user = users.find((u) => u.email.toLowerCase() === (email || '').toLowerCase() && u.password === password);
  if (!user) fail('Invalid email or password', 401);
  return { data: { user: sanitizeUser(user), token: user._id } };
}

export async function getMe() {
  await wait();
  const user = requireUser();
  return { data: sanitizeUser(user) };
}

export async function updateMe(patch) {
  await wait();
  const user = requireUser();
  const users = getUsersRaw();
  const idx = users.findIndex((u) => u._id === user._id);
  users[idx] = { ...users[idx], ...patch };
  setUsersRaw(users);
  return { data: sanitizeUser(users[idx]) };
}

export async function forgotPassword(email) {
  await wait();
  return { data: { message: 'a reset link has been sent. Please check your email.' } };
}

export async function resetPassword(token, password) {
  await wait();
  fail('Log in with your existing password.', 400);
}

// ---------------- Products ----------------

export async function fetchProducts(params = {}) {
  await wait();
  const { search, category, sort, page = 1, limit = 20 } = params;
  let list = getProductsRaw();

  if (search) {
    const q = search.toLowerCase();
    list = list.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }
  if (category && category !== 'All') {
    list = list.filter((p) => p.category === category);
  }
  if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
  if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);

  const total = list.length;
  const start = (Number(page) - 1) * Number(limit);
  const paged = list.slice(start, start + Number(limit));

  return { data: { products: paged, total, page: Number(page), pages: Math.ceil(total / Number(limit)) } };
}

export async function fetchProductById(id) {
  await wait();
  const products = getProductsRaw();
  const product = products.find((p) => p._id === id);
  if (!product) fail('Product not found', 404);
  const related = products.filter((p) => p.category === product.category && p._id !== product._id).slice(0, 4);
  return { data: { product, related } };
}

export async function createProduct(payload) {
  await wait();
  requireAdmin();
  const products = getProductsRaw();
  const product = {
    _id: uid('p'),
    rating: 0,
    numReviews: 0,
    reviews: [],
    images: [],
    specs: [],
    oldPrice: null,
    badge: null,
    ...payload,
  };
  products.push(product);
  setProductsRaw(products);
  return { data: product };
}

export async function updateProduct(id, patch) {
  await wait();
  requireAdmin();
  const products = getProductsRaw();
  const idx = products.findIndex((p) => p._id === id);
  if (idx === -1) fail('Product not found', 404);
  products[idx] = { ...products[idx], ...patch };
  setProductsRaw(products);
  return { data: products[idx] };
}

export async function deleteProduct(id) {
  await wait();
  requireAdmin();
  const products = getProductsRaw();
  const next = products.filter((p) => p._id !== id);
  if (next.length === products.length) fail('Product not found', 404);
  setProductsRaw(next);
  return { data: { message: 'Product removed' } };
}

export async function addReview(id, { rating, comment }) {
  await wait();
  const user = requireUser();
  const products = getProductsRaw();
  const idx = products.findIndex((p) => p._id === id);
  if (idx === -1) fail('Product not found', 404);
  const product = products[idx];
  if (product.reviews.some((r) => r.name === user.name)) {
    fail('You have already reviewed this product');
  }
  product.reviews.push({ _id: uid('r'), name: user.name, rating: Number(rating), comment });
  const total = product.reviews.reduce((s, r) => s + r.rating, 0);
  product.rating = Number((total / product.reviews.length).toFixed(1));
  product.numReviews = product.reviews.length;
  products[idx] = product;
  setProductsRaw(products);
  return { data: { message: 'Review added', reviews: product.reviews, rating: product.rating } };
}

export async function toggleWishlist(id) {
  await wait();
  const user = requireUser();
  const users = getUsersRaw();
  const idx = users.findIndex((u) => u._id === user._id);
  const wishlist = users[idx].wishlist || [];
  const wIdx = wishlist.indexOf(id);
  if (wIdx >= 0) wishlist.splice(wIdx, 1);
  else wishlist.push(id);
  users[idx].wishlist = wishlist;
  setUsersRaw(users);
  return { data: { wishlist } };
}

export async function fetchWishlist() {
  await wait();
  const user = requireUser();
  const products = getProductsRaw();
  const items = products.filter((p) => (user.wishlist || []).includes(p._id));
  return { data: items };
}

// ---------------- Orders ----------------

export async function createOrder({ items, shippingAddress, paymentMethod, couponCode }) {
  await wait(400);
  const user = requireUser();
  if (!items || items.length === 0) fail('No order items provided');

  const products = getProductsRaw();
  const orderItems = [];
  let itemsPrice = 0;

  for (const item of items) {
    const product = products.find((p) => p._id === item.product);
    if (!product) fail(`Product ${item.product} not found`, 404);
    if (product.stock < item.qty) fail(`${product.name} has only ${product.stock} units in stock`);
    orderItems.push({ product: product._id, name: product.name, price: product.price, qty: item.qty, image: product.images?.[0] });
    itemsPrice += product.price * item.qty;
  }

  let discount = 0;
  if (couponCode && COUPONS[couponCode.toUpperCase()]) {
    discount = Math.round(itemsPrice * COUPONS[couponCode.toUpperCase()]);
  }
  const shippingPrice = itemsPrice >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const totalPrice = itemsPrice - discount + shippingPrice;

  const order = {
    _id: uid('VM').toUpperCase(),
    user: user._id,
    items: orderItems,
    shippingAddress,
    paymentMethod: paymentMethod || 'mpesa',
    couponCode: couponCode || null,
    itemsPrice,
    discount,
    shippingPrice,
    totalPrice,
    status: 'Processing',
    createdAt: new Date().toISOString(),
  };

  const orders = getOrdersRaw();
  orders.unshift(order);
  setOrdersRaw(orders);

  // Reduce stock
  const updatedProducts = products.map((p) => {
    const item = orderItems.find((i) => i.product === p._id);
    return item ? { ...p, stock: Math.max(0, p.stock - item.qty) } : p;
  });
  setProductsRaw(updatedProducts);

  return { data: order };
}

export async function fetchMyOrders() {
  await wait();
  const user = requireUser();
  const orders = getOrdersRaw().filter((o) => o.user === user._id);
  return { data: orders };
}

export async function fetchOrderById(id) {
  await wait();
  const user = requireUser();
  const order = getOrdersRaw().find((o) => o._id === id);
  if (!order) fail('Order not found', 404);
  if (order.user !== user._id && user.role !== 'admin') fail('Not authorized to view this order', 403);
  return { data: order };
}

export async function fetchAllOrders() {
  await wait();
  requireAdmin();
  const orders = getOrdersRaw();
  const users = getUsersRaw();
  const withUser = orders.map((o) => ({ ...o, user: sanitizeUser(users.find((u) => u._id === o.user) || {}) }));
  return { data: withUser };
}

export async function updateOrderStatus(id, status) {
  await wait();
  requireAdmin();
  const orders = getOrdersRaw();
  const idx = orders.findIndex((o) => o._id === id);
  if (idx === -1) fail('Order not found', 404);
  orders[idx].status = status;
  if (status === 'Delivered') orders[idx].deliveredAt = new Date().toISOString();
  setOrdersRaw(orders);
  return { data: orders[idx] };
}

// ---------------- Admin: users ----------------

export async function fetchUsers() {
  await wait();
  requireAdmin();
  return { data: getUsersRaw().map(sanitizeUser) };
}

export async function deleteUser(id) {
  await wait();
  requireAdmin();
  const users = getUsersRaw();
  const target = users.find((u) => u._id === id);
  if (!target) fail('User not found', 404);
  if (target.role === 'admin') fail('Cannot delete an admin account', 400);
  setUsersRaw(users.filter((u) => u._id !== id));
  return { data: { message: 'User removed' } };
}

export async function updateUserRole(id, role) {
  await wait();
  requireAdmin();
  if (!['customer', 'admin'].includes(role)) fail('Role must be either "customer" or "admin"');
  const users = getUsersRaw();
  const idx = users.findIndex((u) => u._id === id);
  if (idx === -1) fail('User not found', 404);
  users[idx].role = role;
  setUsersRaw(users);
  return { data: sanitizeUser(users[idx]) };
}
