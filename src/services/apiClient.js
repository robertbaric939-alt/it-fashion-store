export const API_ORIGIN = "https://api.advanziaeducation.com";
const BASE_URL = `${API_ORIGIN}/api`;
// API ključ se čita iz .env fajla (VITE_API_KEY), ne čuva se u kodu
const API_KEY = import.meta.env.VITE_API_KEY;

export const PLACEHOLDER_IMAGE = `${API_ORIGIN}/assets/products/placeholder.jpg`;

// Centralno mesto za sve API pozive
export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || `Request failed (${response.status})`);
  }

  return data;
}

// Slika proizvoda: API vraća relativnu putanju.
// Na serveru postoje samo slike iz /assets, ostale putanje vraćaju 404,
// pa za njih odmah koristimo placeholder.
// Za neke proizvode imamo lokalne slike iz Figma dizajna (public/images/products/<id>.jpg)
const LOCAL_PRODUCT_IMAGES = [85, 86, 87, 88, 89, 90, 91, 92];

export function getImageUrl(image, productId) {
  if (LOCAL_PRODUCT_IMAGES.includes(Number(productId))) {
    return `/images/products/${productId}.jpg`;
  }
  if (!image) return PLACEHOLDER_IMAGE;
  if (image.startsWith("http")) return image;
  if (image.startsWith("/assets/")) return `${API_ORIGIN}${image}`;
  return PLACEHOLDER_IMAGE;
}

// ---------- Products ----------
export function getProducts() {
  return apiRequest("/products");
}

export function getProduct(id) {
  return apiRequest(`/products/${id}`);
}

// ---------- Users / Auth ----------
export function registerUser({ email, password }) {
  return apiRequest("/users", {
    method: "POST",
    body: { username: email, email, password },
  });
}

export function loginUser({ email, password }) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: { username: email, password },
  });
}

export function getUsers() {
  return apiRequest("/users");
}

// ---------- Carts ----------
export function createCart(userId, items) {
  // isti proizvod u različitim veličinama šaljemo kao jednu stavku
  const quantities = {};
  items.forEach((item) => {
    quantities[item.id] = (quantities[item.id] || 0) + item.quantity;
  });

  return apiRequest("/carts", {
    method: "POST",
    body: {
      userId,
      products: Object.entries(quantities).map(([id, quantity]) => ({
        id: Number(id),
        quantity,
      })),
    },
  });
}
