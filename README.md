# IT Fashion Store – E-commerce Final Project (Robert Barić)

## Pokretanje

1. Kopirajte `.env.example` u `.env` i upišite API ključ sa kursa (`VITE_API_KEY`).
2. Pokrenite:

```
npm install
npm run dev
```

## Struktura

```
src/
  services/apiClient.js     – svi API pozivi (products, users, auth/login, carts)
  context/CartContext.jsx   – korpa, broj proizvoda, total, promo kod (korpa u localStorage)
  context/AuthContext.jsx   – prijavljeni korisnik, ID i token (sessionStorage, "Remember me" -> localStorage)
  components/               – Layout, Header, Footer, Breadcrumbs, Shop, ProductCard, Cart, CartItem, Team, Employee...
  pages/                    – Home, ShopPage, ProductDetails, Login, Register, CartPage, Checkout, AboutUs, NotFound
  styles/global.css         – stilovi prema Figma dizajnu
public/images/              – logo i fotografije iz Figma dizajna
```

## Rute

`/`, `/products`, `/products?category=women|men|kids|footwear|accessories`, `/products?search=...`,
`/products/:id`, `/login`, `/register`, `/cart`, `/checkout`, `/aboutUs`

## Funkcionalnosti

- Shop: filteri (kategorije, maksimalna cena), sortiranje, paginacija (12 po strani), pretraga iz headera
- ProductDetails: izbor veličine (S, M, L, XL) i količine
- Cart: Order Summary, promo kod **SALE20** (20% popusta)
- Checkout: Shipping i Payment forma s validacijom; klik na **Pay** šalje korpu na `POST /api/carts`
  za prijavljenog korisnika (Cash ili kartica – podaci o kartici se nigde ne čuvaju)
- Register: validacija lozinke (8-25 znakova, 1 broj, 1 veliko, 1 malo slovo), datum rođenja, uslovi korišćenja

## Storage

- **localStorage**: korpa (`cart`), sačuvani kontakt podaci sa checkouta (`savedContact`), korisnik ako je označeno "Remember me"
- **sessionStorage**: prijavljeni korisnik (`user`: id, email, token), promo kod, privremeni podaci iz
  Register i Checkout forme (`registerDraft`, `checkoutDraft`)

## Napomene

- Login API traži `username` i `password`; pri registraciji je `username` = email, pa forma šalje email kao username.
  ID korisnika se nakon prijave pronalazi preko `GET /users`.
- API vraća istu sliku za većinu proizvoda; za proizvode 85–92 koriste se fotografije iz Figma dizajna
  (`public/images/products/<id>.jpg`).
- API nema kategoriju za decu, pa filter **Kids** prikazuje poruku da nema proizvoda.
