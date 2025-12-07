import React from 'react';

export default function ImageElement({ element }) {
  return (
    <img
      src={element.imageUrl}
      alt={element.text || "صورة مرفوعة"}
      className="el-image"
    />
  );
}
