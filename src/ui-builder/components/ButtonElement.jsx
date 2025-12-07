import React from 'react';

export default function ButtonElement({ element }) {
  return (
    <button
      className="el-button"
      style={{ "--bg": element.color, "--fontSize": `${element.fontSize}px` }}
    >
      {element.text}
    </button>
  );
}
