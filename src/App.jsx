import React, { useState, useEffect } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function fetchItems() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/items');
      if (!res.ok) {
        throw new Error('Failed to load items');
      }
      const data = await res.json();
      setItems(data);
    } catch (err) {
      setError('Error: something went wrong');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems();
  }, []);

  async function handleAdd(newItem) {
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem),
    });
    if (res.ok) {
      const created = await res.json();
      setItems((prev) => [...prev, created]);
    }
  }

  return (
    <div>
      <h1>Items</h1>
      {loading && <p role="status">Loading...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <>
          <AddItemForm onAdd={handleAdd} />
          <ItemList items={items} onSelect={(item) => setSelectedItem(item)} />
          <ItemDetail item={selectedItem} onClose={() => setSelectedItem(null)} />
        </>
      )}
    </div>
  );
}
