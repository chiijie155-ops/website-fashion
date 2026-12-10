const seedProducts = [
  { id: "linen-shirt", name: "Kemeja Linen Selene", category: "Atasan", price: 429000, oldPrice: 549000, badge: "-22%", rating: "4.9", reviews: 128, colors: ["#eee8df", "#c7a68b", "#38413a"], images: ["photo-1598554747436-c9293d6a588f", "photo-1598033129183-c4f50c736f10", "photo-1620012253295-c15a3e6ee3f5"], stock: { XS: 5, S: 8, M: 0, L: 3, XL: 2 }, description: "Siluet rileks dengan linen bernapas yang terasa ringan dari pagi hingga senja." },
  { id: "column-dress", name: "The Column Dress", category: "Dress", price: 689000, oldPrice: 0, badge: "NEW", rating: "4.8", reviews: 86, colors: ["#242522", "#d9c7b5", "#a05d48"], images: ["photo-1539008835657-9e8e9680c956", "photo-1595777457583-95e059d581b8", "photo-1566174053879-31528523f8ae"], stock: { XS: 2, S: 6, M: 8, L: 4, XL: 0 }, description: "Gaun berpotongan lurus yang mengikuti gerak tanpa kehilangan bentuk." },
  { id: "soft-knit", name: "Soft Knit Cardigan", category: "Outerwear", price: 579000, oldPrice: 0, badge: "BESTSELLER", rating: "4.9", reviews: 214, colors: ["#d9c8b3", "#9d9a8b", "#373632"], images: ["photo-1576566588028-4147f3842f27", "photo-1618354691373-d851c5c3a990", "photo-1620799140408-edc6dcb6d633"], stock: { XS: 4, S: 6, M: 5, L: 2, XL: 1 }, description: "Rajutan lembut bertekstur dengan lapisan yang hangat dan ringan." },
  { id: "tailored-trouser", name: "Everyday Tailored Trouser", category: "Bawahan", price: 625000, oldPrice: 750000, badge: "-17%", rating: "4.7", reviews: 93, colors: ["#555349", "#b9a990", "#252522"], images: ["photo-1506629905607-d9c36c0f1d74", "photo-1594633312681-425c7b97ccd1", "photo-1509551388413-e18d0ac5d495"], stock: { XS: 1, S: 5, M: 6, L: 3, XL: 0 }, description: "Celana tailored modern dengan jatuh kain yang indah dan pinggang nyaman." },
  { id: "sculptural-bag", name: "Sculptural Mini Tote", category: "Aksesori", price: 495000, oldPrice: 0, badge: "NEW", rating: "4.8", reviews: 51, colors: ["#b56b4f", "#e7dfd1", "#222321"], images: ["photo-1584917865442-de89df76afd3", "photo-1590874103328-eac38a683ce7", "photo-1548036328-c9fa89d128fa"], stock: { XS: 8, S: 8, M: 8, L: 8, XL: 8 }, description: "Tas mungil dengan detail lipit pahatan, pas untuk menemani hari yang aktif." },
  { id: "silk-cami", name: "Satin Bias Cami", category: "Atasan", price: 389000, oldPrice: 0, badge: "", rating: "4.6", reviews: 44, colors: ["#eee5d9", "#8e594b", "#252422"], images: ["photo-1564257577-1cb8b5f2b8cc", "photo-1551163943-3f6a855d1153", "photo-1566206091558-7f218b696731"], stock: { XS: 3, S: 3, M: 0, L: 0, XL: 1 }, description: "Satin lembut dengan potongan bias yang jatuh anggun pada tubuh." },
  { id: "linen-blazer", name: "The Linen Blazer", category: "Outerwear", price: 895000, oldPrice: 0, badge: "NEW", rating: "4.8", reviews: 35, colors: ["#cdbda8", "#353532", "#8b6c58"], images: ["photo-1591047139829-d91aecb6caea", "photo-1592878904946-b3cd8ae243d0", "photo-1598808503746-f34c53b9323e"], stock: { XS: 2, S: 4, M: 5, L: 3, XL: 1 }, description: "Blazer linen berstruktur ringan untuk tampilan rapi yang tetap santai." },
  { id: "wrap-skirt", name: "Sienna Wrap Skirt", category: "Bawahan", price: 479000, oldPrice: 0, badge: "", rating: "4.7", reviews: 62, colors: ["#a05d48", "#e7dfd1", "#34332f"], images: ["photo-1583496661160-fb5886a0aaaa", "photo-1582142306909-195724d33ffc", "photo-1591348278863-a8fb3887e2aa"], stock: { XS: 2, S: 5, M: 7, L: 2, XL: 0 }, description: "Rok lilit dengan detail ikat samping dan gerak yang ringan." },
  { id: "trench-coat", name: "Sunday Trench Coat", category: "Outerwear", price: 1190000, oldPrice: 1390000, badge: "-14%", rating: "4.9", reviews: 48, colors: ["#c3ad93", "#4b4942"], images: ["photo-1548126032-079a0fb0099d", "photo-1548624149-f32394e4f7d8", "photo-1591369822096-ffd140ec948f"], stock: { XS: 1, S: 3, M: 3, L: 2, XL: 1 }, description: "Trench coat klasik dengan siluet lembut dan detail yang tak lekang waktu." },
  { id: "denim-straight", name: "Everyday Straight Denim", category: "Bawahan", price: 559000, oldPrice: 0, badge: "BESTSELLER", rating: "4.8", reviews: 117, colors: ["#53697a", "#252f39"], images: ["photo-1541099649105-f69ad21f3246", "photo-1542272604-787c3835535d", "photo-1483985988355-763728e1935b"], stock: { XS: 3, S: 6, M: 7, L: 4, XL: 2 }, description: "Denim straight-leg dengan bahan lembut dan potongan yang mudah dipadukan." },
  { id: "silk-midi", name: "Mira Silk Midi Dress", category: "Dress", price: 769000, oldPrice: 0, badge: "NEW", rating: "4.9", reviews: 29, colors: ["#e6d9cd", "#624c48", "#292927"], images: ["photo-1509631179647-0177331693ae", "photo-1515372039744-b8f02a3ae446", "photo-1515886657613-9f3515b0c78f"], stock: { XS: 2, S: 4, M: 4, L: 2, XL: 1 }, description: "Dress midi satin dengan kilau halus dan potongan bias yang anggun." },
  { id: "weekend-scarf", name: "Weekend Silk Scarf", category: "Aksesori", price: 259000, oldPrice: 0, badge: "", rating: "4.6", reviews: 33, colors: ["#a05d48", "#e8d9c5", "#454c43"], images: ["photo-1601924994987-69e26d50dc26", "photo-1590736969955-71cc94901144", "photo-1606760227091-3dd870d97f1d"], stock: { XS: 9, S: 9, M: 9, L: 9, XL: 9 }, description: "Syal sutra multifungsi dengan motif artistik untuk sentuhan akhir." },
  { id: "leather-loafer", name: "Soft Leather Loafer", category: "Aksesori", price: 729000, oldPrice: 0, badge: "NEW", rating: "4.7", reviews: 41, colors: ["#54392f", "#222321"], images: ["photo-1543163521-1bf539c55dd2", "photo-1542291026-7eec264c27ff", "photo-1600185365483-26d7a4cc7519"], stock: { XS: 1, S: 3, M: 5, L: 4, XL: 2 }, description: "Loafer kulit berprofil ringan dengan bantalan empuk untuk sepanjang hari." },
  { id: "court-sneaker", name: "Court Minimal Sneaker", category: "Sepatu", price: 689000, oldPrice: 0, badge: "NEW", rating: "4.8", reviews: 52, colors: ["#f0eee8", "#353532"], images: ["photo-1552346154-21d32810aba3"], sizes: ["38", "39", "40", "41", "42"], stock: { "38": 2, "39": 4, "40": 6, "41": 4, "42": 2 }, description: "Sneaker kulit berdesain bersih dengan bantalan empuk untuk langkah sehari-hari." },
  { id: "knit-runner", name: "Cloud Knit Runner", category: "Sepatu", price: 759000, oldPrice: 0, badge: "BESTSELLER", rating: "4.9", reviews: 87, colors: ["#e8e4dc", "#6e716c"], images: ["photo-1514989940723-e8e51635b782"], sizes: ["38", "39", "40", "41", "42"], stock: { "38": 1, "39": 3, "40": 5, "41": 3, "42": 1 }, description: "Runner ringan dengan rajutan breathable dan sol fleksibel." },
  { id: "retro-sneaker", name: "Retro Suede Low", category: "Sepatu", price: 829000, oldPrice: 899000, badge: "-8%", rating: "4.7", reviews: 43, colors: ["#a97858", "#ddd5c8"], images: ["photo-1608231387042-66d1773070a5"], sizes: ["38", "39", "40", "41", "42"], stock: { "38": 2, "39": 2, "40": 4, "41": 5, "42": 2 }, description: "Sneaker suede bernuansa retro dengan detail warna yang mudah dipadukan." },
  { id: "form-watch", name: "Form Stainless Watch", category: "Jam Tangan", price: 1250000, oldPrice: 0, badge: "NEW", rating: "4.9", reviews: 38, colors: ["#c4b8a5", "#292927"], images: ["photo-1523275335684-37898b6baf30"], sizes: ["One Size"], stock: { "One Size": 7 }, description: "Jam tangan minimalis dengan dial bersih dan tali stainless steel." },
  { id: "petite-watch", name: "Petite Gold Watch", category: "Jam Tangan", price: 1390000, oldPrice: 0, badge: "", rating: "4.8", reviews: 31, colors: ["#c59b5d", "#bcbab2"], images: ["photo-1524592094714-0f0654e20314"], sizes: ["One Size"], stock: { "One Size": 4 }, description: "Jam tangan mungil dengan sentuhan champagne gold dan siluet klasik." },
  { id: "field-watch", name: "Field Watch No. 02", category: "Jam Tangan", price: 1090000, oldPrice: 0, badge: "BESTSELLER", rating: "4.7", reviews: 26, colors: ["#3c463e", "#6b5143"], images: ["photo-1547996160-81dfa63595aa"], sizes: ["One Size"], stock: { "One Size": 5 }, description: "Jam tangan sehari-hari dengan detail fungsional dan strap yang nyaman." },
  { id: "relaxed-chino", name: "Relaxed Chino Trousers", category: "Celana", price: 589000, oldPrice: 0, badge: "", rating: "4.8", reviews: 63, colors: ["#c8b79e", "#45443d"], images: ["photo-1624378439575-d8705ad7ae80"], stock: { XS: 2, S: 5, M: 7, L: 4, XL: 2 }, description: "Celana chino berpotongan relaxed dengan bahan katun yang nyaman." },
  { id: "pleated-trouser", name: "Studio Pleated Trouser", category: "Celana", price: 649000, oldPrice: 0, badge: "NEW", rating: "4.8", reviews: 35, colors: ["#383733", "#b5a68f"], images: ["photo-1584865288642-42078afe6942"], stock: { XS: 1, S: 4, M: 6, L: 3, XL: 1 }, description: "Celana pleats dengan garis tailored dan pinggang yang nyaman." },
  { id: "wide-leg-pant", name: "Wide-Leg Studio Pant", category: "Celana", price: 619000, oldPrice: 0, badge: "", rating: "4.7", reviews: 48, colors: ["#b8a58d", "#292927"], images: ["photo-1560243563-062bfc001d68"], stock: { XS: 2, S: 3, M: 5, L: 4, XL: 2 }, description: "Celana wide-leg jatuh dengan indah untuk siluet yang santai dan modern." },
  { id: "tailored-pant", name: "Everyday Tailored Pant", category: "Celana", price: 699000, oldPrice: 0, badge: "BESTSELLER", rating: "4.9", reviews: 74, colors: ["#34332f", "#d0c2ae"], images: ["photo-1552902865-b72c031ac5ea"], stock: { XS: 1, S: 4, M: 6, L: 4, XL: 1 }, description: "Celana tailored serbaguna dengan detail lipit dan potongan yang rapi." },
];
const productImagePool = [...new Set([
  "photo-1515886657613-9f3515b0c78f", "photo-1551232864-3f0890e580d9", "photo-1551163943-3f6a855d1153",
  "photo-1583743814966-8936f37f4678", "photo-1525507119028-ed4c629a60a3", "photo-1515372039744-b8f02a3ae446",
  "photo-1539109136881-3be0616acf4b", "photo-1485230895905-ec40ba36b9bc", "photo-1509631179647-0177331693ae",
  "photo-1601924994987-69e26d50dc26", "photo-1543163521-1bf539c55dd2", "photo-1591369822096-ffd140ec948f",
  "photo-1566206091558-7f218b696731", "photo-1598033129183-c4f50c736f10", "photo-1576566588028-4147f3842f27",
  "photo-1620799140408-edc6dcb6d633", "photo-1598808503746-f34c53b9323e", "photo-1600185365483-26d7a4cc7519",
  "photo-1506629905607-d9c36c0f1d74", "photo-1551163943-3f6a855d1153",
  "photo-1551232864-3f0890e580d9", "photo-1583743814966-8936f37f4678",
  "photo-1525507119028-ed4c629a60a3", "photo-1551488831-00ddcb6c6bd3",
  "photo-1515886657613-9f3515b0c78f", "photo-1584917865442-de89df76afd3",
  "photo-1503342217505-b0a15ec3261c", "photo-1523398002811-999ca8dec234",
  "photo-1521572163474-6864f9cf17ab", "photo-1551028719-00167b16eac5",
  "photo-1539533018447-63fcce2678e3", "photo-1556821840-3a63f95609a7",
  "photo-1544441893-675973e31985", "photo-1543076447-215ad9ba6923",
  "photo-1542060748-10c28b62716c", "photo-1548883354-7622d03aca27",
  "photo-1490481651871-ab68de25d43d", "photo-1509631179647-0177331693ae",
  "photo-1551232864-3f0890e580d9", "photo-1551488831-00ddcb6c6bd3",
  "photo-1583743814966-8936f37f4678", "photo-1548126032-079a0fb0099d",
  "photo-1583496661160-fb5886a0aaaa", "photo-1529139574466-a303027c1d8b",
  "photo-1506629905607-d9c36c0f1d74", "photo-1590874103328-eac38a683ce7"
])];
const reservedImageIds = new Set([
  "photo-1539109136881-3be0616acf4b",
  "photo-1485230895905-ec40ba36b9bc",
  "photo-1529139574466-a303027c1d8b",
  "photo-1503342217505-b0a15ec3261c",
  "photo-1523398002811-999ca8dec234",
  "photo-1521572163474-6864f9cf17ab"
]);
function isValidProduct(product) {
  const productSizes = Array.isArray(product?.sizes) ? product.sizes : ["XS", "S", "M", "L", "XL"];
  return product && typeof product.id === "string" && /^[a-z0-9-]+$/.test(product.id)
    && typeof product.name === "string" && product.name.length <= 60 && typeof product.category === "string"
    && ["Atasan", "Outerwear", "Bawahan", "Celana", "Dress", "Sepatu", "Jam Tangan", "Aksesori"].includes(product.category)
    && Number.isFinite(product.price) && product.price > 0 && Number.isFinite(product.oldPrice || 0)
    && Array.isArray(product.colors) && product.colors.every((color) => /^#[0-9a-f]{6}$/i.test(color))
    && typeof product.description === "string" && typeof product.badge === "string"
    && Array.isArray(product.images) && product.images.length
    && product.images.every((image) => typeof image === "string" && /^photo-[\w-]+$/.test(image))
    && product.stock && productSizes.length > 0 && productSizes.every((size) => typeof size === "string" && Number.isInteger(product.stock[size]) && product.stock[size] >= 0);
}
function isValidCatalog(catalog) {
  if (!Array.isArray(catalog) || !catalog.length || !catalog.every(isValidProduct)) return false;
  const ids = catalog.map((product) => product.id);
  const images = catalog.flatMap((product) => product.images);
  return new Set(ids).size === ids.length && new Set(images).size === images.length;
}
let products = seedProducts;
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}
const githubPagesDemo = window.location.hostname === "github.io"
  || window.location.hostname.endsWith(".github.io")
  || new URLSearchParams(window.location.search).get("demo") === "1";
