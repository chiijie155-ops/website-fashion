const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { promisify } = require("node:util");
const { randomBytes, scrypt, timingSafeEqual } = require("node:crypto");
const { Pool } = require("pg");

const scryptAsync = promisify(scrypt);
const root = __dirname;
const cookieName = "njie_session";
const sessionLifetime = 12 * 60 * 60 * 1000;
const orderStatuses = ["Belum Bayar", "Diproses", "Dikirim", "Selesai", "Retur/Dibatalkan"];
const shippingPrices = { "Same-Day": 35000, Ekspres: 22000, Reguler: 12000 };
const vercelRuntime = process.env.VERCEL === "1";

function loadEnvironment() {
  const file = path.join(root, ".env");
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (!match || process.env[match[1]] !== undefined) continue;
    process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2");
  }
}
loadEnvironment();

const dataDirectory = path.resolve(root, process.env.NJIE_DATA_DIR || ".njie-data");
const storePath = path.join(dataDirectory, "store.json");
const seedProducts = JSON.parse(fs.readFileSync(path.join(root, "catalog.seed.json"), "utf8"));
const database = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL, max: 1, connectionTimeoutMillis: 10000 })
  : null;
let store;
if (vercelRuntime) {
  store = { products: seedProducts, orders: [], users: [] };
} else {
  fs.mkdirSync(dataDirectory, { recursive: true });
  if (fs.existsSync(storePath)) {
    store = JSON.parse(fs.readFileSync(storePath, "utf8"));
    if (!store || !Array.isArray(store.products) || !Array.isArray(store.orders) || !Array.isArray(store.users)) {
      throw new Error("Data store .njie-data/store.json tidak valid.");
    }
  } else {
    store = { products: seedProducts, orders: [], users: [] };
    persistStore();
  }
}

function persistStore() {
  if (vercelRuntime) return;
  const temporaryPath = `${storePath}.${process.pid}.tmp`;
  fs.writeFileSync(temporaryPath, JSON.stringify(store, null, 2), { mode: 0o600 });
  fs.renameSync(temporaryPath, storePath);
}

let sessions = new Map();
let loginAttempts = new Map();

