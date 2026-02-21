import React from "react";
import "./About.css"; // We'll create this next
import { useTheme } from "../context/ThemeContext";
const About = () => {
  const { isDarkMode } = useTheme();
  return (
    <div className={`about-page ${isDarkMode ? "dark-mode" : ""}`}>
      {/* 1. Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1 className="hero-title1">Our Story</h1>
          <p className="hero-subtitle">
            From a small idea to your favorite shopping destination
          </p>
        </div>
      </section>

      {/* 2. Mission Section */}
      <section className="mission-section">
        <div className="container ">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2 className="section-title">Our Mission</h2>
              <p className="mission-text">
                We believe shopping should be simple, enjoyable, and accessible
                to everyone. Our mission is to bring you the best products at
                the best prices, with exceptional customer service every step of
                the way.
              </p>
              <div className="mission-stats">
                <div className="stat-item">
                  <span className="stat-number">50K+</span>
                  <span className="stat-label">Happy Customers</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">10K+</span>
                  <span className="stat-label">Products</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Support</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mission-image">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600"
                  alt="Our team working"
                  className="img-fluid rounded-4 shadow"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Values Section */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title text-center mb-5">What We Stand For</h2>
          <div className="row g-4">
            {/* Value Card 1 */}
            <div className="col-md-4">
              <div className="value-card">
                <div className="value-icon">🛡️</div>
                <h3>Trust & Security</h3>
                <p>
                  Your data and transactions are always protected with
                  industry-leading security.
                </p>
              </div>
            </div>
            {/* Value Card 2 */}
            <div className="col-md-4">
              <div className="value-card">
                <div className="value-icon">⚡</div>
                <h3>Fast & Reliable</h3>
                <p>
                  Quick shipping and real-time tracking so you know exactly when
                  to expect your order.
                </p>
              </div>
            </div>
            {/* Value Card 3 */}
            <div className="col-md-4">
              <div className="value-card">
                <div className="value-icon">❤️</div>
                <h3>Customer First</h3>
                <p>
                  Your satisfaction is our priority. We're here to help 24/7.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Story Timeline */}
      <section className="timeline-section">
        <div className="container">
          <h2 className="section-title text-center mb-5">Our Journey</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">2020</div>
              <div className="timeline-content">
                <h3>The Beginning</h3>
                <p>
                  Started as a small online store with just 10 products and big
                  dreams.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2022</div>
              <div className="timeline-content">
                <h3>First Milestone</h3>
                <p>
                  Reached 10,000 happy customers and expanded to 1000+ products.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2024</div>
              <div className="timeline-content">
                <h3>Today</h3>
                <p>
                  Now serving thousands of customers monthly with 24/7 support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Team Section */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title text-center mb-5">Meet Our Founders</h2>
          <div className="row justify-content-center g-4">
            <div className="col-md-4">
              <div className="team-card">
                <div className="team-image">
                  <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400"
                    alt="Founder 1"
                  />
                </div>
                <h3>John Smith</h3>
                <p className="team-position">Co-Founder & CEO</p>
                <p className="team-bio">
                  Passionate about e-commerce and customer experience.
                </p>
                <div className="team-social">
                  <a href="#" className="social-link">
                    📧
                  </a>
                  <a href="#" className="social-link">
                    💼
                  </a>
                  <a href="#" className="social-link">
                    🐦
                  </a>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="team-card">
                <div className="team-image">
                  <img
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400"
                    alt="Founder 2"
                  />
                </div>
                <h3>Sarah Johnson</h3>
                <p className="team-position">Co-Founder & CTO</p>
                <p className="team-bio">
                  Tech enthusiast building the future of online shopping.
                </p>
                <div className="team-social">
                  <a href="#" className="social-link">
                    📧
                  </a>
                  <a href="#" className="social-link">
                    💼
                  </a>
                  <a href="#" className="social-link">
                    🐦
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Call to Action */}
      <section className="cta-section">
        <div className="container text-center">
          <h2>Ready to start shopping?</h2>
          <p>Join thousands of satisfied customers today</p>
          <a href="/products" className="cta-button">
            Browse Products
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
