import React from 'react';

export default function DeleteButton({ onDelete, id, onClear }) {
  return (
    <button  onClick={() => { onDelete(id); if (onClear) onClear(); }}>
      حذف العنصر
    </button>
  );
}
