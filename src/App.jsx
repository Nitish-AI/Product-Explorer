// src/App.js
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./features/productsSlice";
import ProductList from "./components/ProductList";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import DarkModeToggle from "./components/DarkModeToggle";
import "./App.css";

function App() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Explorer</h1>

      {/* Step 5 and 6 Components */}
      <SearchBar />
      <DarkModeToggle></DarkModeToggle>
      <CategoryFilter />

      {loading && <h2>Loading products...</h2>}
      {error && <h2 style={{ color: "red" }}>Error: {error}</h2>}

      {!loading && !error && <ProductList products={items} />}
    </div>
  );
}

export default App;
