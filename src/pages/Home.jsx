// import axios from "axios";
// import React, { useEffect, useState } from "react";
import Products from "../data/products.json";
import Carousel from "../components/Carousel";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
import TestimonialCard from "../components/Testimonials";
import testimonials from "../data/testimonials.json";
import { useTheme } from "../context/ThemeContext";
const Home = () => {
  // const [allProducts, setAllProducts] = useState([]);
  // //   const [loading, setLoading] = useState(true);
  // // commented code should be placed right here
  // useEffect(() => {
  //   setAllProducts(Products);
  //   // setLoading(false)
  // }, []);
  const { isDarkMode } = useTheme();
  return (
    <div className="text-center py-5 ">
      <h1 className="display-4 mb-4">Welcome to E-Shop 🛒</h1>
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to Our Store</h1>
            <p className="hero-subtitle">
              Discover amazing products at unbeatable prices
            </p>
            <button className="hero-cta-btn">Shop Now</button>
          </div>
        </div>
      </section>
      <Carousel />
      {/* Featured Categories */}
      {/* // In your Home.jsx, update the featured-categories section: */}
      {/* Promotional Banner */}
      <section className="promo-banner">
        <div className="container">
          <div className="banner-content">
            <h3>Summer Sale Up to 50% Off</h3>
            <p>Limited time offer. Don't miss out!</p>
            {/* <button className="promo-btn">Shop Sale</button> */}
          </div>
        </div>
      </section>
      <section className="row">
        {testimonials.map((testimony) => (
          <TestimonialCard key={testimony.id} testimony={testimony} />
        ))}
      </section>
      <h3>
        <Link
          className={`p-3 btn btn-primary btn-lg mt-3  ${isDarkMode ? "" : "text-dark"} promo-btn badge `}
          to={"/products"}
        >
          Start Shopping
        </Link>
      </h3>
    </div>
  );
};

export default Home;

// const getAllProducts=async()=>{
//     try{
//         const response= await axios.get('https://fakestoreapi.com/products')
//         setAllProducts(response.data);
//     }catch(error){
//         console.log(error);
//     }
// }
//   useEffect(() => {
//     getAllProducts();
//   }, []);
//     return (
//         <div className="text-center py-5 ">
//         <Carousel/>
//         <h1 className="display-4 mb-4">Welcome to E-Shop 🛒</h1>
//         <div className="row">
//         {allProducts.map((product)=>(
//             <div key={product.id} className="col-md-3 mb-4">
//         <div className="card h-100 p-2 text-center shadow">
//           <img
//             src={product.image}
//             alt={product.title}
//             style={{ height: '150px', objectFit: 'contain' }}
//           />
//           <p className="mt-2 fw-bold">{product.title}</p>
//           <p>${product.price}</p>
//         </div>
//       </div>
//         ))
//         };
//         </div>

//         <button className="btn btn-primary btn-lg mt-3">
//             Start Shopping
//         </button>
//     </div>
// );
