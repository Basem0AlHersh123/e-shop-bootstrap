/* FILE: Carousel.jsx */
import React from 'react';
import { Carousel } from 'react-bootstrap';
import Products from "../data/products.json";
// import { images } from '../data';
import 'bootstrap/dist/css/bootstrap.min.css';

const ImageCarousel = () => {
  return (
    <Carousel 
      fade 
      interval={3000} 
      controls={true} 
      indicators={true}
      className="carousel-dark rounded-5 overflow-hidden shadow-lg "
      style={{
        maxHeight: '600px',
        backgroundColor: 'var(--color-dark-surface)'
      }}
    >
      {Products.map((product) => (
        <Carousel.Item key={product.id}>
          <div className="position-relative">
            <img
              className="d-block w-100"
              src={product.image}
              alt={product.title}
              style={{
                height: 'fit-content',
                objectFit: '',
                filter: 'brightness(0.7)'
              }}
            />
            
            {/* Gaming-style overlay */}
            <div className="position-absolute bottom-0 start-0 end-0 p-4"
                 style={{
                   background: 'linear-gradient(to top, rgba(10, 14, 23, 0.9), transparent)'
                 }}>
              <div className="container">
                <h3 className="text-white fw-bold mb-2" style={{ fontFamily: 'Orbitron' }}>
                  {product.title || 'Featured Style'}
                </h3>
                <p className="text-light mb-0 d-none d-md-block">
                  {product.description || 'Explore the latest in gaming'}
                </p>
                {product.rating && (
                  <span className="badge bg-primary mt-2 me-2">
                    {product.rating.rate}
                  </span>
                )}
              </div>
            </div>
          </div>
        </Carousel.Item>
      ))}
    </Carousel>
  );
};

export default ImageCarousel;