const demoStoreKey = "njie-fashion-demo-store-v1";
const demoSessionKey = "njie-fashion-demo-session-v1";
const demoShippingPrices = { "Same-Day": 35000, Ekspres: 22000, Reguler: 12000 };

function demoFail(status, message) {
  const error = new Error(message);
  error.status = status;
  throw error;
}
function readDemoStore() {
  const serialized = localStorage.getItem(demoStoreKey);
  if (!serialized) return { products: JSON.parse(JSON.stringify(seedProducts)), orders: [], users: [] };
  try {
    const stored = JSON.parse(serialized);
    if (!stored || !Array.isArray(stored.products) || !Array.isArray(stored.orders) || !Array.isArray(stored.users)) {
      throw new Error("Bentuk data tidak valid.");
    }
    return stored;
  } catch (error) {
    console.error("Data demo lokal tidak dapat dibaca.", error);
    throw new Error("Data demo di browser rusak. Hapus data situs ini dari pengaturan browser untuk memulai ulang.");
  }
}
function saveDemoStore(store) {
  localStorage.setItem(demoStoreKey, JSON.stringify(store));
}
function demoPublicUser(user) {
  return { id: user.id, email: user.email, role: user.role };
}
function demoCurrentUser(store) {
  const serialized = localStorage.getItem(demoSessionKey);
  if (!serialized) return null;
  let session;
  try {
    session = JSON.parse(serialized);
  } catch (error) {
    console.error("Sesi demo lokal tidak dapat dibaca.", error);
    localStorage.removeItem(demoSessionKey);
    return null;
  }
  if (!session || session.expiresAt <= Date.now()) {
    localStorage.removeItem(demoSessionKey);
    return null;
  }
  return store.users.find((user) => user.id === session.userId) || null;
}
function demoRequireUser(store, role) {
  const user = demoCurrentUser(store);
  if (!user) demoFail(401, "Silakan masuk terlebih dahulu.");
  if (role && user.role !== role) {
    demoFail(403, role === "admin" ? "Akses khusus admin." : "Silakan masuk dengan akun pelanggan.");
  }
  return user;
}
function demoRandomHex(byteLength = 16) {
  return Array.from(window.crypto.getRandomValues(new Uint8Array(byteLength)), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function demoBytesToHex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function demoHexToBytes(hex) {
  return new Uint8Array(hex.match(/.{2}/g).map((part) => Number.parseInt(part, 16)));
}
async function demoPasswordHash(password, salt) {
  if (!window.crypto?.subtle) throw new Error("Mode demo memerlukan browser modern melalui HTTPS.");
  const key = await window.crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const digest = await window.crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: demoHexToBytes(salt), iterations: 120000, hash: "SHA-256" },
    key,
    256,
  );
  return demoBytesToHex(new Uint8Array(digest));
}
async function demoPasswordRecord(password) {
  const salt = demoRandomHex(16);
  return { salt, hash: await demoPasswordHash(password, salt) };
}
async function demoApiRequest(endpoint, options) {
  const method = options.method || "GET";
  const body = options.body || {};
  const store = readDemoStore();
  const pathname = endpoint.split("?")[0];

  if (method === "GET" && pathname === "/api/session") {
    const user = demoCurrentUser(store);
    return { user: user ? demoPublicUser(user) : null, adminSetupRequired: !store.users.some((candidate) => candidate.role === "admin") };
  }
  if (method === "GET" && pathname === "/api/catalog") return { products: store.products };
  if (method === "POST" && pathname === "/api/register") {
    if (typeof body.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)
      || body.email.length > 254 || typeof body.password !== "string"
      || body.password.length < 10 || body.password.length > 128) {
      demoFail(400, "Masukkan email valid dan sandi minimal 10 karakter.");
    }
    const email = body.email.trim().toLowerCase();
    if (store.users.some((user) => user.email === email)) demoFail(409, "Email sudah terdaftar. Silakan masuk atau gunakan email lain.");
    const user = {
      id: demoRandomHex(), email, role: "customer",
      ...await demoPasswordRecord(body.password), createdAt: new Date().toISOString(),
    };
    store.users.push(user);
    saveDemoStore(store);
    localStorage.setItem(demoSessionKey, JSON.stringify({ userId: user.id, expiresAt: Date.now() + 12 * 60 * 60 * 1000 }));
    return { user: demoPublicUser(user) };
  }
  if (method === "POST" && pathname === "/api/login") {
    if (typeof body.email !== "string" || typeof body.password !== "string" || !["customer", "admin"].includes(body.role)) {
      demoFail(400, "Email atau sandi tidak valid.");
    }
    const email = body.email.trim().toLowerCase();
    const user = store.users.find((candidate) => candidate.email === email);
    if (!user || user.role !== body.role || await demoPasswordHash(body.password, user.salt) !== user.hash) {
      demoFail(401, "Email, sandi, atau jenis akun tidak sesuai.");
    }
    localStorage.setItem(demoSessionKey, JSON.stringify({ userId: user.id, expiresAt: Date.now() + 12 * 60 * 60 * 1000 }));
    return { user: demoPublicUser(user) };
  }
  if (method === "POST" && pathname === "/api/logout") {
    localStorage.removeItem(demoSessionKey);
    return { ok: true };
  }
  if (method === "POST" && pathname === "/api/admin/setup") {
    if (store.users.some((candidate) => candidate.role === "admin")) demoFail(409, "Admin sudah disiapkan.");
    if (typeof body.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)
      || body.email.length > 254 || typeof body.password !== "string"
      || body.password.length < 14 || body.password.length > 128) {
      demoFail(400, "Gunakan email valid dan sandi admin minimal 14 karakter.");
    }
    const email = body.email.trim().toLowerCase();
    if (store.users.some((user) => user.email === email)) {
      demoFail(409, "Email tersebut sudah digunakan akun pelanggan. Gunakan email admin yang berbeda.");
    }
    const admin = {
      id: demoRandomHex(), email, role: "admin",
      ...await demoPasswordRecord(body.password), createdAt: new Date().toISOString(),
    };
    store.users.push(admin);
    saveDemoStore(store);
    localStorage.setItem(demoSessionKey, JSON.stringify({ userId: admin.id, expiresAt: Date.now() + 12 * 60 * 60 * 1000 }));
    return { user: demoPublicUser(admin) };
  }
  if (method === "GET" && pathname === "/api/orders") {
    const user = demoRequireUser(store, "customer");
    return { orders: store.orders.filter((order) => order.userId === user.id) };
  }
  if (method === "POST" && pathname === "/api/orders") {
    const user = demoRequireUser(store, "customer");
    if (!Array.isArray(body.items) || !body.items.length || body.items.length > 50 || !demoShippingPrices[body.shipping]) {
      demoFail(400, "Isi keranjang atau pilihan pengiriman tidak valid.");
    }
    const items = [];
    for (const requested of body.items) {
      const product = store.products.find((candidate) => candidate.id === requested.productId);
      if (!product || !Number.isInteger(requested.qty) || requested.qty < 1 || requested.qty > 50
        || typeof requested.size !== "string" || !Number.isInteger(product.stock[requested.size])
        || product.stock[requested.size] < requested.qty) {
        demoFail(409, "Stok berubah atau tidak mencukupi. Periksa kembali keranjang.");
      }
      items.push({
        productId: product.id, size: requested.size,
        color: typeof requested.color === "string" ? requested.color.slice(0, 40) : "Natural",
        qty: requested.qty, unitPrice: product.price,
      });
    }
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const discount = body.promo === "NJIE10" && subtotal >= 500000 ? Math.min(75000, Math.round(subtotal * 0.1)) : 0;
    const order = {
      id: `NJF-${Date.now()}-${demoRandomHex(2).toUpperCase()}`,
      userId: user.id, customer: user.email, status: "Diproses",
      payment: typeof body.payment === "string" ? body.payment.slice(0, 60) : "Belum dipilih",
      shipping: body.shipping, createdAt: new Date().toISOString(),
      total: subtotal - discount + demoShippingPrices[body.shipping], items,
    };
    for (const item of items) {
      store.products.find((product) => product.id === item.productId).stock[item.size] -= item.qty;
    }
    store.orders.unshift(order);
    saveDemoStore(store);
    return { order, products: store.products };
  }
  const customerOrderMatch = pathname.match(/^\/api\/orders\/([^/]+)$/);
  if (method === "PATCH" && customerOrderMatch) {
    const user = demoRequireUser(store, "customer");
    const order = store.orders.find((candidate) => candidate.id === decodeURIComponent(customerOrderMatch[1]));
    if (!order) demoFail(404, "Pesanan tidak ditemukan.");
    if (order.userId !== user.id) demoFail(403, "Tidak dapat mengubah pesanan akun lain.");
    if (!["Selesai", "Retur/Dibatalkan"].includes(body.status)) demoFail(400, "Status pesanan tidak valid.");
    order.status = body.status;
    saveDemoStore(store);
    return { order };
  }
  if (method === "GET" && pathname === "/api/admin/orders") {
    demoRequireUser(store, "admin");
    return { orders: store.orders };
  }
  const adminOrderMatch = pathname.match(/^\/api\/admin\/orders\/([^/]+)$/);
  if (method === "PATCH" && adminOrderMatch) {
    demoRequireUser(store, "admin");
    if (!orderStatuses.includes(body.status)) demoFail(400, "Status pesanan tidak valid.");
    const order = store.orders.find((candidate) => candidate.id === decodeURIComponent(adminOrderMatch[1]));
    if (!order) demoFail(404, "Pesanan tidak ditemukan.");
    order.status = body.status;
    saveDemoStore(store);
    return { order };
  }
  if (method === "PUT" && pathname === "/api/admin/catalog") {
    demoRequireUser(store, "admin");
    if (!isValidCatalog(body.products)) demoFail(400, "Data katalog tidak valid.");
    store.products = body.products;
    saveDemoStore(store);
    return { products: store.products };
  }
  demoFail(404, "Endpoint demo tidak ditemukan.");
}

