import React from "react";

const ProductCard = ({ product, onClick }) => {
  return (
    <div
      className="bg-white p-4 rounded shadow cursor-pointer hover:shadow-lg transition"
      onClick={() => onClick(product.id)}
    >
      <h2 className="text-xl font-bold">{product.name}</h2>
      <p className="text-gray-600">{product.description}</p>
    </div>
  );
};

export default ProductCard;
