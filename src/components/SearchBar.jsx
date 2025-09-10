// src/components/SearchBar.js
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { searchProducts, fetchProducts } from "../features/productsSlice";

function SearchBar() {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();

  const handleSearch = () => {
    if (query.trim() === "") {
      dispatch(fetchProducts());
    } else {
      dispatch(searchProducts(query));
    }
  };

  return (
    <div style={{ margin: "20px 0" }}>
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "8px", width: "250px", marginRight: "10px" }}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default SearchBar;