async function apiRequest(endpoint, options = {}) {
  if (githubPagesDemo) return demoApiRequest(endpoint, options);
  const headers = { Accept: "application/json", ...options.headers };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  const response = await fetch(endpoint, {
    ...options,
    headers,
    credentials: "same-origin",
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
  let payload = {};
  try {
    payload = await response.json();
  } catch (error) {
    if (response.ok) throw new Error("Respons server tidak dapat dibaca.");
  }
  if (!response.ok) {
    const message = typeof payload.error === "string" ? payload.error
      : typeof payload.error?.message === "string" ? payload.error.message
        : `Permintaan gagal (${response.status}).`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return payload;
}
async function saveCatalog() {
  try {
    const result = await apiRequest("/api/admin/catalog", { method: "PUT", body: { products } });
    if (!isValidCatalog(result.products)) throw new Error("Server mengembalikan katalog yang tidak valid.");
    products = result.products;
    catalogChannel?.postMessage(products);
    return true;
  } catch (error) {
    console.error("Perubahan katalog gagal disimpan.", error);
    toast(error.message || "Perubahan katalog gagal disimpan.");
    return false;
  }
}
function receiveCatalog(incoming) {
  if (!isValidCatalog(incoming)) return;
  products = incoming;
  const productIds = new Set(products.map((product) => product.id));
  state.cart = state.cart.filter((item) => productIds.has(item.productId));
  state.wishlist = state.wishlist.filter((id) => productIds.has(id));
  if (state.page === "product" && !findProduct(state.productId)) state.page = "catalog";
  render();
}
const catalogChannel = "BroadcastChannel" in window ? new BroadcastChannel("njie-fashion-catalog") : null;
if (catalogChannel) catalogChannel.addEventListener("message", (event) => receiveCatalog(event.data));
const sizes = ["XS", "S", "M", "L", "XL"];
const allFilterSizes = [...sizes, "38", "39", "40", "41", "42", "One Size"];
const launchProductIds = new Set(["court-sneaker", "knit-runner", "retro-sneaker", "form-watch", "petite-watch", "field-watch", "relaxed-chino", "pleated-trouser", "wide-leg-pant", "tailored-pant"]);
const categories = ["New In", "Atasan", "Outerwear", "Bawahan", "Celana", "Dress", "Sepatu", "Jam Tangan", "Aksesori", "Sale"];
const currency = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
const photo = (id, width = 700) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const app = document.querySelector("#app-main");
const overlay = document.querySelector("#overlay-layer");
const state = {
  page: "home", previousPage: "home", productId: null, category: "Semua", sort: "Terbaru", isLoading: true, adminExpandedId: "", adminOrderFilter: "Semua", adminStockFilter: "Semua",
  filters: { sizes: [], colors: [], maxPrice: 2000000 }, draftFilters: null, draftCategory: "Semua",
  search: "", selectedSize: {}, selectedColor: {}, cart: [], wishlist: [], promo: false,
  checkoutStep: 0, shipping: "Reguler", payment: "E-Wallet", orderTab: "Dikirim",
  reviewFilter: "Semua", reviewPhotoOnly: false, galleryIndex: 0, lookIndex: 0, saleEnd: Date.now() + 5 * 60 * 60 * 1000 + 34 * 60 * 1000,
  lastOrderId: null, pendingReturnOrderId: null, user: null, adminSetupRequired: false, authMode: "login", resumeCheckout: false,
  address: "Rumah · Jl. Kemang Raya No. 18, Jakarta Selatan",
};
const orderStatuses = ["Belum Bayar", "Diproses", "Dikirim", "Selesai", "Retur/Dibatalkan"];
function isValidOrder(order) {
  return order && typeof order.id === "string" && orderStatuses.includes(order.status)
    && typeof order.customer === "string" && typeof order.payment === "string" && typeof order.shipping === "string"
    && Number.isFinite(Date.parse(order.createdAt)) && Number.isFinite(order.total) && order.total >= 0
    && Array.isArray(order.items) && order.items.length > 0
    && order.items.every((item) => typeof item.productId === "string" && typeof item.size === "string"
      && typeof item.color === "string" && Number.isInteger(item.qty) && item.qty > 0
      && Number.isFinite(item.unitPrice) && item.unitPrice > 0);
}
let orders = [];
async function loadOrders(admin = state.user?.role === "admin") {
  if (!state.user) { orders = []; return; }
  const result = await apiRequest(admin ? "/api/admin/orders" : "/api/orders");
  if (!Array.isArray(result.orders) || !result.orders.every(isValidOrder)) throw new Error("Server mengembalikan daftar pesanan yang tidak valid.");
  orders = result.orders;
}
async function refreshAdminData() {
  if (state.user?.role !== "admin") return;
  const [catalogResult, orderResult] = await Promise.all([
    apiRequest("/api/catalog"),
    apiRequest("/api/admin/orders"),
  ]);
  if (!isValidCatalog(catalogResult.products) || !Array.isArray(orderResult.orders) || !orderResult.orders.every(isValidOrder)) {
    throw new Error("Data admin dari server tidak valid.");
  }
  products = catalogResult.products;
  orders = orderResult.orders;
  const editingInventory = ["admin-price", "admin-stock"].some((attribute) => document.activeElement?.hasAttribute(`data-${attribute}`));
  if (state.page === "admin" && !editingInventory) render();
}
let adminRefreshTimer;
function updateAdminPolling() {
  clearInterval(adminRefreshTimer);
  if (state.page === "admin" && state.user?.role === "admin") {
    adminRefreshTimer = setInterval(() => {
      refreshAdminData().catch((error) => {
        console.error("Pembaruan panel admin gagal.", error);
        toast("Pembaruan panel admin gagal dimuat.");
      });
    }, 5000);
  }
}
const findProduct = (id) => products.find((product) => product.id === id);
const saved = (id) => state.wishlist.includes(id);
const cartQuantity = () => state.cart.reduce((sum, item) => sum + item.qty, 0);
const sizesFor = (product) => product.sizes || sizes;

function money(value) { return currency.format(value).replace(/\u00a0/g, " "); }
function formatOrderDate(value) {
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(value));
}
async function updateOrderStatus(id, status) {
  if (!orderStatuses.includes(status) || !state.user) return false;
  try {
    const endpoint = state.user.role === "admin" ? "/api/admin/orders/" : "/api/orders/";
    const result = await apiRequest(`${endpoint}${encodeURIComponent(id)}`, { method: "PATCH", body: { status } });
    orders = orders.map((order) => order.id === id ? result.order : order);
    return true;
  } catch (error) {
    console.error("Status pesanan gagal diperbarui.", error);
    toast(error.message);
    return false;
  }
}
function setPage(page, options = {}) {
  if (page !== state.page) state.resumeCheckout = false;
  if (state.page === "product" && !options.fromProduct) state.previousPage = state.previousPage || "home";
  if (page === "product" && !options.fromProduct) state.previousPage = state.page;
  state.page = page;
  if (options.productId) { state.productId = options.productId; state.galleryIndex = 0; }
  closeOverlay();
  render();
  updateAdminPolling();
  if (page === "account" && state.user?.role === "customer") {
    loadOrders().then(() => { if (state.page === "account") render(); }).catch((error) => {
      console.error("Riwayat pesanan gagal dimuat.", error);
      toast("Riwayat pesanan gagal dimuat.");
    });
  }
  if (page === "admin" && state.user?.role === "admin") {
    refreshAdminData().catch((error) => {
      console.error("Data admin gagal dimuat.", error);
      toast("Data admin gagal dimuat.");
    });
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function setCategory(category) { state.category = category; state.page = "catalog"; render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
function filteredProducts() {
  let list = [...products];
  if (state.category !== "Semua" && state.category !== "New In" && state.category !== "Sale") list = list.filter((product) => product.category === state.category);
  if (state.category === "New In") list = list.filter((product) => product.badge === "NEW");
  if (state.category === "Sale") list = list.filter((product) => product.oldPrice > 0);
  if (state.filters.sizes.length) list = list.filter((product) => state.filters.sizes.some((size) => product.stock[size] > 0));
  if (state.filters.colors.length) list = list.filter((product) => product.colors.some((color) => state.filters.colors.includes(color)));
  list = list.filter((product) => product.price <= state.filters.maxPrice);
  if (state.sort === "Harga Terendah") list.sort((a, b) => a.price - b.price);
  if (state.sort === "Harga Tertinggi") list.sort((a, b) => b.price - a.price);
  if (state.sort === "Terlaris") list.sort((a, b) => b.reviews - a.reviews);
  if (state.sort === "Terbaru") list.sort((a, b) => (b.badge === "NEW") - (a.badge === "NEW"));
  return list;
}
function renderProductCard(product, wishlistMode = false) {
  const isLiked = saved(product.id);
  const selectedColor = state.selectedColor[product.id] ?? 0;
  const productName = escapeHtml(product.name);
  return `<article class="product-card" data-product="${product.id}">
    <div class="product-image-wrap">
      <button class="plain-image-button" data-action="open-product" data-id="${product.id}" aria-label="Lihat ${productName}"><img class="product-image" src="${photo(product.images[0])}" alt="${productName}" loading="lazy"></button>
      ${product.badge ? `<span class="product-badge ${product.oldPrice ? "sale" : ""}">${product.badge}</span>` : ""}
      <button class="wish-button ${isLiked ? "is-saved" : ""}" data-action="wishlist" data-id="${product.id}" aria-label="${isLiked ? "Hapus dari" : "Simpan ke"} wishlist">${icon("heart")}</button>
      ${wishlistMode ? "" : `<button class="quick-add" data-action="quick-add" data-id="${product.id}" aria-label="Pilih ukuran ${productName}">${icon("plus")}</button>`}
    </div>
    <div class="product-info">
      <div class="product-colors" aria-label="Pilih warna">${product.colors.map((color, index) => `<button class="color-dot ${selectedColor === index ? "is-selected" : ""}" style="--swatch:${color}" data-action="color-dot" data-id="${product.id}" data-index="${index}" aria-label="Warna ${index + 1}"></button>`).join("")}</div>
      <button class="product-name plain-button" data-action="open-product" data-id="${product.id}">${productName}</button>
      <div class="product-price">${money(product.price)}${product.oldPrice ? `<span class="old-price">${money(product.oldPrice)}</span>` : ""}</div>
      ${wishlistMode ? `<button class="text-button" data-action="quick-add" data-id="${product.id}">Pindah ke Keranjang</button>` : `<div class="product-rating"><span>★ ${product.rating}</span> · ${product.reviews} ulasan</div>`}
    </div>
  </article>`;
}
function grid(list, wishlistMode = false) { return `<div class="product-grid">${list.map((product) => renderProductCard(product, wishlistMode)).join("")}</div>`; }
function sectionTitle(title, link = "catalog", subtitle = "") {
  return `<div class="section-heading"><div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ""}</div><a href="#" data-page="${link}">Lihat semua ${icon("arrow")}</a></div>`;
}
function categoryChips() {
  return `<div class="category-strip">${categories.map((category) => `<button class="category-chip ${state.category === category ? "is-selected" : ""}" data-action="category" data-category="${category}">${category}</button>`).join("")}</div>`;
}
function renderHome() {
  const lookProducts = ["linen-shirt", "tailored-trouser", "sculptural-bag"].map(findProduct).filter(Boolean);
  const look = lookProducts[state.lookIndex] || lookProducts[0] || products[0];
  const hotspotPositions = [["38%", "56%"], ["70%", "51%"], ["55%", "76%"]];
  return `<section class="hero" data-parallax><div class="hero-copy"><span class="eyebrow">Koleksi Musim Baru · 2025</span><h1>Berpakaian untuk hidup yang dijalani.</h1><p>Esensial modern, dibuat dengan niat.</p><button class="button button-light" data-action="category" data-category="New In">Belanja Sekarang ${icon("arrow")}</button></div></section>
  <section class="home-section">${categoryChips()}</section>
  <section class="sale-banner" data-parallax><div class="sale-content"><span class="eyebrow">Penawaran terbatas</span><h2>Pieces to keep,<br>prices to love.</h2><p>Hingga 30% untuk pilihan favorit.</p><div class="sale-meta"><span class="sale-pill">UP TO 30%</span><span>Berakhir dalam</span><span class="timer" id="sale-timer">05:34:00</span></div><p class="sale-stock">Stok terbatas · tersisa 8 item</p></div></section>
  <section class="home-section">${sectionTitle("Pilihan minggu ini", "catalog", "Favorit yang selalu terasa tepat.")}${grid(products.slice(0, 4))}</section>
  <section class="home-section"><div class="section-heading"><div><span class="eyebrow">Satu outfit, banyak cerita</span><h2 style="margin-top:7px">Shop the look</h2></div></div><div class="lookbook" data-parallax><span class="lookbook-label">LOOK 04 — QUIET MOMENTS</span>${lookProducts.map((product, index) => `<button class="hotspot ${state.lookIndex === index ? "is-active" : ""}" style="top:${hotspotPositions[index % hotspotPositions.length][0]};left:${hotspotPositions[index % hotspotPositions.length][1]}" data-action="look" data-index="${index}" aria-label="Lihat ${escapeHtml(product.name)}">+</button>`).join("")}</div>
    <div class="look-product"><div class="look-product-row"><div><span class="eyebrow">Item dari look ini</span><h3>${escapeHtml(look.name)}</h3><p>${escapeHtml(look.category)} · Natural</p></div><strong class="look-price">${money(look.price)}</strong></div><div class="look-controls"><select class="select-control" aria-label="Pilih ukuran item look" id="look-size">${sizesFor(look).map((size) => `<option ${look.stock[size] ? "" : "disabled"}>${size}${look.stock[size] ? "" : " — habis"}</option>`).join("")}</select><button class="button button-outline" data-action="look-add" data-id="${look.id}">Tambah Item</button><button class="button button-accent" data-action="buy-look">Beli Satu Look</button></div></div>
  </section>
  <section class="home-section">${sectionTitle("Dibuat untuk dipakai lagi", "catalog", "Rancangan timeless, bahan yang dipilih cermat.")}${grid(products.slice(5, 9))}</section>
  <section class="home-section">${sectionTitle("Langkah & detail", "catalog", "Sepatu, jam tangan, dan celana untuk melengkapi gayamu.")}${grid(products.filter((product) => launchProductIds.has(product.id)))}</section>`;
}
function renderCatalog() {
  const list = filteredProducts();
  const activeFilters = [...state.filters.sizes.map((value) => ({ type: "sizes", value })), ...state.filters.colors.map((value) => ({ type: "colors", value })), ...(state.filters.maxPrice < 2000000 ? [{ type: "price", value: `≤ ${money(state.filters.maxPrice)}` }] : [])];
  return `<div class="page-head"><span class="eyebrow">Temukan potongan andalanmu</span><h1 class="page-title">${state.category === "Semua" ? "Semua koleksi" : escapeHtml(state.category)}</h1><p>Rancangan yang terasa seperti dirimu.</p></div>${categoryChips()}
    <div class="catalog-toolbar"><span class="subtle-copy">${list.length} produk</span><div style="display:flex;gap:7px"><button class="toolbar-button" data-action="filter">${icon("sliders")} Filter${activeFilters.length ? ` · ${activeFilters.length}` : ""}</button><select id="sort-select" aria-label="Urutkan produk">${["Terbaru", "Terlaris", "Harga Terendah", "Harga Tertinggi"].map((item) => `<option ${state.sort === item ? "selected" : ""}>${item}</option>`).join("")}</select></div></div>
    ${activeFilters.length ? `<div class="filter-chips">${activeFilters.map((filter) => `<span class="filter-chip">${filter.type === "colors" ? "Warna" : filter.type === "sizes" ? "Ukuran " : ""}${filter.value}<button data-action="remove-filter" data-type="${filter.type}" data-value="${filter.value}" aria-label="Hapus filter">${icon("close")}</button></span>`).join("")}<button class="text-button" data-action="reset-filters">Reset semua</button></div>` : ""}
    ${list.length ? grid(list) : `<div class="empty-state"><div class="empty-icon">${icon("search")}</div><h2>Belum ada yang cocok</h2><p>Coba sesuaikan pilihan ukuran, warna, atau rentang hargamu.</p><button class="button button-outline" data-action="reset-filters">Reset Filter</button></div>`}`;
}
function renderWishlist() {
  const items = state.wishlist.map(findProduct);
  return `<div class="page-head"><span class="eyebrow">Pilihan pribadimu</span><h1 class="page-title">Wishlist</h1><p>${items.length} item tersimpan</p></div><div class="segmented">${["Semua", "Tersedia", "Habis"].map((tab) => `<button class="segment ${state.wishFilter === tab || (!state.wishFilter && tab === "Semua") ? "is-active" : ""}" data-action="wish-filter" data-value="${tab}">${tab}</button>`).join("")}</div>
    ${(() => { const filter = state.wishFilter || "Semua"; const matches = items.filter((product) => filter === "Semua" || (filter === "Tersedia" ? sizesFor(product).some((size) => product.stock[size]) : !sizesFor(product).some((size) => product.stock[size]))); return matches.length ? grid(matches, true) : `<div class="empty-state"><div class="empty-icon">${icon("heart")}</div><h2>${filter === "Semua" ? "Simpan yang kamu suka" : `Tidak ada item ${filter.toLowerCase()}`}</h2><p>${filter === "Semua" ? "Sentuh ikon hati pada produk untuk menyimpannya di sini." : "Coba lihat koleksi lainnya untuk menemukan favoritmu."}</p><button class="button" data-page="catalog">Mulai Belanja ${icon("arrow")}</button></div>`; })()}
    ${items.length ? `<div class="page-section">${sectionTitle("Mungkin kamu suka", "catalog")}${grid(products.filter((product) => !saved(product.id)).slice(0, 2))}</div>` : `<div class="page-section">${sectionTitle("Pilihan populer", "catalog")}${grid(products.slice(0, 2))}</div>`}`;
}
function selectedStock(product) { const size = state.selectedSize[product.id]; return size ? product.stock[size] || 0 : null; }
function renderProduct() {
  const product = findProduct(state.productId) || products[0];
  const images = product.images;
  const productSizes = sizesFor(product);
  const hasBodyFit = !["Sepatu", "Jam Tangan"].includes(product.category);
  const index = state.galleryIndex % images.length;
  const size = state.selectedSize[product.id] || "";
  const productName = escapeHtml(product.name);
  return `<div class="pdp-gallery"><button data-action="lightbox" aria-label="Perbesar foto produk"><img class="pdp-image" src="${photo(images[index], 1000)}" alt="${productName}, tampilan ${index + 1}"></button><button class="zoom-hint" data-action="lightbox" aria-label="Perbesar foto">${icon("sparkle")}</button><div class="gallery-dots">${images.map((_, dot) => `<button class="gallery-dot ${dot === index ? "is-active" : ""}" data-action="gallery" data-index="${dot}" aria-label="Foto ${dot + 1}"></button>`).join("")}</div><span class="gallery-count">${index + 1} / ${images.length}</span></div>
    <div class="pdp-detail"><span class="eyebrow">${escapeHtml(product.category)} · ${escapeHtml(product.badge || "NJIE ESSENTIAL")}</span><div class="pdp-title-row"><div><h1 class="pdp-title">${productName}</h1><div class="rating-inline"><strong>★ ${escapeHtml(product.rating)}</strong> · ${product.reviews} ulasan</div></div><button class="wish-button ${saved(product.id) ? "is-saved" : ""}" data-action="wishlist" data-id="${product.id}" aria-label="Simpan ke wishlist">${icon("heart")}</button></div>
      <p class="pdp-price">${money(product.price)}${product.oldPrice ? `<span class="old-price">${money(product.oldPrice)}</span>` : ""}</p><p class="subtle-copy">${escapeHtml(product.description)}</p>
      <div class="detail-label">Warna <span>${["Natural", "Cocoa", "Olive"][state.selectedColor[product.id] || 0]}</span></div><div class="swatch-row">${product.colors.map((color, swatch) => `<button class="pdp-swatch ${swatch === (state.selectedColor[product.id] || 0) ? "is-selected" : ""}" style="--swatch:${color}" data-action="pdp-color" data-index="${swatch}" aria-label="Warna ${swatch + 1}"></button>`).join("")}</div>
      <div class="detail-label">Pilih ukuran <button class="text-button" data-action="size-guide">Panduan ukuran</button></div><div class="size-row" style="grid-template-columns:repeat(${Math.min(productSizes.length, 5)},minmax(0,1fr))">${productSizes.map((item) => `<button class="size-option ${size === item ? "is-selected" : ""}" data-action="${product.stock[item] ? "pdp-size" : "restock"}" data-size="${item}" ${product.stock[item] ? "" : 'aria-label="' + item + ', stok habis. Ingatkan saat restock"'}>${item}${product.stock[item] ? "" : `<small class="soldout-mark">Habis</small>`}</button>`).join("")}</div>${size && !selectedStock(product) ? `<p class="subtle-copy">Ukuran ini sedang habis. Beri tahu kami agar kami mengabarimu.</p>` : ""}
      ${hasBodyFit ? `<div class="fit-advisor"><h3>Cek ukuran saya</h3><p>Rekomendasi personal berdasarkan proporsi dan preferensimu.</p><div class="fit-inputs"><label class="field"><span>Tinggi (cm)</span><input id="fit-height" type="number" placeholder="165" min="120" max="220"></label><label class="field"><span>Berat (kg)</span><input id="fit-weight" type="number" placeholder="55" min="30" max="180"></label></div><label class="field"><span>Preferensi fit</span><select id="fit-preference"><option>Regular</option><option>Fitted</option><option>Oversized</option></select></label><button class="button button-outline button-full" data-action="recommend-size">Pilih Ukuran Rekomendasi</button><div id="fit-recommendation" class="fit-recommendation" aria-live="polite"></div></div>` : ""}
      <div class="page-section"><details class="accordion"><summary>Bahan & Perawatan</summary><div class="accordion-body">100% linen pilihan dengan serat alami yang breathable. Cuci lembut dengan air dingin, jangan gunakan pemutih, setrika suhu rendah.</div></details><details class="accordion"><summary>Catatan Fit</summary><div class="accordion-body">Potongan relaxed fit. Model menggunakan ukuran S dengan tinggi 173 cm. Pilih ukuran biasa untuk tampilan santai.</div></details><details class="accordion"><summary>Pengiriman & Retur</summary><div class="accordion-body">Gratis ongkir untuk belanja di atas Rp 750.000. Produk dapat ditukar dalam 14 hari sejak barang diterima.</div></details></div>
    </div>
    <section class="page-section"><div class="section-heading"><div><span class="eyebrow">Cerita dari pelanggan</span><h2 style="margin-top:6px">Ulasan pelanggan</h2></div><button class="text-button" data-action="write-review">Tulis ulasan</button></div><div class="review-summary"><span class="review-score">${product.rating}</span><div><div>★★★★★</div><p>Dari ${product.reviews} ulasan terverifikasi</p></div></div><div class="segmented"><button class="segment ${!state.reviewPhotoOnly ? "is-active" : ""}" data-action="review-filter">Semua</button><button class="segment ${state.reviewPhotoOnly ? "is-active" : ""}" data-action="review-photo">Dengan Foto</button>${[5,4,3,2,1].map((stars) => `<button class="segment ${state.reviewFilter === stars ? "is-active" : ""}" data-action="review-stars" data-value="${stars}">★ ${stars}</button>`).join("")}</div>
      <div class="review-photo-row">${["photo-1503342217505-b0a15ec3261c", "photo-1523398002811-999ca8dec234", "photo-1521572163474-6864f9cf17ab"].map((image) => `<img class="review-photo" src="${photo(image, 180)}" alt="Foto pelanggan mengenakan produk" loading="lazy">`).join("")}</div><div class="review-card" data-stars="5" data-photo="true"><strong>Amelia R. <span class="review-buyer">· ✓ Pembelian terverifikasi</span></strong><div style="margin-top:6px">★★★★★</div><p class="review-buyer">Beli M · Tinggi 165 cm · Pas di badan</p><p>Bahannya ringan dan potongannya jatuh dengan cantik. Warna naturalnya juga mudah dipadu padankan.</p></div><div class="review-card" data-stars="5" data-photo="false"><strong>Nadia P. <span class="review-buyer">· ✓ Pembelian terverifikasi</span></strong><div style="margin-top:6px">★★★★★</div><p class="review-buyer">Beli S · Tinggi 160 cm · Sedikit longgar</p><p>Senang sekali dengan detail dan kualitas jahitannya. Pasti akan jadi andalan.</p></div></section>
    <div class="sticky-actions"><button class="button button-outline" data-action="wishlist" data-id="${product.id}" aria-label="Simpan ke wishlist">${icon("heart")}</button><button class="button button-accent" data-action="add-cart" data-id="${product.id}">Tambah ke Keranjang · ${money(product.price)}</button></div>`;
}
function cartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + findProduct(item.productId).price * item.qty, 0);
  const discount = state.promo && subtotal >= 500000 ? Math.min(75000, Math.round(subtotal * 0.1)) : 0;
  const shipping = state.checkoutStep > 0 ? (state.shipping === "Same-Day" ? 35000 : state.shipping === "Ekspres" ? 22000 : 12000) : 0;
  return { subtotal, discount, shipping, total: subtotal - discount + shipping };
}
function renderCart() {
  if (!state.cart.length) return `<div class="page-head"><span class="eyebrow">Pilihanmu, hampir jadi</span><h1 class="page-title">Keranjang</h1></div><div class="empty-state"><div class="empty-icon">${icon("bag")}</div><h2>Keranjangmu masih kosong</h2><p>Temukan potongan istimewa untuk mengisi cerita sehari-hari.</p><button class="button" data-page="catalog">Mulai Belanja ${icon("arrow")}</button></div><div class="page-section">${sectionTitle("Pilihan populer", "catalog")}${grid(products.slice(0, 2))}</div>`;
  const totals = cartTotals();
  return `<div class="page-head"><span class="eyebrow">${cartQuantity()} item terpilih</span><h1 class="page-title">Keranjang</h1></div><div class="cart-list">${state.cart.map((item) => { const product = findProduct(item.productId); const productName = escapeHtml(product.name); return `<article class="cart-item"><img class="cart-thumb" src="${photo(product.images[0], 240)}" alt="${productName}"><div><div class="cart-item-top"><div><h3>${productName}</h3><p>${escapeHtml(item.color)} · Ukuran ${item.size}</p></div><button class="remove-button" data-action="remove-cart" data-id="${item.productId}" data-size="${item.size}" aria-label="Hapus ${productName}">${icon("close")}</button></div><div class="cart-item-bottom"><span class="cart-item-price">${money(product.price)}</span><div class="quantity-control"><button data-action="quantity" data-id="${item.productId}" data-size="${item.size}" data-delta="-1" aria-label="Kurangi jumlah">${icon("minus")}</button><span>${item.qty}</span><button data-action="quantity" data-id="${item.productId}" data-size="${item.size}" data-delta="1" aria-label="Tambah jumlah">${icon("plus")}</button></div></div></div></article>`; }).join("")}</div>
  <div class="promo-box"><div class="promo-box-head"><span>✦ Punya kode promo?</span><span>⌄</span></div><p>NJIE10 · Diskon 10% min. belanja Rp 500.000 (maks. Rp 75.000)</p><div class="promo-entry"><input id="promo-code" placeholder="Masukkan kode voucher" value="${state.promo ? "NJIE10" : ""}"><button data-action="apply-promo">${state.promo ? "HAPUS" : "PAKAI"}</button></div><div class="promo-status" aria-live="polite">${state.promo ? "Kode berhasil dipakai — hemat " + money(totals.discount) : ""}</div></div>
  <div class="summary-box"><div class="summary-row"><span>Subtotal</span><span>${money(totals.subtotal)}</span></div>${totals.discount ? `<div class="summary-row"><span>Diskon promo</span><span>− ${money(totals.discount)}</span></div>` : ""}<div class="summary-row"><span>Ongkos kirim</span><span>Di checkout</span></div><div class="summary-row total"><span>Total sementara</span><span>${money(totals.subtotal - totals.discount)}</span></div></div>
  <div class="cart-footer"><button class="button button-accent button-full" data-action="checkout">Lanjut ke Checkout ${icon("arrow")}</button><p class="subtle-copy" style="text-align:center">Pajak dihitung di langkah berikutnya. Belanja nyaman, transaksi aman.</p></div><div class="page-section">${sectionTitle("Lengkapi gayamu", "catalog")}${grid(products.filter((product) => !state.cart.some((item) => item.productId === product.id)).slice(0, 2))}</div>`;
}
function renderCheckout() {
  const step = state.checkoutStep;
  const steps = ["Alamat", "Pengiriman", "Pembayaran"];
  const totals = cartTotals();
  if (step === 3) return `<div class="empty-state"><div class="empty-icon" style="color:#365439">${icon("check")}</div><span class="eyebrow">Terima kasih telah memilih dengan cermat</span><h2>Pesanan berhasil dibuat</h2><p>Nomor pesanan ${escapeHtml(state.lastOrderId || "")}. Kami mengirimkan konfirmasi ke emailmu.</p><button class="button" data-action="view-orders">Lihat Pesanan Saya</button><p><button class="text-button" data-page="home">Kembali ke beranda</button></p></div>`;
  let content = "";
  if (step === 0) content = `<h2>Alamat pengiriman</h2><button class="option-card is-selected" data-action="address-select"><span class="avatar">R</span><span class="option-card-copy"><strong>Rumah · Rani Kusuma</strong><small>${state.address}</small><small>+62 812 3456 7890</small></span><input type="radio" checked aria-label="Alamat rumah"></button><button class="button button-outline button-full" data-action="address-form">+ Tambah / Ubah Alamat</button>`;
  if (step === 1) content = `<h2>Pilih pengiriman</h2>${[["Same-Day","Sampai hari ini · 6 jam","Rp 35.000"],["Ekspres","1–2 hari kerja","Rp 22.000"],["Reguler","2–4 hari kerja","Rp 12.000"]].map(([name, time, cost]) => `<button class="option-card ${state.shipping === name ? "is-selected" : ""}" data-action="shipping" data-value="${name}"><input type="radio" ${state.shipping === name ? "checked" : ""} aria-label="${name}"><span class="option-card-copy"><strong>${name}</strong><small>${time}</small></span><strong>${cost}</strong></button>`).join("")}<div class="subtle-copy">Pesanan diperkirakan tiba sesuai estimasi setelah pembayaran diverifikasi.</div>`;
  if (step === 2) content = `<h2>Metode pembayaran</h2><span class="eyebrow">E-Wallet</span>${["GoPay", "OVO", "DANA"].map((name) => paymentOption(name, "E-Wallet")).join("")}<span class="eyebrow">Transfer bank</span>${["BCA Virtual Account", "Mandiri Virtual Account"].map((name) => paymentOption(name, "Virtual Account")).join("")}<span class="eyebrow">Lainnya</span>${["Kartu Kredit / Debit", "PayLater"].map((name) => paymentOption(name, name)).join("")}`;
  return `<div class="page-head"><button class="text-button" data-action="checkout-back">${icon("back")} Kembali</button><h1 class="page-title">Checkout</h1></div><div class="checkout-steps">${steps.map((_, index) => `<span class="checkout-step ${index <= step ? "is-done" : ""}"></span>`).join("")}</div><div class="checkout-content"><span class="eyebrow">Langkah ${step + 1} dari 3</span>${content}</div><div class="checkout-footer"><div class="checkout-total"><span>Total pesanan</span><span>${money(totals.total)}</span></div><button class="button button-accent button-full" data-action="checkout-next">${step === 2 ? "Buat Pesanan" : "Lanjutkan"} · ${money(totals.total)}</button></div>`;
}
function paymentOption(name, category) { return `<button class="option-card ${state.payment === name ? "is-selected" : ""}" data-action="payment" data-value="${name}"><input type="radio" ${state.payment === name ? "checked" : ""} aria-label="${name}"><span class="option-card-copy"><strong>${name}</strong><small>${category}</small></span><span aria-hidden="true">›</span></button>`; }
function renderAccount() {
  if (state.user?.role === "admin") {
    return `<div class="page-head"><span class="eyebrow">Ruang pelanggan</span><h1 class="page-title">Akun Pelanggan</h1><p>Saat ini kamu masuk sebagai admin. Akun admin tidak membuatmu masuk sebagai pelanggan.</p></div><div class="admin-auth-card"><p>Untuk melihat pesanan pelanggan, masuk menggunakan akun pelanggan yang terpisah.</p><button class="button button-accent button-full" data-action="open-auth" data-value="login">Masuk sebagai pelanggan</button><button class="text-button" data-action="logout">Keluar dari akun admin</button></div>`;
  }
  const tabs = ["Belum Bayar", "Diproses", "Dikirim", "Selesai", "Retur/Dibatalkan"];
  const matchingOrders = orders.filter((order) => order.status === state.orderTab);
  const orderCards = matchingOrders.map((order) => {
    const lines = order.items.map((item) => {
      const product = findProduct(item.productId) || products[0];
      return `<div class="order-product"><img src="${photo(product.images[0], 180)}" alt="${escapeHtml(product.name)}"><div><strong>${escapeHtml(product.name)}</strong><p>${escapeHtml(item.color)} · ${escapeHtml(item.size)} · ${item.qty} item</p></div></div>`;
    }).join("");
    return `<article class="order-card"><div class="order-head"><span>Pesanan <strong>#${escapeHtml(order.id)}</strong><small>${formatOrderDate(order.createdAt)}</small></span><span class="order-status">${escapeHtml(order.status)}</span></div>${lines}<div class="order-bottom"><span>Total pembayaran</span><strong>${money(order.total)}</strong></div><div class="order-actions">${order.status === "Dikirim" ? `<button class="button button-outline" data-action="track" data-id="${escapeHtml(order.id)}">Lacak Pengiriman</button><button class="button button-accent" data-action="received" data-id="${escapeHtml(order.id)}">Pesanan Diterima</button>` : `<button class="button button-outline" data-action="buy-again" data-id="${escapeHtml(order.id)}">Beli Lagi</button>`}<button class="button button-outline" data-action="return" data-id="${escapeHtml(order.id)}">Ajukan Retur / Tukar</button></div></article>`;
  }).join("");
  const accountCard = state.user
    ? `<div class="account-card"><div class="avatar">${escapeHtml(state.user.email.slice(0, 1).toUpperCase())}</div><div class="account-identity"><h2>Akun aktif</h2><p>${escapeHtml(state.user.email)}</p></div><button class="button button-outline account-switch" data-action="switch-account">Ganti akun</button></div><button class="text-button account-logout" data-action="logout">Keluar dari akun</button>`
    : `<div class="account-card"><div class="avatar">${icon("user")}</div><div><h2>Masuk ke akunmu</h2><p>Gunakan email untuk melihat pesanan dan menyimpan pilihanmu.</p></div></div><div class="account-auth-actions"><button class="button button-accent" data-action="open-auth" data-value="login">Masuk</button><button class="button button-outline" data-action="open-auth" data-value="register">Buat akun</button></div>`;
  if (!state.user) {
    return `<div class="page-head"><span class="eyebrow">Ruang pribadimu</span><h1 class="page-title">Akun</h1><p>Masuk dengan email untuk melihat riwayat pesanan.</p></div>${accountCard}<div class="page-section">${sectionTitle("Pilihan populer", "catalog")}${grid(products.slice(0, 2))}</div>`;
  }
  return `<div class="page-head"><span class="eyebrow">Ruang pribadimu</span><h1 class="page-title">Akun & pesanan</h1></div>${accountCard}
  <div class="segmented">${tabs.map((tab) => `<button class="segment ${state.orderTab === tab ? "is-active" : ""}" data-action="order-tab" data-value="${tab}">${tab}</button>`).join("")}</div>
  ${orderCards || `<div class="empty-state" style="padding-top:35px"><div class="empty-icon">${icon("bag")}</div><h2>Belum ada pesanan ${escapeHtml(state.orderTab.toLowerCase())}</h2><p>Semua aktivitas pesananmu akan tampil di sini.</p><button class="button button-outline" data-page="catalog">Mulai Belanja</button></div>`}
  <div class="page-section">${sectionTitle("Favorit untukmu", "catalog")}${grid(products.slice(0, 2))}</div>`;
}
function openAuthSheet(mode = "login") {
  state.authMode = mode;
  const register = mode === "register";
  const adminLogin = mode === "admin-login";
  const title = register ? "Buat akun pelanggan" : adminLogin ? "Masuk Admin" : "Masuk Pelanggan";
  const description = adminLogin
    ? "Gunakan email dan sandi akun admin. Akun admin terpisah dari akun pelanggan."
    : "Akun pelanggan dipakai untuk melihat pesanan dan menyimpan pilihan belanja.";
  openSheet(title, `<p class="subtle-copy">${description}</p><label class="field"><span>Email ${adminLogin ? "admin" : ""}</span><input id="auth-email" type="email" autocomplete="email" placeholder="nama@email.com" required></label><label class="field"><span>Sandi</span><input id="auth-password" type="password" autocomplete="${register ? "new-password" : "current-password"}" minlength="${register ? 10 : 1}" maxlength="128" placeholder="${register ? "Minimal 10 karakter" : "Sandi akun"}" required></label>${register ? `<p class="subtle-copy">Gunakan sandi minimal 10 karakter.</p>` : ""}<button class="button button-accent button-full" data-action="auth-submit">${register ? "Buat akun pelanggan" : adminLogin ? "Masuk sebagai admin" : "Masuk sebagai pelanggan"}</button>${adminLogin ? "" : `<button class="text-button" data-action="auth-mode" data-value="${register ? "login" : "register"}">${register ? "Sudah punya akun? Masuk" : "Belum punya akun? Buat akun"}</button>`}`);
}
function renderAdminAccess() {
  const demoHint = `<p class="subtle-copy">Kata sandi dibuat saat menyiapkan akun admin.</p>`;
  if (state.adminSetupRequired) {
    return `<div class="page-head admin-page-head"><span class="eyebrow">Pengaturan awal</span><h1 class="page-title">Siapkan Admin</h1><p>Buat akun admin pertama dengan email berbeda dari akun pelanggan. Sandi disimpan dalam bentuk hash.</p></div><div class="admin-auth-card"><label class="field"><span>Email admin</span><input id="admin-setup-email" type="email" autocomplete="email" placeholder="admin@brand.com"></label><label class="field"><span>Sandi admin</span><input id="admin-setup-password" type="password" minlength="14" maxlength="128" autocomplete="new-password" placeholder="Minimal 14 karakter"></label><button class="button button-accent button-full" data-action="admin-setup">Buat akun admin</button>${demoHint}</div>`;
  }
  const message = state.user?.role === "customer" ? "Kamu masuk sebagai pelanggan. Akun admin terpisah dan harus masuk secara khusus." : "Masuk dengan akun admin untuk memantau pesanan dan mengelola stok.";
  return `<div class="page-head admin-page-head"><span class="eyebrow">Area terproteksi</span><h1 class="page-title">Admin</h1><p>${message}</p></div><div class="admin-auth-card"><div class="admin-lock-icon">${icon("user")}</div><p>Gunakan akun admin yang berbeda dari akun pelanggan.</p><button class="button button-accent button-full" data-action="open-auth" data-value="admin-login">Masuk sebagai admin</button>${demoHint}</div>`;
}
function renderAdmin() {
  if (!state.user || state.user.role !== "admin") return renderAdminAccess();
  const totalStock = products.reduce((sum, product) => sum + sizesFor(product).reduce((quantity, size) => quantity + product.stock[size], 0), 0);
  const lowStock = products.filter((product) => {
    const stock = sizesFor(product).reduce((sum, size) => sum + product.stock[size], 0);
    return stock > 0 && stock <= 5;
  }).length;
  const outOfStock = products.filter((product) => sizesFor(product).every((size) => product.stock[size] === 0)).length;
  const pendingOrders = orders.filter((order) => ["Belum Bayar", "Diproses"].includes(order.status)).length;
  const usedImages = new Set([...reservedImageIds, ...products.flatMap((product) => product.images)]);
  const imageOptions = [...new Set(productImagePool)].filter((image) => !usedImages.has(image));
  const matchingOrders = orders.filter((order) => state.adminOrderFilter === "Semua" || order.status === state.adminOrderFilter);
  const matchingProducts = products.filter((product) => {
    const stock = sizesFor(product).reduce((sum, size) => sum + product.stock[size], 0);
    return state.adminStockFilter === "Semua"
      || (state.adminStockFilter === "Menipis" && stock > 0 && stock <= 5)
      || (state.adminStockFilter === "Habis" && stock === 0);
  });
  const adminOrderCards = matchingOrders.length ? matchingOrders.map((order) => {
    const itemSummary = order.items.map((item) => {
      const product = findProduct(item.productId);
      return `${item.qty}× ${escapeHtml(product?.name || "Produk dihapus")} · ${escapeHtml(item.size)}`;
    }).join("<br>");
    return `<article class="admin-order"><div class="admin-order-top"><div><strong>#${escapeHtml(order.id)}</strong><small>${formatOrderDate(order.createdAt)}</small></div><span class="order-status">${escapeHtml(order.status)}</span></div><div class="admin-order-info"><span><small>Pelanggan</small><strong>${escapeHtml(order.customer)}</strong></span><span><small>Pembayaran</small><strong>${escapeHtml(order.payment)}</strong></span></div><p class="admin-order-items">${itemSummary}</p><div class="admin-order-bottom"><strong>${money(order.total)}</strong><label class="admin-status-select"><span class="sr-only">Ubah status pesanan ${escapeHtml(order.id)}</span><select data-admin-order-status="${escapeHtml(order.id)}">${orderStatuses.map((status) => `<option ${status === order.status ? "selected" : ""}>${status}</option>`).join("")}</select></label></div></article>`;
  }).join("") : `<div class="admin-empty">Belum ada pesanan pada status ini.</div>`;
  const adminProducts = matchingProducts.length ? matchingProducts.map((product) => {
    const productSizes = sizesFor(product);
    const stock = productSizes.reduce((sum, size) => sum + product.stock[size], 0);
    const stockStatus = stock === 0 ? "Habis" : stock <= 5 ? "Menipis" : "Tersedia";
    return `<details class="admin-product" data-admin-product="${product.id}" ${state.adminExpandedId === product.id ? "open" : ""}><summary><img src="${photo(product.images[0], 160)}" alt=""><span class="admin-product-title"><strong>${escapeHtml(product.name)}</strong><small>${escapeHtml(product.category)} · ${stock} unit tersedia</small></span><span class="stock-badge stock-${stockStatus === "Habis" ? "out" : stockStatus === "Menipis" ? "low" : "ok"}">${stockStatus}</span><b>${money(product.price)}</b></summary><div class="admin-product-controls"><label class="field"><span>Harga (Rp)</span><input type="number" min="1" step="1000" value="${product.price}" data-admin-price="${product.id}"></label><div class="admin-stock-grid" style="grid-template-columns:repeat(${Math.min(productSizes.length, 5)},minmax(0,1fr))">${productSizes.map((size) => `<label><span>${size}</span><input type="number" min="0" step="1" value="${product.stock[size]}" data-admin-stock="${product.id}" data-size="${size}" aria-label="Stok ${size} ${escapeHtml(product.name)}"></label>`).join("")}</div><button class="text-button admin-delete" data-action="delete-product" data-id="${product.id}">Hapus produk</button></div></details>`;
  }).join("") : `<div class="admin-empty">Tidak ada produk dengan status stok ini.</div>`;
  return `<div class="page-head admin-page-head"><span class="eyebrow">Store management</span><h1 class="page-title">Panel admin</h1><p>Perubahan pesanan dan katalog langsung tersimpan dan tersinkron ke toko ini.</p><span class="live-indicator"><i></i> LIVE · sinkron antar-tab</span></div>
    <div class="admin-metrics"><article><span>Pesanan aktif</span><strong>${pendingOrders}</strong></article><article><span>Total stok</span><strong>${totalStock}</strong></article><article><span>Produk menipis</span><strong>${lowStock}</strong></article><article><span>Produk habis</span><strong>${outOfStock}</strong></article></div>
    <section class="admin-section"><div class="admin-toolbar"><div><h2>Pantau pesanan</h2><p>${orders.length} pesanan tersimpan · status dapat diperbarui langsung.</p></div></div><div class="admin-filter-row">${["Semua", ...orderStatuses].map((status) => `<button class="segment ${state.adminOrderFilter === status ? "is-active" : ""}" data-action="admin-order-filter" data-value="${status}">${status}</button>`).join("")}</div><div class="admin-order-list">${adminOrderCards}</div></section>
    <section class="admin-section"><div class="admin-toolbar"><div><h2>Inventaris produk</h2><p>Perbarui stok per ukuran; pesanan checkout mengurangi stok otomatis.</p></div><button class="button button-accent" data-action="add-product">${icon("plus")} Produk baru</button></div><div class="admin-filter-row">${["Semua", "Menipis", "Habis"].map((status) => `<button class="segment ${state.adminStockFilter === status ? "is-active" : ""}" data-action="admin-stock-filter" data-value="${status}">${status}</button>`).join("")}</div>
    <div class="admin-product-list">${adminProducts}</div></section>
    ${imageOptions.length ? "" : `<p class="subtle-copy admin-note">Pilihan gambar produk baru habis. Tambahkan foto baru ke koleksi image pool untuk melanjutkan.</p>`}
    <p class="admin-footnote">Panel ini menyimpan pesanan dan katalog di browser. Sinkronisasi real-time berlaku untuk tab lain pada origin yang sama.</p>`;
}
function openAddProductSheet() {
  const usedImages = new Set([...reservedImageIds, ...products.flatMap((product) => product.images)]);
  const availableImages = [...new Set(productImagePool)].filter((image) => !usedImages.has(image));
  if (!availableImages.length) { toast("Belum ada foto unik yang tersedia untuk produk baru."); return; }
  openSheet("Tambah produk", `<label class="field"><span>Nama produk</span><input id="new-product-name" maxlength="60" placeholder="Contoh: Soft Cotton Shirt" required></label><label class="field"><span>Kategori</span><select id="new-product-category">${["Atasan", "Outerwear", "Bawahan", "Celana", "Dress", "Sepatu", "Jam Tangan", "Aksesori"].map((category) => `<option>${category}</option>`).join("")}</select></label><label class="field"><span>Harga (Rp)</span><input id="new-product-price" type="number" min="1" step="1000" placeholder="450000" required></label><label class="field"><span>Foto utama · hanya foto yang belum dipakai</span><select id="new-product-image">${availableImages.map((image) => `<option value="${image}">${image}</option>`).join("")}</select></label><p class="subtle-copy">Kami menambahkan foto galeri lain yang juga belum digunakan agar setiap produk memiliki gambar unik.</p><button class="button button-accent button-full" data-action="create-product">Tambah ke katalog</button>`);
}
function render() {
  if (state.isLoading) {
    app.innerHTML = `<div class="skeleton skeleton-hero"></div><div class="category-strip">${Array.from({ length: 5 }, () => `<span class="skeleton skeleton-chip"></span>`).join("")}</div><div class="section-heading" style="margin-top:30px"><div class="skeleton skeleton-line" style="width:160px"></div></div><div class="product-grid">${Array.from({ length: 4 }, () => `<div><div class="skeleton skeleton-card"></div><div class="skeleton skeleton-line"></div><div class="skeleton skeleton-line" style="width:60%"></div></div>`).join("")}</div>`;
    return;
  }
  const renderers = { home: renderHome, catalog: renderCatalog, wishlist: renderWishlist, product: renderProduct, cart: renderCart, checkout: renderCheckout, account: renderAccount, admin: renderAdmin };
  app.innerHTML = (renderers[state.page] || renderHome)();
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("is-active", item.dataset.page === state.page || (state.page === "product" && item.dataset.page === "catalog" && state.previousPage === "catalog")));
  document.querySelector("#cart-count").textContent = cartQuantity() || "";
  document.querySelector("#wish-count").textContent = state.wishlist.length ? "•" : "";
  document.querySelector("#back-button").classList.toggle("is-hidden", !["product", "checkout"].includes(state.page));
  if (state.page === "product") {
    document.querySelectorAll(".review-card").forEach((review) => {
      review.hidden = (state.reviewPhotoOnly && review.dataset.photo !== "true") || (state.reviewFilter !== "Semua" && Number(review.dataset.stars) !== Number(state.reviewFilter));
    });
  }
  setupMotion();
  if (state.page === "home") startCountdown();
}
let revealObserver;
function setupMotion() {
  const elements = app.querySelectorAll(".home-section, .page-head, .product-card, .sale-banner, .lookbook, .admin-product");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach((element) => element.classList.add("motion-reveal", "is-visible"));
    return;
  }
  if (!revealObserver) revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  elements.forEach((element, index) => {
    element.classList.add("motion-reveal");
    element.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 55}ms`);
    revealObserver.observe(element);
  });
}
let parallaxFrame = 0;
window.addEventListener("scroll", () => {
  if (parallaxFrame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  parallaxFrame = requestAnimationFrame(() => {
    document.querySelectorAll("[data-parallax]").forEach((element) => {
      const bounds = element.getBoundingClientRect();
      const offset = Math.max(-18, Math.min(18, (window.innerHeight / 2 - bounds.top) * 0.035));
      element.style.setProperty("--parallax-offset", `${offset}px`);
    });
    parallaxFrame = 0;
  });
}, { passive: true });
let countdownInterval;
function startCountdown() {
  clearInterval(countdownInterval);
  const update = () => {
    const timer = document.querySelector("#sale-timer");
    if (!timer) return;
    const seconds = Math.max(0, Math.floor((state.saleEnd - Date.now()) / 1000));
    timer.textContent = [Math.floor(seconds / 3600), Math.floor((seconds % 3600) / 60), seconds % 60].map((value) => String(value).padStart(2, "0")).join(":");
  };
  update();
  countdownInterval = setInterval(update, 1000);
}
function toast(message, actionLabel, action) {
  const node = document.createElement("div");
  node.className = "toast";
  node.innerHTML = `${escapeHtml(message)}${actionLabel ? `<button>${escapeHtml(actionLabel)}</button>` : ""}`;
  node.querySelector("button")?.addEventListener("click", () => { action?.(); node.remove(); });
  document.querySelector("#toast-region").append(node);
  setTimeout(() => node.remove(), 4800);
}
function openSheet(title, body, footer = "") {
  overlay.innerHTML = `<div class="scrim" data-action="close-overlay"></div><section class="sheet" role="dialog" aria-modal="true" aria-label="${title}"><div class="sheet-handle"></div><header class="sheet-header"><h2>${title}</h2><button class="icon-button" data-action="close-overlay" aria-label="Tutup">${icon("close")}</button></header><div class="sheet-body">${body}</div>${footer ? `<footer class="sheet-footer">${footer}</footer>` : ""}</section>`;
  overlay.querySelector(".sheet-header button")?.focus();
}
function openModal(title, body) {
  overlay.innerHTML = `<div class="scrim" data-action="close-overlay"></div><section class="modal-card" role="dialog" aria-modal="true" aria-label="${title}"><button class="icon-button modal-close" data-action="close-overlay" aria-label="Tutup">${icon("close")}</button><header class="sheet-header"><h2>${title}</h2></header><div class="sheet-body">${body}</div></section>`;
  overlay.querySelector(".modal-close")?.focus();
}
function closeOverlay() { overlay.innerHTML = ""; }
function renderFilterSheet() {
  const filterBody = () => `<div class="filter-group"><h3>Ukuran</h3><div class="filter-size-grid">${allFilterSizes.map((size) => `<button class="filter-size ${state.draftFilters.sizes.includes(size) ? "is-selected" : ""}" data-action="draft-size" data-value="${size}">${size}</button>`).join("")}</div></div>
    <div class="filter-group"><h3>Warna</h3><div class="filter-color-row">${["#eee8df", "#c7a68b", "#38413a", "#242522", "#a05d48"].map((color) => `<button class="filter-color ${state.draftFilters.colors.includes(color) ? "is-selected" : ""}" style="--swatch:${color}" data-action="draft-color" data-value="${color}" aria-label="Warna"></button>`).join("")}</div></div>
    <div class="filter-group"><h3>Kategori</h3><div class="filter-size-grid">${categories.filter((category) => !["New In", "Sale"].includes(category)).map((category) => `<button class="filter-size ${state.draftCategory === category ? "is-selected" : ""}" data-action="draft-category" data-value="${category}">${category}</button>`).join("")}</div></div>
    <div class="filter-group"><h3>Rentang harga</h3><input class="price-range" type="range" min="200000" max="2000000" step="50000" value="${state.draftFilters.maxPrice}" id="price-range"><div class="range-labels"><span>Rp 200.000</span><strong id="range-value">${money(state.draftFilters.maxPrice)}</strong></div></div><p class="subtle-copy"><strong id="match-count">${countDraftMatches()}</strong> produk cocok dengan pilihanmu</p>`;
  openSheet("Filter produk", filterBody(), `<button class="button button-outline" data-action="clear-draft">Reset</button><button class="button button-accent" data-action="apply-filter">Terapkan (${countDraftMatches()})</button>`);
}
function openFilterSheet() {
  state.draftFilters = structuredClone(state.filters);
  state.draftCategory = state.category;
  renderFilterSheet();
}
function countDraftMatches() {
  if (!state.draftFilters) return 0;
  return products.filter((product) => (state.draftCategory === "Semua" || product.category === state.draftCategory) && product.price <= state.draftFilters.maxPrice && (!state.draftFilters.sizes.length || state.draftFilters.sizes.some((size) => product.stock[size])) && (!state.draftFilters.colors.length || product.colors.some((color) => state.draftFilters.colors.includes(color)))).length;
}
function openSearch() {
  overlay.innerHTML = `<section class="search-overlay" role="dialog" aria-modal="true" aria-label="Pencarian produk"><div class="search-top"><button class="icon-button" data-action="close-overlay" aria-label="Tutup pencarian">${icon("back")}</button><div class="search-field-wrap">${icon("search")}<input id="search-input" placeholder="Cari produk, kategori..." value="${escapeHtml(state.search)}" autocomplete="off"></div><button class="icon-button" data-action="clear-search" aria-label="Hapus pencarian">${icon("close")}</button></div><div class="search-content" id="search-results">${searchContent("")}</div></section>`;
  const input = overlay.querySelector("#search-input");
  input.focus();
  input.addEventListener("input", () => {
    state.search = input.value;
    overlay.querySelector("#search-results").innerHTML = searchContent(input.value);
  });
}
function searchContent(query) {
  if (!query) return `<h3>Pencarian terakhir</h3><div class="search-tags">${["linen shirt", "dress hitam", "cardigan"].map((word) => `<button class="search-tag" data-action="search-term" data-value="${word}">${word}</button>`).join("")}</div><h3>Kata kunci populer</h3><div class="search-tags">${["Linen", "New In", "Summer edit", "Outerwear"].map((word) => `<button class="search-tag" data-action="search-term" data-value="${word}">${word}</button>`).join("")}</div><h3>Produk pilihan</h3>${products.slice(0, 3).map((product) => searchResult(product)).join("")}`;
  const matches = products.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase()));
  return matches.length ? `<h3>Hasil instan · ${matches.length} produk</h3>${matches.map((product) => searchResult(product)).join("")}` : `<div class="search-empty"><strong>Belum ada hasil untuk “${escapeHtml(query)}”.</strong><br>Coba kata kunci lain, seperti linen atau dress.</div><button class="button button-outline" data-action="reset-search">Reset Filter</button>`;
}
function searchResult(product) { return `<button class="search-result" data-action="open-product" data-id="${product.id}"><img src="${photo(product.images[0], 180)}" alt=""><span><strong>${escapeHtml(product.name)}</strong><small>${escapeHtml(product.category)} · ${money(product.price)}</small></span>${icon("arrow")}</button>`; }
function quickAdd(product) {
  const productSizes = sizesFor(product);
  const available = productSizes.filter((size) => product.stock[size]);
  openSheet(`Pilih ukuran · ${escapeHtml(product.name)}`, `<p class="subtle-copy">Ukuran yang tersedia untuk ${escapeHtml(product.name)}.</p><div class="filter-size-grid">${productSizes.map((size) => `<button class="filter-size ${product.stock[size] ? "" : "is-disabled"}" ${product.stock[size] ? `data-action="quick-size" data-size="${size}" data-id="${product.id}"` : "disabled"}>${size}${product.stock[size] ? "" : " ·"}</button>`).join("")}</div>${available.length ? "" : `<p class="subtle-copy">Stok produk ini sedang habis.</p>`}`);
}
function addToCart(product, size) {
  const existing = state.cart.find((item) => item.productId === product.id && item.size === size);
  if (existing) existing.qty += 1;
  else state.cart.push({ productId: product.id, size, color: ["Natural", "Cocoa", "Olive"][state.selectedColor[product.id] || 0], qty: 1 });
  closeOverlay(); render(); toast(`${product.name} ukuran ${size} ditambahkan ke keranjang.`, "Lihat keranjang", () => setPage("cart"));
}
function openRestock(product, size) {
  openSheet(`Ingatkan saat restock`, `<p class="subtle-copy">${escapeHtml(product.name)} ukuran <strong>${size}</strong> sedang habis. Pilih cara kami mengabarimu.</p><div class="segmented" style="padding:0 0 12px"><button class="segment is-active" data-action="restock-channel" data-value="Email">Email</button><button class="segment" data-action="restock-channel" data-value="WhatsApp">WhatsApp</button></div><label class="field"><span id="restock-label">Alamat email</span><input id="restock-contact" type="email" placeholder="nama@email.com"></label><button class="button button-accent button-full" data-action="restock-submit">Beri tahu saya</button>`);
}
function sizeGuide() {
  const product = findProduct(state.productId);
  if (product.category === "Sepatu") {
    const footLengths = ["23.5", "24.2", "24.8", "25.5", "26.2"];
    openModal("Panduan ukuran sepatu", `<p class="subtle-copy">Ukur panjang telapak kaki dari tumit hingga ujung jari, lalu pilih ukuran terdekat.</p><table class="size-chart"><thead><tr><th>EU</th><th>Panjang kaki (cm)</th></tr></thead><tbody>${sizesFor(product).map((size, index) => `<tr><td><strong>${size}</strong></td><td>${footLengths[index] || "—"}</td></tr>`).join("")}</tbody></table><p class="subtle-copy">Jika berada di antara dua ukuran, pilih ukuran yang lebih besar.</p>`);
    return;
  }
  if (product.category === "Jam Tangan") {
    openModal("Panduan ukuran jam", `<p class="subtle-copy">Jam tangan ini menggunakan tali yang dapat disesuaikan. Ukuran One Size cocok untuk lingkar pergelangan sekitar 14–20 cm.</p><div class="fit-advisor"><strong>Tips mengukur</strong><p style="margin-top:7px">Lingkarkan pita ukur atau seutas tali dengan nyaman di sekitar pergelangan tangan.</p></div>`);
    return;
  }
  const unit = state.sizeUnit || "cm";
  const factor = unit === "inch" ? .3937 : 1;
  const dimension = (value) => `${Math.round(value * factor)}${unit === "cm" ? "" : '"'}`;
  openModal("Panduan ukuran", `<div class="detail-label" style="margin-top:0">Ukuran dalam ${unit}<button class="text-button" data-action="toggle-unit">${unit === "cm" ? "Ubah ke inch" : "Ubah ke cm"}</button></div><p class="subtle-copy">Gunakan ukuran tubuh sebagai panduan. Jika berada di antara dua ukuran, pilih ukuran yang lebih besar.</p><table class="size-chart"><thead><tr><th>Ukuran</th><th>Dada</th><th>Pinggang</th><th>Panggul</th></tr></thead><tbody>${sizesFor(product).map((size, index) => `<tr><td><strong>${size}</strong></td><td>${dimension(80 + index * 4)}</td><td>${dimension(64 + index * 4)}</td><td>${dimension(88 + index * 4)}</td></tr>`).join("")}</tbody></table><p class="subtle-copy">Semua ukuran dalam ${unit}. Toleransi produk ±1–2 cm.</p>`);
}
function restoreToast(productId, size) {
  const product = findProduct(productId);
  toast(`${product.name} dihapus dari keranjang.`, "Urungkan", () => {
    state.cart.push({ productId, size, color: "Natural", qty: 1 });
    render();
  });
}
async function checkoutNext() {
  if (state.checkoutStep < 2) { state.checkoutStep += 1; render(); window.scrollTo(0, 0); return; }
  if (state.user?.role !== "customer") {
    state.resumeCheckout = true;
    openAuthSheet("login");
    return;
  }
  try {
    const result = await apiRequest("/api/orders", {
      method: "POST",
      body: { items: state.cart, payment: state.payment, shipping: state.shipping, promo: state.promo ? "NJIE10" : "" },
    });
    if (!isValidOrder(result.order) || !isValidCatalog(result.products)) throw new Error("Respons pesanan dari server tidak valid.");
    products = result.products;
    orders = [result.order, ...orders.filter((order) => order.id !== result.order.id)];
    catalogChannel?.postMessage(products);
    state.lastOrderId = result.order.id;
    state.orderTab = result.order.status;
    state.cart = [];
    state.promo = false;
    state.checkoutStep = 3;
    render();
  } catch (error) {
    console.error("Checkout gagal diproses.", error);
    if (error.status === 401) {
      state.resumeCheckout = true;
      openAuthSheet("login");
      return;
    }
    toast(error.message || "Pesanan tidak dapat dibuat. Coba lagi.");
    if (error.status === 409) {
      try {
        const catalog = await apiRequest("/api/catalog");
        if (isValidCatalog(catalog.products)) products = catalog.products;
      } catch (refreshError) {
        console.error("Katalog terbaru gagal dimuat.", refreshError);
      }
      state.page = "cart";
      render();
    }
  }
}
document.addEventListener("click", async (event) => {
  const actionElement = event.target.closest("[data-action], [data-page]");
  if (!actionElement) return;
  const { action, page, id, category, index, value, type, size } = actionElement.dataset;
  if (page) { event.preventDefault(); setPage(page); return; }
  if (!action) return;
  event.preventDefault();
  const product = id ? findProduct(id) : null;
  switch (action) {
    case "open-auth": openAuthSheet(value); break;
    case "switch-account": openAuthSheet("login"); break;
    case "auth-mode": openAuthSheet(value); break;
    case "auth-submit": {
      const email = overlay.querySelector("#auth-email").value.trim();
      const password = overlay.querySelector("#auth-password").value;
      try {
        const result = await apiRequest(state.authMode === "register" ? "/api/register" : "/api/login", {
          method: "POST",
          body: { email, password, role: state.authMode === "admin-login" ? "admin" : "customer" },
        });
        const switchingAccount = state.user && state.user.id !== result.user.id;
        if (switchingAccount) {
          state.cart = [];
          state.wishlist = [];
          state.promo = false;
          state.resumeCheckout = false;
        }
        state.user = result.user;
        await loadOrders(state.user.role === "admin");
        closeOverlay();
        const resumeCheckout = state.resumeCheckout;
        state.resumeCheckout = false;
        render();
        updateAdminPolling();
        if (state.page === "admin" && state.user.role === "admin") await refreshAdminData();
        if (resumeCheckout) setPage("checkout");
        toast(state.authMode === "register"
          ? "Akun pelanggan berhasil dibuat."
          : `Masuk sebagai ${state.user.role === "admin" ? "admin" : "pelanggan"}: ${state.user.email}.`);
      } catch (error) {
        toast(error.message || "Autentikasi gagal. Coba lagi.");
      }
      break;
    }
    case "logout": {
      try {
        await apiRequest("/api/logout", { method: "POST", body: {} });
        state.user = null;
        orders = [];
        state.cart = [];
        state.wishlist = [];
        state.promo = false;
        state.resumeCheckout = false;
        state.page = "account";
        updateAdminPolling();
        render();
        toast("Kamu sudah keluar dari akun.");
      } catch (error) {
        toast(error.message || "Tidak dapat keluar dari akun.");
      }
      break;
    }
    case "admin-setup": {
      const email = document.querySelector("#admin-setup-email").value.trim();
      const password = document.querySelector("#admin-setup-password").value;
      try {
        const result = await apiRequest("/api/admin/setup", { method: "POST", body: { email, password } });
        if (state.user && state.user.id !== result.user.id) {
          state.cart = [];
          state.wishlist = [];
          state.promo = false;
        }
        state.user = result.user;
        state.adminSetupRequired = false;
        await loadOrders(true);
        render();
        updateAdminPolling();
        toast("Akun admin berhasil disiapkan.");
      } catch (error) {
        toast(error.message || "Akun admin tidak dapat disiapkan.");
      }
      break;
    }
    case "category": setCategory(category); break;
    case "open-product": state.search = ""; setPage("product", { productId: id }); break;
    case "wishlist":
      if (saved(id)) state.wishlist = state.wishlist.filter((item) => item !== id);
      else state.wishlist.push(id);
      render(); toast(saved(id) ? `${product.name} disimpan ke wishlist.` : `${product.name} dihapus dari wishlist.`); break;
    case "color-dot": state.selectedColor[id] = Number(index); render(); break;
    case "pdp-color": state.selectedColor[state.productId] = Number(index); render(); break;
    case "quick-add": quickAdd(product); break;
    case "quick-size": addToCart(product, size); break;
    case "pdp-size": state.selectedSize[state.productId] = size; render(); break;
    case "restock": openRestock(findProduct(state.productId), size); break;
    case "close-overlay": closeOverlay(); state.resumeCheckout = false; break;
    case "filter": openFilterSheet(); break;
    case "draft-size": {
      const current = state.draftFilters.sizes;
      state.draftFilters.sizes = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
      renderFilterSheet(); break;
    }
    case "draft-color": {
      const current = state.draftFilters.colors;
      state.draftFilters.colors = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
      renderFilterSheet(); break;
    }
    case "draft-category": state.draftCategory = state.draftCategory === value ? "Semua" : value; renderFilterSheet(); break;
    case "clear-draft": state.draftFilters = { sizes: [], colors: [], maxPrice: 2000000 }; state.draftCategory = "Semua"; renderFilterSheet(); break;
    case "apply-filter": state.filters = structuredClone(state.draftFilters); state.category = state.draftCategory; closeOverlay(); render(); break;
    case "remove-filter":
      if (type === "price") state.filters.maxPrice = 2000000;
      else state.filters[type] = state.filters[type].filter((item) => item !== value);
      render(); break;
    case "reset-filters": state.filters = { sizes: [], colors: [], maxPrice: 2000000 }; state.category = "Semua"; render(); break;
    case "look": state.lookIndex = Number(index); render(); break;
    case "look-add": {
      const selected = document.querySelector("#look-size").value.split(" ")[0];
      addToCart(product, selected); break;
    }
    case "buy-look": {
      const lookProducts = ["linen-shirt", "tailored-trouser", "sculptural-bag"].map(findProduct).filter((item) => item && sizesFor(item).some((size) => item.stock[size] > 0));
      if (!lookProducts.length) { toast("Item look ini sedang tidak tersedia."); break; }
      for (const item of lookProducts) {
        const selected = sizesFor(item).find((itemSize) => item.stock[itemSize]);
        const existing = state.cart.find((cartItem) => cartItem.productId === item.id && cartItem.size === selected);
        if (existing) existing.qty += 1;
        else state.cart.push({ productId: item.id, size: selected, color: "Natural", qty: 1 });
      }
      toast("Satu look lengkap ditambahkan ke keranjang.", "Lihat keranjang", () => setPage("cart")); render(); break;
    }
    case "gallery": state.galleryIndex = Number(index); render(); break;
    case "lightbox": openModal("Lihat detail produk", `<img class="lightbox-image" src="${photo(findProduct(state.productId).images[state.galleryIndex], 1200)}" alt="${findProduct(state.productId).name}">`); break;
    case "size-guide": sizeGuide(); break;
    case "toggle-unit": state.sizeUnit = state.sizeUnit === "cm" ? "inch" : "cm"; sizeGuide(); break;
    case "recommend-size": {
      const height = Number(document.querySelector("#fit-height").value);
      const weight = Number(document.querySelector("#fit-weight").value);
      if (!height || !weight) { toast("Isi tinggi dan berat badan untuk mendapat rekomendasi."); break; }
      const preference = document.querySelector("#fit-preference").value;
      const approximate = weight / ((height / 100) ** 2);
      let recommendation = approximate < 19 ? "S" : approximate < 23 ? "M" : approximate < 27 ? "L" : "XL";
      if (preference === "Fitted" && recommendation !== "XS") recommendation = sizes[Math.max(0, sizes.indexOf(recommendation) - 1)];
      if (preference === "Oversized" && recommendation !== "XL") recommendation = sizes[Math.min(4, sizes.indexOf(recommendation) + 1)];
      state.selectedSize[state.productId] = recommendation; render();
      document.querySelector("#fit-recommendation").textContent = `Rekomendasi kami: ukuran ${recommendation}. Pilih ukuran ini untuk melihat ketersediaan.`;
      break;
    }
    case "write-review": openSheet("Tulis ulasan", `<label class="field"><span>Rating</span><select><option>★★★★★ — Sempurna</option><option>★★★★☆ — Bagus</option><option>★★★☆☆ — Cukup</option></select></label><label class="field"><span>Ceritakan pengalamanmu</span><textarea placeholder="Bagaimana fit dan bahannya?"></textarea></label><button class="button button-accent button-full" data-action="submit-review">Kirim ulasan</button>`); break;
    case "submit-review": closeOverlay(); toast("Terima kasih! Ulasanmu berhasil dikirim."); break;
    case "review-filter": state.reviewPhotoOnly = false; state.reviewFilter = "Semua"; render(); break;
    case "review-photo": state.reviewPhotoOnly = true; render(); break;
    case "review-stars": state.reviewFilter = Number(value); render(); break;
    case "admin-order-filter": state.adminOrderFilter = value; render(); break;
    case "admin-stock-filter": state.adminStockFilter = value; render(); break;
    case "add-product": openAddProductSheet(); break;
    case "create-product": {
      const name = overlay.querySelector("#new-product-name").value.trim();
      const category = overlay.querySelector("#new-product-category").value;
      const price = Number(overlay.querySelector("#new-product-price").value);
      const image = overlay.querySelector("#new-product-image").value;
      if (!name || !Number.isInteger(price) || price <= 0) { toast("Isi nama dan harga produk dengan benar."); break; }
      const reservedImages = new Set([...reservedImageIds, ...products.flatMap((item) => item.images)]);
      const availableImages = [...new Set(productImagePool)].filter((candidate) => !reservedImages.has(candidate));
      if (!availableImages.includes(image)) { toast("Foto tersebut sudah dipakai. Pilih foto lain."); break; }
      let productId = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `produk-${Date.now()}`;
      const baseId = productId;
      let suffix = 2;
      while (products.some((item) => item.id === productId)) productId = `${baseId}-${suffix++}`;
      const gallery = [image, ...availableImages.filter((candidate) => candidate !== image)].slice(0, 3);
      const newSizes = category === "Sepatu" ? ["38", "39", "40", "41", "42"] : category === "Jam Tangan" ? ["One Size"] : sizes;
      const initialStock = Object.fromEntries(newSizes.map((productSize) => [productSize, productSize === "One Size" ? 5 : 3]));
      const newProduct = { id: productId, name, category, price, oldPrice: 0, badge: "NEW", rating: "0.0", reviews: 0, colors: ["#eee8df", "#a05d48"], images: gallery, sizes: newSizes, stock: initialStock, description: `${name} dirancang untuk menemani keseharian dengan nyaman.` };
      products.push(newProduct);
      if (await saveCatalog()) { closeOverlay(); render(); toast(`${name} berhasil ditambahkan ke katalog.`); }
      else products.pop();
      break;
    }
    case "delete-product": {
      if (products.length <= 1) { toast("Katalog harus memiliki minimal satu produk."); break; }
      if (!window.confirm(`Hapus ${product.name} dari katalog?`)) break;
      const previousProducts = products;
      const previousCart = state.cart;
      const previousWishlist = state.wishlist;
      products = products.filter((item) => item.id !== id);
      state.cart = state.cart.filter((item) => item.productId !== id);
      state.wishlist = state.wishlist.filter((item) => item !== id);
      if (await saveCatalog()) { render(); toast(`${product.name} dihapus dari katalog.`); }
      else { products = previousProducts; state.cart = previousCart; state.wishlist = previousWishlist; }
      break;
    }
    case "add-cart": {
      const selected = state.selectedSize[id];
      if (!selected) { toast("Pilih ukuran terlebih dahulu."); document.querySelector(".detail-label .text-button")?.scrollIntoView({ behavior: "smooth", block: "center" }); break; }
      if (!product.stock[selected]) { openRestock(product, selected); break; }
      addToCart(product, selected); break;
    }
    case "wish-filter": state.wishFilter = value; render(); break;
    case "remove-cart": {
      const removed = state.cart.find((item) => item.productId === id && item.size === size);
      state.cart = state.cart.filter((item) => !(item.productId === id && item.size === size));
      render(); if (removed) restoreToast(id, size); break;
    }
    case "quantity": {
      const item = state.cart.find((entry) => entry.productId === id && entry.size === size);
      if (item) item.qty = Math.max(1, item.qty + Number(actionElement.dataset.delta));
      render(); break;
    }
    case "apply-promo": {
      const code = document.querySelector("#promo-code").value.trim().toUpperCase();
      if (state.promo) { state.promo = false; render(); break; }
      if (code !== "NJIE10") { toast("Kode tidak valid. Coba NJIE10."); break; }
      if (cartTotals().subtotal < 500000) { toast("Belanja minimum Rp 500.000 untuk menggunakan kode ini."); break; }
      state.promo = true; render(); toast("Kode NJIE10 berhasil dipakai."); break;
    }
    case "checkout":
      state.checkoutStep = 0;
      if (state.user?.role !== "customer") { state.resumeCheckout = true; openAuthSheet("login"); }
      else setPage("checkout");
      break;
    case "checkout-back": if (state.checkoutStep > 0) { state.checkoutStep -= 1; render(); } else setPage("cart"); break;
    case "checkout-next": checkoutNext(); break;
    case "shipping": state.shipping = value; render(); break;
    case "payment": state.payment = value; render(); break;
    case "address-select": state.address = "Rumah · Jl. Kemang Raya No. 18, Jakarta Selatan"; render(); break;
    case "address-form": openSheet("Alamat pengiriman", `<label class="field"><span>Nama penerima</span><input value="Rani Kusuma"></label><label class="field"><span>Nomor telepon</span><input value="+62 812 3456 7890"></label><label class="field"><span>Alamat lengkap</span><textarea>Jl. Kemang Raya No. 18, Jakarta Selatan</textarea></label><label class="field"><span>Label alamat</span><select><option>Rumah</option><option>Kantor</option></select></label><button class="button button-accent button-full" data-action="save-address">Simpan alamat</button>`); break;
    case "save-address": state.address = document.querySelector(".sheet textarea").value; closeOverlay(); render(); toast("Alamat pengiriman berhasil disimpan."); break;
    case "view-orders": state.orderTab = "Diproses"; setPage("account"); break;
    case "order-tab": state.orderTab = value; render(); break;
    case "track": {
      const order = orders.find((item) => item.id === id);
      if (!order) { toast("Pesanan tidak ditemukan."); break; }
      const created = formatOrderDate(order.createdAt);
      const steps = [["Pesanan dibuat", created], ["Pembayaran dikonfirmasi", order.payment], ["Paket dalam perjalanan", order.status === "Dikirim" || order.status === "Selesai" ? "Dalam pengiriman" : "Menunggu diproses"], ["Pesanan diterima", order.status === "Selesai" ? "Selesai" : "Menunggu diterima"]];
      openModal("Lacak pengiriman", `<p class="subtle-copy">Pesanan #${escapeHtml(order.id)} · Pengiriman ${escapeHtml(order.shipping)}</p>${steps.map(([title, time], i) => `<div class="tracking-step ${i < (order.status === "Dikirim" ? 3 : order.status === "Selesai" ? 4 : 2) ? "is-done" : ""}"><span class="tracking-dot"></span><div><strong>${title}</strong><p>${escapeHtml(time)}</p></div></div>`).join("")}`);
      break;
    }
    case "received":
      if (await updateOrderStatus(id, "Selesai")) { state.orderTab = "Selesai"; render(); toast("Pesanan ditandai telah diterima. Terima kasih!"); }
      break;
    case "buy-again": {
      const order = orders.find((item) => item.id === id);
      const item = order?.items.find((entry) => {
        const orderProduct = findProduct(entry.productId);
        return orderProduct?.stock[entry.size] > 0;
      });
      if (item) addToCart(findProduct(item.productId), item.size);
      else toast("Produk pada pesanan ini sedang habis. Silakan pilih produk lain.");
      break;
    }
    case "return":
      state.pendingReturnOrderId = id;
      openSheet("Ajukan retur / tukar", `<p class="subtle-copy">Pesanan dapat ditukar dalam 14 hari sejak barang diterima.</p><label class="field"><span>Pilih alasan</span><select><option>Ukuran kurang pas</option><option>Warna tidak sesuai</option><option>Produk rusak</option></select></label><label class="field"><span>Jenis permintaan</span><select><option>Tukar ukuran</option><option>Retur dana</option></select></label><button class="button button-accent button-full" data-action="submit-return">Lanjutkan pengajuan</button>`);
      break;
    case "submit-return":
      if (state.pendingReturnOrderId && await updateOrderStatus(state.pendingReturnOrderId, "Retur/Dibatalkan")) {
        closeOverlay(); state.orderTab = "Retur/Dibatalkan"; render(); toast("Pengajuan retur diterima. Tim kami akan menghubungimu.");
      }
      state.pendingReturnOrderId = null;
      break;
    case "toast": toast(actionElement.dataset.message); break;
    case "search-term": {
      const searchInput = overlay.querySelector("#search-input");
      searchInput.value = value; state.search = value;
      overlay.querySelector("#search-results").innerHTML = searchContent(value); break;
    }
    case "clear-search": {
      const searchInput = overlay.querySelector("#search-input");
      searchInput.value = ""; state.search = "";
      overlay.querySelector("#search-results").innerHTML = searchContent(""); searchInput.focus(); break;
    }
    case "reset-search": {
      const searchInput = overlay.querySelector("#search-input");
      searchInput.value = ""; state.search = "";
      overlay.querySelector("#search-results").innerHTML = searchContent(""); searchInput.focus(); break;
    }
    case "restock-channel": {
      overlay.querySelectorAll("[data-action='restock-channel']").forEach((button) => button.classList.toggle("is-active", button === actionElement));
      const channel = value;
      const input = overlay.querySelector("#restock-contact");
      input.type = channel === "Email" ? "email" : "tel";
      input.placeholder = channel === "Email" ? "nama@email.com" : "+62 812 3456 7890";
      overlay.querySelector("#restock-label").textContent = channel === "Email" ? "Alamat email" : "Nomor WhatsApp";
      break;
    }
    case "restock-submit": {
      const contact = overlay.querySelector("#restock-contact").value.trim();
      if (!contact) { toast("Masukkan email atau nomor WhatsApp terlebih dahulu."); break; }
      closeOverlay(); toast("Siap! Kami akan memberi kabar saat ukuran tersedia."); break;
    }
  }
});
document.addEventListener("change", async (event) => {
  if (event.target.id === "sort-select") { state.sort = event.target.value; render(); }
  const { adminPrice, adminStock, adminOrderStatus, size } = event.target.dataset;
  if (adminOrderStatus) {
    if (!await updateOrderStatus(adminOrderStatus, event.target.value)) return;
    render(); toast("Status pesanan berhasil diperbarui.");
    return;
  }
  if (adminPrice) {
    state.adminExpandedId = adminPrice;
    const product = findProduct(adminPrice);
    const price = Number(event.target.value);
    if (!product || !Number.isInteger(price) || price <= 0) { toast("Harga harus berupa angka lebih besar dari nol."); render(); return; }
    const previousPrice = product.price;
    product.price = price;
    if (await saveCatalog()) { render(); toast("Harga berhasil diperbarui di toko."); }
    else { product.price = previousPrice; render(); }
  }
  if (adminStock) {
    state.adminExpandedId = adminStock;
    const product = findProduct(adminStock);
    const quantity = Number(event.target.value);
    if (!product || !Number.isInteger(quantity) || quantity < 0) { toast("Stok harus berupa bilangan bulat nol atau lebih."); render(); return; }
    const previousQuantity = product.stock[size];
    product.stock[size] = quantity;
    if (await saveCatalog()) { render(); toast(`Stok ukuran ${size} berhasil diperbarui.`); }
    else { product.stock[size] = previousQuantity; render(); }
  }
});
document.addEventListener("input", (event) => {
  if (event.target.id !== "price-range" || !state.draftFilters) return;
  state.draftFilters.maxPrice = Number(event.target.value);
  overlay.querySelector("#range-value").textContent = money(state.draftFilters.maxPrice);
  overlay.querySelector("#match-count").textContent = countDraftMatches();
  overlay.querySelector('[data-action="apply-filter"]').textContent = `Terapkan (${countDraftMatches()})`;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && overlay.innerHTML) { closeOverlay(); state.resumeCheckout = false; }
  if (event.key === "Enter" && ["auth-email", "auth-password"].includes(event.target.id)) {
    event.preventDefault();
    overlay.querySelector('[data-action="auth-submit"]')?.click();
  }
  if (event.key === "Enter" && ["admin-setup-email", "admin-setup-password"].includes(event.target.id)) {
    event.preventDefault();
    document.querySelector('[data-action="admin-setup"]')?.click();
  }
  if (state.page === "product" && ["ArrowRight", "ArrowLeft"].includes(event.key) && !overlay.innerHTML) {
    const product = findProduct(state.productId);
    state.galleryIndex = (state.galleryIndex + (event.key === "ArrowRight" ? 1 : product.images.length - 1)) % product.images.length;
    render();
  }
});
let touchStartX = 0;
app.addEventListener("touchstart", (event) => {
  if (state.page === "product" && event.touches.length === 1) touchStartX = event.touches[0].clientX;
}, { passive: true });
app.addEventListener("touchend", (event) => {
  if (state.page !== "product" || !touchStartX || !event.changedTouches.length) return;
  const delta = event.changedTouches[0].clientX - touchStartX;
  touchStartX = 0;
  if (Math.abs(delta) < 45) return;
  const product = findProduct(state.productId);
  state.galleryIndex = (state.galleryIndex + (delta < 0 ? 1 : product.images.length - 1)) % product.images.length;
  render();
}, { passive: true });
app.addEventListener("toggle", (event) => {
  const productCard = event.target.closest?.("[data-admin-product]");
  if (productCard) state.adminExpandedId = productCard.open ? productCard.dataset.adminProduct : "";
}, true);
document.querySelector("#search-open").addEventListener("click", openSearch);
document.querySelector("#cart-open").addEventListener("click", () => setPage("cart"));
document.querySelector("#back-button").addEventListener("click", () => {
  if (state.page === "checkout") setPage("cart");
  else setPage(state.previousPage || "home");
});
document.querySelectorAll(".nav-item").forEach((button) => button.addEventListener("click", () => setPage(button.dataset.page)));
async function initializeApp() {
  render();
  try {
    const [session, catalog] = await Promise.all([
      apiRequest("/api/session"),
      apiRequest("/api/catalog"),
    ]);
    if (!isValidCatalog(catalog.products)) throw new Error("Katalog server tidak valid.");
    products = catalog.products;
    state.user = session.user;
    state.adminSetupRequired = Boolean(session.adminSetupRequired);
    if (state.user) await loadOrders();
  } catch (error) {
    console.error("Koneksi ke server Njie Fashion gagal.", error);
    toast("Tidak dapat terhubung ke server. Jalankan website melalui server Node.");
  }
  state.isLoading = false;
  render();
}
initializeApp();
