import { useState, useEffect } from 'react';

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  size: string;
}

export interface Transaction {
  id: string;
  itemId: string;
  itemName: string;
  type: 'add' | 'remove' | 'set';
  amount: number;
  timestamp: number;
}

const STORAGE_KEY = 'helmet-spray-inventory';
const HISTORY_KEY = 'helmet-spray-history';

const INITIAL_ITEMS: InventoryItem[] = [
  { id: '1', name: 'Fresh Bamboo', quantity: 0, size: '30ml' },
  { id: '2', name: 'Ocean Breeze', quantity: 0, size: '30ml' },
  { id: '3', name: 'Citrus Zest', quantity: 0, size: '30ml' },
];

export function useInventory() {
  const [items, setItems] = useState<InventoryItem[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : INITIAL_ITEMS;
  });

  const [history, setHistory] = useState<Transaction[]>(() => {
    const stored = localStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  const addLog = (itemId: string, itemName: string, type: 'add' | 'remove' | 'set', amount: number) => {
    const newLog: Transaction = {
      id: crypto.randomUUID(),
      itemId,
      itemName,
      type,
      amount,
      timestamp: Date.now(),
    };
    setHistory(prev => [newLog, ...prev].slice(0, 50)); // Keep last 50
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + delta);
        if (newQuantity !== item.quantity) {
            addLog(id, item.name, delta > 0 ? 'add' : 'remove', Math.abs(delta));
        }
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const setQuantity = (id: string, quantity: number) => {
      setItems(prev => prev.map(item => {
          if (item.id === id) {
              addLog(id, item.name, 'set', quantity);
              return { ...item, quantity };
          }
          return item;
      }));
  }

  const addItem = (name: string) => {
    const newItem: InventoryItem = {
      id: crypto.randomUUID(),
      name,
      quantity: 0,
      size: '30ml',
    };
    setItems(prev => [...prev, newItem]);
  };

  const updateName = (id: string, newName: string) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, name: newName };
      }
      return item;
    }));
  };

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  return {
    items,
    history,
    updateQuantity,
    setQuantity,
    updateName,
    addItem,
    deleteItem,
  };
}
