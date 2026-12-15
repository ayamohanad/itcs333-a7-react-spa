import React, { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Name is required');
      return;
    }
    setError('');
    await onAdd({ name: name.trim(), price: Number(price) || 0 });
    setName('');
    setPrice('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="item-name">Name</label>
        <input
          id="item-name"
          type="text"
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="item-price">Price</label>
        <input
          id="item-price"
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>
      {error && <p>{error}</p>}
      <button type="submit">Add</button>
    </form>
  );
}
