import { useParams } from "react-router-dom";
import React, { useState, useEffect } from "react";
import axios from "axios";
const ShowProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState();
  const getProduct = async () => {
    try {
      const response = await axios.get(
        `https://fakestoreapi.com/products/${id}`,
      );
      setProduct(response.data);
    } catch (error) {
      console.log("===========================");
      console.log("sorry, api does not work: ", error);
      console.log("===========================");
    }
  };
  useEffect(() => {
    getProduct();
  }, []);
  if (!product) {
    return <h2 className="text-center">Loading...</h2>;
  }
  return (
    <div className="container">
      <h1 className="text-center mt-4 mb-4"> Product Details</h1>
      <div className="row product">
        <div className=" col-sm-6 col-12 ledt-child">
          <img
            src={product?.image}
            alt={product?.title}
            className="img-fluid"
          />
        </div>
        <div className="col-sm-6 col-12 right-child">
          <h2 className="product-title">{product?.title}</h2>
          <p className="product-category text-muted">
            Category: {product?.category}
          </p>
          <h4 className="product-price mb-3">${product?.price}</h4>
          <p className="product-description">{product?.description}</p>
          <div className="product-rating mb-3">
            Rating: ⭐ {product?.rating.rate} ({product?.rating.count} reviews)
          </div>
        </div>
      </div>
    </div>
  );
};
export default ShowProductDetails;

// import React from "react";
// import { useParams } from "react-router-dom";
// import Products from "../data/products.json";
// import { useEffect, useState } from "react";
// import { useTheme } from "../context/ThemeContext";
// // import axios from "axios";
// const ShowProductDetails = () => {
//   const { isDarkMode } = useTheme();
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   useEffect(() => {
//     try {
//       const productId = parseInt(id, 0);
//       const foundProduct = Products.find((prod) => prod.id === productId);
//       if (foundProduct) {
//         setProduct(foundProduct);
//       } else {
//         setError("Product not found");
//       }
//       setLoading(false);
//       // const res = await axios.get(`../data/Products.json/${id}`);
//       // setProduct(res.data);
//     } catch (err) {
//       console.error("Error fetching product details:", err);
//     } finally {
//       setLoading(false);
//     }
//   }, [id]);
//   // setLoading(true);
//   if (loading) {
//     return (
//       <div>
//         <div className="spinner-border text-primary" role="status">
//           <span className="visually-hidden">Loading...</span>
//         </div>
//       </div>
//     );
//   }
//   if (error) {
//     return (
//       <div className="alert alert-danger text-center">
//         {error}
//         <br />
//         <a href="/products" className="btn btn-primary mt-3">
//           Back to Products
//         </a>
//       </div>
//     );
//   }
//   if (product) {
//     return (
//       <div className="product-details container py-5">
//         <div className="row">
//           <div className="col-md-6">
//             <img
//               src={product.image}
//               alt={product.title}
//               className="img-fluid"
//             />
//           </div>
//           <div className="col-md-6">
//             <h2 className="product-title">{product.title}</h2>
//             <p className="product-category text-muted">
//               Category: {product.category}
//             </p>
//             <h4 className="product-price mb-3">${product.price}</h4>
//             <p className="product-description">{product.description}</p>
//             <div className="product-rating mb-3">
//               Rating: ⭐ {product.rating.rate} ({product.rating.count} reviews)
//             </div>
//             <button
//               className={`btn ${isDarkMode ? " btn-outline-warning " : "btn-outline-success"} btn-lg `}
//             >
//               Add to Cart
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   } else {
//     return (
//       <div className="text-center py-5">
//         <h2>Product not found</h2>
//         <p>The product you're looking for doesn't exist.</p>
//         <a href="/products" className="btn btn-primary">
//           Browse Products
//         </a>
//       </div>
//     );
//   }
// };

// export default ShowProductDetails;
