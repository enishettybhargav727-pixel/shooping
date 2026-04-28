import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "./Ecommerce.css";

const API = import.meta.env.VITE_APP_API

const REGISTER_URL = import.meta.env.VITE_APP_Register;

function Header({ cartCount, cart }) {
  const navigate = useNavigate();

  async function logoutUser() {
    try {
      const res = await fetch(REGISTER_URL + "/logout", {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) navigate("/");
      else console.log(data.message || "Logout failed");
    } catch (err) {
      console.log("Logout error", err);
    }
  }

  return (
    <div className="header">
      <div className="header-inner">
        <div className="header-logo">
          <div className="header-logo-icon">S</div>
          <span className="header-logo-name">Slipkart</span>
        </div>
        <div className="header-right">
          <div
            className="cart-btn"
            onClick={() => navigate("/payment", { state: { cart } })}
          >
            <span style={{ fontSize: 16 }}>🛒</span>
            <span className="cart-btn-label">Cart</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </div>
          <button className="logout-btn" onClick={logoutUser}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);

  return (
    <div className="product-card">
      <div className="product-img-wrap">
        <img
          src={product.image}
          alt={product.title}
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
      </div>
      <p className="product-title">{product.title}</p>
      <p className="product-price">RS {product.price}</p>
      <button
        className="add-btn"
        style={{ background: added ? "#16a34a" : "#e94560" }}
        onClick={() => {
          onAddToCart(product);
          setAdded(true);
        }}
      >
        {added ? "✓ Added" : "+ Cart"}
      </button>
    </div>
  );
}

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [cart, setCart] = useState([]);
 

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [prodRes, catRes] = await Promise.all([
          fetch(`${API}/products`),
          fetch(`${API}/products/categories`),
        ]);
        const [prods, cats] = await Promise.all([
          prodRes.json(),
          catRes.json(),
        ]);
        setProducts(prods);
        setCategories(cats);
        setMaxPrice(Math.ceil(Math.max(...prods.map((p) => p.price))));
      } catch (err) {
        console.error("Load error", err);
      }
      setLoading(false);
    }
    load();
  }, []);

  const priceMax = products.length
    ? Math.ceil(Math.max(...products.map((p) => p.price)))
    : 1000;

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedCat !== "all")
      list = list.filter((p) => p.category === selectedCat);
    if (search.trim())
      list = list.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase()),
      );
    list = list.filter((p) => p.price <= maxPrice);
    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "name")
      list.sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [products, selectedCat, search, sortBy, maxPrice]);

  return (
    <div className="products-page">
      <Header cartCount={cart.length} cart={cart} />

      <div className="filters-wrap">
        <div className="filters-bar">
          <input
            className="filter-input"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="filter-select"
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            className="filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="name">Name A–Z</option>
          </select>
          <div className="price-range">
            <span className="price-label">
              Max: <span>${maxPrice}</span>
            </span>
            <input
              type="range"
              min={0}
              max={priceMax}
              step={1}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>
          <span className="results-count">{filtered.length} items</span>
        </div>
      </div>

      <div className="products-grid">
        {loading ? (
          <p className="grid-message">Loading products...</p>
        ) : filtered.length === 0 ? (
          <p className="grid-message">No products found.</p>
        ) : (
          filtered.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAddToCart={(item) => setCart([...cart, item])}
            />
          ))
        )}
      </div>
    </div>
  );
}
