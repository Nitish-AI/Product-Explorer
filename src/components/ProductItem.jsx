import React from "react";

function ProductItem({ product }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "10px",
        textAlign: "center",
      }}
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        style={{ width: "100%", height: "150px", objectFit: "cover" }}
      />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <p>⭐ {product.rating}</p>
    </div>
  );
}

export default ProductItem;
