import React, { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";

const Contact = () => {
  const { isDarkMode } = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Simulate map loading
  useEffect(() => {
    setTimeout(() => setMapLoaded(true), 500);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div
      className={`contact-page ${isDarkMode ? "dark-theme" : "light-theme"}`}
    >
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="hero-content reveal">
            <h1 className="hero-title1">Get In Touch</h1>
            <p className="hero-subtitle">
              We'd love to hear from you. Send us a message and we'll respond as
              soon as possible.
            </p>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 320">
            <path
              fill="var(--bg-secondary)"
              fillOpacity="1"
              d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="contact-info-cards">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="info-card hover-lift">
                <div className="info-icon-wrapper">
                  <div className="info-icon pulse">
                    <i className="bi bi-geo-alt-fill"></i>
                  </div>
                </div>
                <h3>Visit Us</h3>
                <p>
                  123 Business Avenue
                  <br />
                  Tech District, San Francisco
                  <br />
                  CA 94105
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="info-card hover-lift">
                <div className="info-icon-wrapper">
                  <div className="info-icon pulse">
                    <i className="bi bi-envelope-fill"></i>
                  </div>
                </div>
                <h3>Email Us</h3>
                <p>
                  support@styleshop.com
                  <br />
                  careers@styleshop.com
                  <br />
                  press@styleshop.com
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="info-card hover-lift">
                <div className="info-icon-wrapper">
                  <div className="info-icon pulse">
                    <i className="bi bi-telephone-fill"></i>
                  </div>
                </div>
                <h3>Call Us</h3>
                <p>
                  +1 (555) 123-4567
                  <br />
                  +1 (555) 765-4321
                  <br />
                  Mon-Fri, 9am-6pm
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact-main">
        <div className="container">
          <div className="row g-5">
            {/* Contact Form */}
            <div className="col-lg-6">
              <div className="contact-form-container reveal-left">
                <h2 className="section-title">Send Message</h2>

                {submitSuccess && (
                  <div className="alert-success slide-in-right">
                    <i className="bi bi-check-circle-fill me-2"></i>
                    Thank you! Your message has been sent successfully.
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">
                      <i className="bi bi-person me-2"></i>
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      className="form-input"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <i className="bi bi-envelope me-2"></i>
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <i className="bi bi-tag me-2"></i>
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      className="form-input"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <i className="bi bi-chat-dots me-2"></i>
                      Message
                    </label>
                    <textarea
                      name="message"
                      className="form-input form-textarea"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your message here..."
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className={`submit-button ${isSubmitting ? "submitting" : ""}`}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-send me-2"></i>
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Map & Additional Info */}
            <div className="col-lg-6">
              <div className="map-container reveal-right">
                <h2 className="section-title">Our Location</h2>

                {/* Map */}
                <div className="map-wrapper">
                  {!mapLoaded && (
                    <div className="map-loader">
                      <div className="spinner-border text-primary"></div>
                      <p>Loading map...</p>
                    </div>
                  )}

                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100939.99655086038!2d-122.52000186730913!3d37.75767927571268!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1645564625678!5m2!1sen!2sus"
                    width="100%"
                    height="450"
                    style={{
                      border: 0,
                      borderRadius: "12px",
                      opacity: mapLoaded ? 1 : 0,
                    }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Store Location"
                    onLoad={() => setMapLoaded(true)}
                  ></iframe>
                </div>

                {/* Business Hours */}
                <div className="business-hours">
                  <h3>
                    <i className="bi bi-clock me-2"></i>
                    Business Hours
                  </h3>
                  <div className="hours-grid">
                    <div className="hour-item">
                      <span>Monday - Friday</span>
                      <span className="time">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="hour-item">
                      <span>Saturday</span>
                      <span className="time">10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="hour-item">
                      <span>Sunday</span>
                      <span className="time closed">Closed</span>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="social-connect">
                  <h3>
                    <i className="bi bi-share me-2"></i>
                    Connect With Us
                  </h3>
                  <div className="social-links-grid">
                    <a href="#" className="social-link-large hover-lift">
                      <i className="bi bi-facebook"></i>
                      <span>Facebook</span>
                    </a>
                    <a href="#" className="social-link-large hover-lift">
                      <i className="bi bi-twitter"></i>
                      <span>Twitter</span>
                    </a>
                    <a href="#" className="social-link-large hover-lift">
                      <i className="bi bi-instagram"></i>
                      <span>Instagram</span>
                    </a>
                    <a href="#" className="social-link-large hover-lift">
                      <i className="bi bi-linkedin"></i>
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2 className="section-title text-center">
            Frequently Asked Questions
          </h2>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="faq-grid">
                <div className="faq-item hover-lift">
                  <h4>How quickly do you respond to inquiries?</h4>
                  <p>
                    We aim to respond to all messages within 24 hours during
                    business days.
                  </p>
                </div>
                <div className="faq-item hover-lift">
                  <h4>Do you offer international shipping?</h4>
                  <p>
                    Yes! We ship to most countries worldwide. Shipping costs and
                    times vary by location.
                  </p>
                </div>
                <div className="faq-item hover-lift">
                  <h4>What is your return policy?</h4>
                  <p>
                    We offer 30-day returns on all unused items in original
                    packaging.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
