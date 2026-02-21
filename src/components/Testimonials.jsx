// src/components/TestimonialCard.jsx

import React from "react";
import { Star } from "lucide-react"; // Assuming you installed lucide-react
const TestimonialCard = ({ testimony }) => {
  return (
    <div className={`card h-100 p-4 shadow-sm border col-md-4 mb-4 col-lg-3 ms-auto me-auto `} >
      <div className="d-flex align-items-center mb-3">
        <img
          src={testimony.avatarUrl}
          alt={testimony.name}
          className="rounded-circle me-3"
          style={{ width: "60px", height: "60px", objectFit: "cover" }}
        />
        <div>
          <h6 className="mb-0">{testimony.name}</h6>
          <p className="small text-muted mb-0">{testimony.location}</p>
        </div>
      </div>

      {/* Star Rating Section */}
      <div className="mb-3">
        {Array.from({ length: testimony.rating }, (_, index) => (
          <Star
            key={index}
            className="text-warning"
            size={18}
            fill="#ffc107"
            style={{ display: "inline" }}
          />
        ))}
      </div>

      {/* The Quote */}
      <p className="card-text fst-italic ">"{testimony.quote}"</p>
    </div>
  );
};

export default TestimonialCard;
