import React from 'react';

export default function CardElement({ element }) {
  return (
    <div className="el-card">
      {element.cardImage && (
        <img
          src={element.cardImage}
          alt="بطاقة"
          className="card-image"
        />
      )}
      <h4
        className="card-title"
        style={{ "--color": element.color }}
      >
        {element.text}
      </h4>
      <p className="card-desc">{element.cardDesc || "لا يوجد وصف"}</p>
    </div>
  );
}
