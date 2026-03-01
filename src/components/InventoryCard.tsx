import React, { useState, useRef, useEffect } from 'react';
import { Plus, Minus, Trash2, Package, Edit2, Check, X } from 'lucide-react';
import { motion } from 'motion/react';
import { InventoryItem } from '../hooks/useInventory';
import { cn } from '../lib/utils';

interface InventoryCardProps {
  item: InventoryItem;
  onUpdate: (id: string, delta: number) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newName: string) => void;
}

export function InventoryCard({ item, onUpdate, onDelete, onEdit }: InventoryCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(item.name);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editName.trim()) {
      onEdit(item.id, editName.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditName(item.name);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between h-full relative group"
    >
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        {!isEditing && (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="text-slate-400 hover:text-indigo-500 p-2 rounded-full hover:bg-indigo-50 transition-colors"
              title="Edit Name"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={() => onDelete(item.id)}
              className="text-slate-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors"
              title="Delete Item"
            >
              <Trash2 size={16} />
            </button>
          </>
        )}
      </div>

      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
            <Package size={20} />
          </div>
          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full px-2 py-1 text-lg font-semibold text-slate-900 border border-indigo-200 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button onClick={handleSave} className="text-emerald-500 hover:bg-emerald-50 p-1 rounded">
                  <Check size={16} />
                </button>
                <button onClick={handleCancel} className="text-slate-400 hover:bg-slate-100 p-1 rounded">
                  <X size={16} />
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-semibold text-slate-900 text-lg leading-tight truncate" title={item.name}>
                  {item.name}
                </h3>
                <p className="text-slate-500 text-sm font-medium">{item.size}</p>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between bg-slate-50 rounded-xl p-2">
        <button
          onClick={() => onUpdate(item.id, -1)}
          className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-slate-600 shadow-sm hover:bg-slate-100 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={item.quantity <= 0}
        >
          <Minus size={18} />
        </button>
        
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold text-slate-900 tabular-nums">
            {item.quantity}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
            In Stock
          </span>
        </div>

        <button
          onClick={() => onUpdate(item.id, 1)}
          className="w-10 h-10 flex items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 active:scale-95 transition-all"
        >
          <Plus size={18} />
        </button>
      </div>
    </motion.div>
  );
}
