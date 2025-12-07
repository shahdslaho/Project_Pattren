import React from 'react';

export default function TextElement({ element }) {
  return (
    <p
      className="el-text"
      style={{ "--color": element.color, "--fontSize": `${element.fontSize + 4}px` }}
    >
      {element.text}
    </p>
  );
}
