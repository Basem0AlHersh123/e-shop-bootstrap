import React from "react";
import { Link } from "react-router-dom";
const ProductCard = ({ product }) => {
  return (
    <Link
      key={product.id}
      className="col-md-4 mb-4 col-xl-3"
      to={`/product/${product.id}`}
    >
      <div className="card h-100 p-2 text-center shadow border">
        <img
          src={product.image}
          alt={product.title}
          style={{ height: "150px", objectFit: "contain" }}
        />
        <p className="mt-2 fw-bold text-body">{product.title}</p>
        <p className="text-body">${product.price}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
