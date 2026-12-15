import React from 'react';

export default function ItemDetail({ item, onClose }) {
  if (!item) return null;

  return (
    <div>
      <h2>{item.name}</h2>
      <p>Price: ${item.price}</p>
      {item.description && <p>{item.description}</p>}
      <button type="button" onClick={onClose}>
        Back
      </button>
    </div>
  );
}
