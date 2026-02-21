import React from "react";
import Products from "../data/products.json";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import CategoryCard from "../components/CategoryCard";

const Categories = () => {
  const [products, setProducts] = useState([]);
  const { byCategory } = useParams();

  // DEBUG: See all unique categories in your data
  const categories = [...new Set(Products.map((product) => product.category))];
  console.log("Available categories:", categories);
  console.log("URL parameter (byCategory):", byCategory);

  useEffect(() => {
    if (byCategory) {
      console.log("Filtering by category:", byCategory);

      const filtered = Products.filter((product) =>
        product.category.toLowerCase().includes(byCategory.toLowerCase()),
      );

      console.log("Filtered products count:", filtered.length);
      setProducts(filtered);
    } else {
      console.log("No category selected, showing all products");
      setProducts(Products);
    }
  }, [byCategory]);

  return (
    <section className="featured-categories py-5">
      <div className="container">
        <div className="section-header mb-5">
          <h2 className="section-title">Shop by Category</h2>
        </div>

        {byCategory.toLowerCase() === "all" ? (
          <div className="categories-grid">
            {categories.map((categoryName) => {
              const categoryProducts = Products.filter(
                (product) => product.category === categoryName,
              );

              const productCount = categoryProducts.length;
              const sampleProducts = categoryProducts.slice(0, 4);

              return (
                <div key={categoryName} className="category-section mb-5">
                  <div className="category-header d-flex justify-content-between align-items-center mb-4">
                    <div>
                      <h3 className="category-title mb-1">
                        {categoryName.charAt(0).toUpperCase() +
                          categoryName.slice(1)}
                      </h3>
                      <p className="text-muted mb-0">{productCount} products</p>
                    </div>
                    <Link
                      to={`/categories/${encodeURIComponent(categoryName)}`}
                      className="btn btn-outline-primary"
                    >
                      View All
                    </Link>
                  </div>

                  <div className="row g-4">
                    {sampleProducts.map((product) => (
                      <CategoryCard key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="category-section mb-5">
            <div className="category-header mb-4">
              <h3 className="category-title mb-1">
                {byCategory.charAt(0).toUpperCase() + byCategory.slice(1)}
              </h3>
              <p className="text-muted mb-0">{products.length} products</p>
            </div>

            <div className="row g-4">
              {products.length > 0 ? (
                products.map((product) => (
                  <CategoryCard key={product.id} product={product} />
                ))
              ) : (
                <div className="text-center p-5">
                  <h4>No products found in "{byCategory}" category</h4>
                  <Link to="/categories/all" className="btn btn-primary mt-3">
                    Browse All Categories
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Categories;