function sendJson(response, status, payload, headers = {}) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...headers,
  });
  response.end(JSON.stringify(payload));
}
function fail(response, status, message) {
  sendJson(response, status, { error: message });
}
function parseCookies(header = "") {
  return Object.fromEntries(header.split(";").map((part) => {
    const separator = part.indexOf("=");
    return separator < 0 ? ["", ""] : [part.slice(0, separator).trim(), decodeURIComponent(part.slice(separator + 1).trim())];
  }).filter(([key]) => key));
}
function requestUser(request) {
  const token = parseCookies(request.headers.cookie)[cookieName];
  const session = token && sessions.get(token);
  if (!session) return null;
  if (session.expiresAt <= Date.now()) {
    sessions.delete(token);
    return null;
  }
  const user = store.users.find((candidate) => candidate.id === session.userId);
  return user ? { id: user.id, email: user.email, role: user.role } : null;
}
function setSession(response, user) {
  const token = randomBytes(32).toString("hex");
  sessions.set(token, { userId: user.id, expiresAt: Date.now() + sessionLifetime });
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  response.setHeader("Set-Cookie", `${cookieName}=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${sessionLifetime / 1000}${secure}`);
}
function clearSession(request, response) {
  const token = parseCookies(request.headers.cookie)[cookieName];
  if (token) sessions.delete(token);
  response.setHeader("Set-Cookie", `${cookieName}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0`);
}
function requireUser(request, response) {
  const user = requestUser(request);
  if (!user) fail(response, 401, "Silakan masuk terlebih dahulu.");
  return user;
}
function requireAdmin(request, response) {
  const user = requireUser(request, response);
  if (user && user.role !== "admin") {
    fail(response, 403, "Akses khusus admin.");
    return null;
  }
  return user;
}
function requireCustomer(request, response) {
  const user = requireUser(request, response);
  if (user && user.role !== "customer") {
    fail(response, 403, "Silakan masuk dengan akun pelanggan.");
    return null;
  }
  return user;
}
function isSameOrigin(request) {
  const origin = request.headers.origin;
  if (!origin) return false;
  try {
    const protocol = process.env.NODE_ENV === "production" ? "https:" : "http:";
    return new URL(origin).origin === `${protocol}//${request.headers.host}`;
  } catch {
    return false;
  }
}
function readBody(request) {
  return new Promise((resolve, reject) => {
    if (request.body !== undefined) {
      if (request.body && typeof request.body === "object" && !Buffer.isBuffer(request.body)) {
        resolve(request.body);
        return;
      }
      const body = Buffer.isBuffer(request.body) ? request.body.toString("utf8") : String(request.body || "");
      try {
        resolve(JSON.parse(body || "{}"));
      } catch {
        reject(Object.assign(new Error("Format JSON tidak valid."), { status: 400 }));
      }
      return;
    }
    const chunks = [];
    let length = 0;
    request.on("data", (chunk) => {
      length += chunk.length;
      if (length > 256 * 1024) {
        reject(Object.assign(new Error("Permintaan terlalu besar."), { status: 413 }));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"));
      } catch {
        reject(Object.assign(new Error("Format JSON tidak valid."), { status: 400 }));
      }
    });
    request.on("error", reject);
  });
}
function validEmail(value) {
  return typeof value === "string" && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
function normalizeEmail(value) {
  return value.trim().toLowerCase();
}
async function passwordRecord(password) {
  const salt = randomBytes(16);
  const hash = await scryptAsync(password, salt, 64);
  return { salt: salt.toString("hex"), hash: Buffer.from(hash).toString("hex") };
}
async function verifyPassword(password, record) {
  const expected = Buffer.from(record.hash, "hex");
  const actual = Buffer.from(await scryptAsync(password, Buffer.from(record.salt, "hex"), expected.length));
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
function rateLimited(request, response) {
  const key = request.socket.remoteAddress || "unknown";
  const now = Date.now();
  const attempts = (loginAttempts.get(key) || []).filter((time) => now - time < 15 * 60 * 1000);
  if (attempts.length >= 12) {
    fail(response, 429, "Terlalu banyak percobaan. Coba lagi beberapa menit.");
    return true;
  }
  attempts.push(now);
  loginAttempts.set(key, attempts);
  return false;
}
function validCatalog(catalog) {
  if (!Array.isArray(catalog) || !catalog.length || catalog.length > 500) return false;
  const ids = new Set();
  const images = new Set();
  for (const product of catalog) {
    const sizes = Array.isArray(product?.sizes) ? product.sizes : ["XS", "S", "M", "L", "XL"];
    if (!product || typeof product.id !== "string" || !/^[a-z0-9-]+$/.test(product.id) || ids.has(product.id)
      || typeof product.name !== "string" || !product.name.trim() || product.name.length > 60
      || !Number.isInteger(product.price) || product.price < 1
      || !Array.isArray(product.images) || !product.images.length
      || !Array.isArray(product.colors) || !product.stock || !sizes.length
      || sizes.some((size) => typeof size !== "string" || !Number.isInteger(product.stock[size]) || product.stock[size] < 0)) return false;
    ids.add(product.id);
    for (const image of product.images) {
      if (typeof image !== "string" || !/^photo-[\w-]+$/.test(image) || images.has(image)) return false;
      images.add(image);
    }
  }
  return true;
}
function createOrderId() {
  return `NJF-${Date.now()}-${randomBytes(2).toString("hex").toUpperCase()}`;
}
function publicOrder(order) {
  return { ...order };
}
function contentType(file) {
  return file.endsWith(".js") ? "text/javascript; charset=utf-8"
    : file.endsWith(".css") ? "text/css; charset=utf-8"
      : file.endsWith(".json") ? "application/json; charset=utf-8" : "text/html; charset=utf-8";
}

let databaseReady;
async function ensureDatabase() {
  if (!database) throw new Error("DATABASE_URL belum diatur pada environment Vercel.");
  if (!databaseReady) {
    databaseReady = (async () => {
      await database.query(`
        CREATE TABLE IF NOT EXISTS njie_app_state (
          id smallint PRIMARY KEY CHECK (id = 1),
          payload jsonb NOT NULL
        )
      `);
      const initialState = {
        store: { products: seedProducts, orders: [], users: [] },
        sessions: [],
        loginAttempts: [],
      };
      await database.query(
        "INSERT INTO njie_app_state (id, payload) VALUES (1, $1::jsonb) ON CONFLICT (id) DO NOTHING",
        [JSON.stringify(initialState)],
      );

      const emailValue = process.env.ADMIN_EMAIL;
      const password = process.env.ADMIN_PASSWORD;
      if (!emailValue && !password) return;
      if (!validEmail(emailValue) || typeof password !== "string" || password.length < 14 || password.length > 128) {
        throw new Error("ADMIN_EMAIL harus valid dan ADMIN_PASSWORD minimal 14 karakter.");
      }

      const client = await database.connect();
      try {
        await client.query("BEGIN");
        const result = await client.query("SELECT payload FROM njie_app_state WHERE id = 1 FOR UPDATE");
        const state = result.rows[0].payload;
        const email = normalizeEmail(emailValue);
        const existing = state.store.users.find((user) => user.email === email);
        if (existing && existing.role !== "admin") {
          throw new Error("Email admin sudah digunakan akun pelanggan. Gunakan email admin yang berbeda.");
        }
        const credentials = await passwordRecord(password);
        const admin = existing
          ? { ...existing, ...credentials }
          : { id: randomBytes(16).toString("hex"), email, role: "admin", ...credentials, createdAt: new Date().toISOString() };
        state.store.users = state.store.users.filter((user) => user.email !== email);
        state.store.users.push(admin);
        await client.query("UPDATE njie_app_state SET payload = $1::jsonb WHERE id = 1", [JSON.stringify(state)]);
        await client.query("COMMIT");
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
    })().catch((error) => {
      databaseReady = null;
      throw error;
    });
  }
  await databaseReady;
}

let vercelRequestQueue = Promise.resolve();
function bufferedResponse() {
  let status = 200;
  let body = "";
  let ended = false;
  const headers = {};
  return {
    setHeader(name, value) { headers[name] = value; },
    writeHead(statusCode, responseHeaders = {}) {
      status = statusCode;
      Object.assign(headers, responseHeaders);
      return this;
    },
    end(chunk = "") {
      body += Buffer.isBuffer(chunk) ? chunk.toString("utf8") : String(chunk);
      ended = true;
    },
    get headersSent() { return ended; },
    get destroyed() { return false; },
    flush(response) {
      response.writeHead(status, headers);
      response.end(body);
    },
  };
}

async function handleVercelApi(request, response) {
  if (!database) {
    fail(response, 503, "Backend belum dikonfigurasi. Tambahkan DATABASE_URL di Vercel.");
    return;
  }

  let releaseQueue;
  const previousRequest = vercelRequestQueue;
  vercelRequestQueue = new Promise((resolve) => { releaseQueue = resolve; });
  await previousRequest;

  let client;
  let transactionStarted = false;
  const output = bufferedResponse();
  output.setHeader("X-Frame-Options", "DENY");
  output.setHeader("Referrer-Policy", "same-origin");
  try {
    await ensureDatabase();
    client = await database.connect();
    await client.query("BEGIN");
    transactionStarted = true;
    const isMutation = ["POST", "PUT", "PATCH", "DELETE"].includes(request.method);
    const stateResult = await client.query(
      `SELECT payload FROM njie_app_state WHERE id = 1${isMutation ? " FOR UPDATE" : ""}`,
    );
    const state = stateResult.rows[0].payload;
    store = state.store;
    sessions = new Map(state.sessions || []);
    loginAttempts = new Map(state.loginAttempts || []);

    const url = new URL(request.url, `https://${request.headers.host || "localhost"}`);
    await handleApi(request, output, url);

    if (isMutation) {
      await client.query(
        "UPDATE njie_app_state SET payload = $1::jsonb WHERE id = 1",
        [JSON.stringify({ store, sessions: [...sessions], loginAttempts: [...loginAttempts] })],
      );
    }
    await client.query("COMMIT");
    transactionStarted = false;
    output.flush(response);
  } catch (error) {
    if (transactionStarted && client) {
      try {
        await client.query("ROLLBACK");
      } catch (rollbackError) {
        console.error("Rollback database gagal.", rollbackError);
      }
    }
    console.error("Permintaan API Vercel gagal diproses.", error);
    if (!response.headersSent && !response.destroyed) {
      fail(response, error.status || 500, error.status ? error.message : "Terjadi kesalahan server.");
    }
  } finally {
    client?.release();
    releaseQueue();
  }
}

async function handleApi(request, response, url) {
  const method = request.method;
  const pathname = url.pathname;
  if (["POST", "PUT", "PATCH", "DELETE"].includes(method) && !isSameOrigin(request)) {
    fail(response, 403, "Asal permintaan tidak diizinkan.");
    return;
  }

  if (method === "GET" && pathname === "/api/session") {
    const user = requestUser(request);
    sendJson(response, 200, { user, adminSetupRequired: !store.users.some((candidate) => candidate.role === "admin") });
    return;
  }
  if (method === "GET" && pathname === "/api/catalog") {
    sendJson(response, 200, { products: store.products });
    return;
  }
  if (method === "POST" && pathname === "/api/register") {
    if (rateLimited(request, response)) return;
    const body = await readBody(request);
    if (!validEmail(body.email) || typeof body.password !== "string" || body.password.length < 10 || body.password.length > 128) {
      fail(response, 400, "Masukkan email valid dan sandi minimal 10 karakter.");
      return;
    }
    const email = normalizeEmail(body.email);
    if (store.users.some((user) => user.email === email)) {
      fail(response, 409, "Email sudah terdaftar. Silakan masuk atau gunakan email lain.");
      return;
    }
    const credentials = await passwordRecord(body.password);
    if (store.users.some((user) => user.email === email)) {
      fail(response, 409, "Email sudah terdaftar. Silakan masuk atau gunakan email lain.");
      return;
    }
    const user = { id: randomBytes(16).toString("hex"), email, role: "customer", ...credentials, createdAt: new Date().toISOString() };
    store.users.push(user);
    persistStore();
    clearSession(request, response);
    setSession(response, user);
    sendJson(response, 201, { user: { id: user.id, email: user.email, role: user.role } });
    return;
  }
  if (method === "POST" && pathname === "/api/login") {
    if (rateLimited(request, response)) return;
    const body = await readBody(request);
    if (!validEmail(body.email) || typeof body.password !== "string" || !["customer", "admin"].includes(body.role)) {
      fail(response, 400, "Email atau sandi tidak valid.");
      return;
    }
    const email = normalizeEmail(body.email);
    const user = store.users.find((candidate) => candidate.email === email);
    if (!user || user.role !== body.role || !(await verifyPassword(body.password, user))) {
      fail(response, 401, "Email, sandi, atau jenis akun tidak sesuai.");
      return;
    }
    clearSession(request, response);
    setSession(response, user);
    sendJson(response, 200, { user: { id: user.id, email: user.email, role: user.role } });
    return;
  }
  if (method === "POST" && pathname === "/api/logout") {
    clearSession(request, response);
    sendJson(response, 200, { ok: true });
    return;
  }
  if (method === "POST" && pathname === "/api/admin/setup") {
    if (store.users.some((candidate) => candidate.role === "admin")) {
      fail(response, 409, "Admin sudah disiapkan.");
      return;
    }
    const body = await readBody(request);
    if (!validEmail(body.email) || typeof body.password !== "string" || body.password.length < 14 || body.password.length > 128) {
      fail(response, 400, "Gunakan email valid dan sandi admin minimal 14 karakter.");
      return;
    }
    const email = normalizeEmail(body.email);
    if (store.users.some((candidate) => candidate.email === email)) {
      fail(response, 409, "Email tersebut sudah digunakan akun pelanggan. Gunakan email admin yang berbeda.");
      return;
    }
    if (store.users.some((candidate) => candidate.role === "admin")) {
      fail(response, 409, "Admin sudah disiapkan.");
      return;
    }
    const credentials = await passwordRecord(body.password);
    const admin = { id: randomBytes(16).toString("hex"), email, role: "admin", ...credentials, createdAt: new Date().toISOString() };
    store.users.push(admin);
    persistStore();
    clearSession(request, response);
    setSession(response, admin);
    sendJson(response, 201, { user: { id: admin.id, email: admin.email, role: admin.role } });
    return;
  }
  if (method === "GET" && pathname === "/api/orders") {
    const user = requireCustomer(request, response);
    if (user) sendJson(response, 200, { orders: store.orders.filter((order) => order.userId === user.id).map(publicOrder) });
    return;
  }
  if (method === "POST" && pathname === "/api/orders") {
    const user = requireCustomer(request, response);
    if (!user) return;
    const body = await readBody(request);
    if (!Array.isArray(body.items) || !body.items.length || body.items.length > 50 || !shippingPrices[body.shipping]) {
      fail(response, 400, "Isi keranjang atau pilihan pengiriman tidak valid.");
      return;
    }
    const items = [];
    for (const requested of body.items) {
      const product = store.products.find((candidate) => candidate.id === requested.productId);
      const quantity = requested.qty;
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 50
        || typeof requested.size !== "string" || !Number.isInteger(product.stock[requested.size])
        || product.stock[requested.size] < quantity) {
        fail(response, 409, "Stok berubah atau tidak mencukupi. Periksa kembali keranjang.");
        return;
      }
      items.push({
        productId: product.id,
        size: requested.size,
        color: typeof requested.color === "string" ? requested.color.slice(0, 40) : "Natural",
        qty: quantity,
        unitPrice: product.price,
      });
    }
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const discount = body.promo === "NJIE10" && subtotal >= 500000 ? Math.min(75000, Math.round(subtotal * 0.1)) : 0;
    const order = {
      id: createOrderId(), userId: user.id, customer: user.email, status: "Diproses",
      payment: typeof body.payment === "string" ? body.payment.slice(0, 60) : "Belum dipilih",
      shipping: body.shipping, createdAt: new Date().toISOString(),
      total: subtotal - discount + shippingPrices[body.shipping], items,
    };
    for (const item of items) {
      const product = store.products.find((candidate) => candidate.id === item.productId);
      product.stock[item.size] -= item.qty;
    }
    store.orders.unshift(order);
    persistStore();
    sendJson(response, 201, { order: publicOrder(order), products: store.products });
    return;
  }
  const customerOrderMatch = pathname.match(/^\/api\/orders\/([^/]+)$/);
  if (method === "PATCH" && customerOrderMatch) {
    const user = requireCustomer(request, response);
    if (!user) return;
    const body = await readBody(request);
    const order = store.orders.find((candidate) => candidate.id === decodeURIComponent(customerOrderMatch[1]));
    if (!order) { fail(response, 404, "Pesanan tidak ditemukan."); return; }
    if (order.userId !== user.id) { fail(response, 403, "Tidak dapat mengubah pesanan akun lain."); return; }
    const allowedCustomerStatuses = ["Selesai", "Retur/Dibatalkan"];
    if (!allowedCustomerStatuses.includes(body.status)) {
      fail(response, 400, "Status pesanan tidak valid.");
      return;
    }
    order.status = body.status;
    persistStore();
    sendJson(response, 200, { order: publicOrder(order) });
    return;
  }
  if (method === "GET" && pathname === "/api/admin/orders") {
    if (!requireAdmin(request, response)) return;
    sendJson(response, 200, { orders: store.orders.map(publicOrder) });
    return;
  }
  const adminOrderMatch = pathname.match(/^\/api\/admin\/orders\/([^/]+)$/);
  if (method === "PATCH" && adminOrderMatch) {
    if (!requireAdmin(request, response)) return;
    const body = await readBody(request);
    if (!orderStatuses.includes(body.status)) { fail(response, 400, "Status pesanan tidak valid."); return; }
    const order = store.orders.find((candidate) => candidate.id === decodeURIComponent(adminOrderMatch[1]));
    if (!order) { fail(response, 404, "Pesanan tidak ditemukan."); return; }
    order.status = body.status;
    persistStore();
    sendJson(response, 200, { order: publicOrder(order) });
    return;
  }
  if (method === "PUT" && pathname === "/api/admin/catalog") {
    if (!requireAdmin(request, response)) return;
    const body = await readBody(request);
    if (!validCatalog(body.products)) { fail(response, 400, "Data katalog tidak valid."); return; }
    store.products = body.products;
    persistStore();
    sendJson(response, 200, { products: store.products });
    return;
  }
  fail(response, 404, "Endpoint tidak ditemukan.");
}

async function initializeAdminFromEnvironment() {
  const emailValue = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!emailValue && !password) return;
  if (!validEmail(emailValue) || typeof password !== "string" || password.length < 14 || password.length > 128) {
    throw new Error("ADMIN_EMAIL harus valid dan ADMIN_PASSWORD minimal 14 karakter.");
  }
  const email = normalizeEmail(emailValue);
  const existing = store.users.find((user) => user.email === email);
  if (existing && existing.role !== "admin") {
    throw new Error("Email admin sudah digunakan akun pelanggan. Gunakan email admin yang berbeda.");
  }
  const credentials = await passwordRecord(password);
  const admin = existing
    ? { ...existing, ...credentials }
    : { id: randomBytes(16).toString("hex"), email, role: "admin", ...credentials, createdAt: new Date().toISOString() };
  store.users = store.users.filter((user) => user.email !== email);
  store.users.push(admin);
  persistStore();
}

const server = http.createServer(async (request, response) => {
  response.setHeader("X-Frame-Options", "DENY");
  response.setHeader("Referrer-Policy", "same-origin");
  const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
  try {
    if (url.pathname.startsWith("/api/")) {
      await handleApi(request, response, url);
      return;
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      fail(response, 405, "Metode tidak diizinkan.");
      return;
    }
    const requested = url.pathname === "/" ? "index.html" : path.basename(url.pathname);
    if (!["index.html", "app.js", "styles.css"].includes(requested)) {
      fail(response, 404, "File tidak ditemukan.");
      return;
    }
    const file = path.join(root, requested);
    response.writeHead(200, {
      "Content-Type": contentType(file),
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-cache",
    });
    if (request.method === "HEAD") response.end();
    else fs.createReadStream(file).pipe(response);
  } catch (error) {
    if (response.headersSent || response.destroyed) return;
    console.error("Permintaan gagal diproses.", error);
    fail(response, error.status || 500, error.status ? error.message : "Terjadi kesalahan server.");
  }
});

module.exports = { handleVercelApi };

if (require.main === module) {
  initializeAdminFromEnvironment().then(() => {
    const host = process.env.HOST || "127.0.0.1";
    const port = Number(process.env.PORT || 8000);
    server.listen(port, host, () => {
      console.log(`Njie Fashion berjalan pada http://${host}:${port}`);
      if (!store.users.some((user) => user.role === "admin")) {
        console.log("Admin belum disiapkan. Buka tab Admin dan buat sandi admin pertama.");
      }
    });
  }).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
