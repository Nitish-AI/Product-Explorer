// src/components/CategoryFilter.js
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { fetchByCategory, fetchProducts } from "../features/productsSlice";

function CategoryFilter() {
  const [categories, setCategories] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error fetching categories", err));
  }, []);

  const handleCategory = (category) => {
    if (category === "all") {
      dispatch(fetchProducts());
    } else {
      dispatch(fetchByCategory(category));
    }
  };

  return (
    <div style={{ margin: "20px 0" }}>
      <select onChange={(e) => handleCategory(e.target.value)}>
        <option value="all">All Categories</option>
        {categories.map((c) => (
          <option key={c.slug || c} value={c.slug || c}>
            {c.name || c}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryFilter;
