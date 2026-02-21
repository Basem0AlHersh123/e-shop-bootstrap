import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import allProducts from "../data/products.json";
import ProductCard from "../components/ProductCard";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import { useTheme } from "../context/ThemeContext";

import Button from "react-bootstrap/Button";

const Products = () => {
  const { isDarkMode } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState([]);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("====================================");
    console.log(searchQuery);
    console.log("====================================");
  };
  useEffect(() => {
    if (searchQuery.trim() === "") {
      return setProducts(allProducts);
    } else {
      const filteredProducts = allProducts.filter((product) => {
        return product.title.toLowerCase().includes(searchQuery.toLowerCase());
      });
      setProducts(filteredProducts);
    }
  }, [searchQuery]);
  return (
    <section className="featured-products">
      <Form
        className={`d-none d-lg-flex search-form shadow-lg ms-auto me-auto 'ms-3`}
        onSubmit={handleSearch}
      >
        <InputGroup>
          <Form.Control
            type="search"
            placeholder="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input shadow-lg border rounded  pill-rounded"
          />
          <Button
            variant={isDarkMode ? "outline-light" : "outline-primary "}
            type="submit"
            className="search-btn"
          >
            <i className="bi bi-search"></i>
          </Button>
        </InputGroup>
      </Form>

      <Form
        className="d-lg-none mt-3 shadow-lg ms-auto me-auto"
        onSubmit={handleSearch}
      >
        <InputGroup>
          <Form.Control
            type="search"
            placeholder="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="shadow-lg border"
          />
          <Button variant="primary" type="submit">
            <i className="bi bi-search"></i>
          </Button>
        </InputGroup>
      </Form>
      {products.length > 0 ? (
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
          </div>
          <div className="products-grid row shadow-lg">
            {/* Map through products array */}
            {products.map((product) => (
              <ProductCard product={product} />
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-danger text-center h-50">no data found</div>
      )}
    </section>
  );
};

export default Products;

// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";

// const ProductDetails = () => {
//   const  {id}  = useParams();
//   const [product, setProduct] = useState();
//   const getProductDetail = async () => {
//    try {
//       const response = await axios.get(
//         `https://fakestoreapi.com/products/${id}`
//       );
//       setProduct(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   useEffect(() => {
//     getProductDetail()
//   }, []);
//  if (!product) return <h2 className="text-center">Loading...</h2>;

//   return (
//     <>
//       <div className="container">
//         <h1 className="text-center mt-4 mb-4"> Product Details</h1>
//         <div className="row product">
//           <div className=" col-sm-6 col-12 ledt-child">
//             <img src={product?.image} alt="" />
//           </div>
//           <div className=" col-sm-6 col-12 right-child mt-5">
//             <p>price : {product?.price}</p>
//             <p>{product?.description}</p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };
// export default ProductDetails;
