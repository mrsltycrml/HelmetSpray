import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { InventoryItem } from '../hooks/useInventory';

interface StatsProps {
  items: InventoryItem[];
}

export function Stats({ items }: StatsProps) {
  const totalStock = items.reduce((acc, item) => acc + item.quantity, 0);
  const lowStockCount = items.filter(item => item.quantity < 5).length;

  const data = items.map(item => ({
    name: item.name,
    quantity: item.quantity,
  }));

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200">
        <h3 className="text-indigo-100 font-medium mb-1">Total Stock</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold">{totalStock}</span>
          <span className="text-indigo-200 text-sm">bottles</span>
        </div>
        <div className="mt-4 pt-4 border-t border-indigo-500/30 flex items-center gap-2 text-sm text-indigo-100">
          <span>Across {items.length} scents</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 lg:col-span-2 flex flex-col">
        <h3 className="text-slate-500 font-medium mb-4 text-sm uppercase tracking-wider">Inventory Distribution</h3>
        <div className="flex-1 min-h-[120px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }} 
              />
              <Tooltip 
                cursor={{ fill: '#f1f5f9' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="quantity" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
