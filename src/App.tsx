import React, { useState } from 'react';
import { Plus, Package, History } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useInventory } from './hooks/useInventory';
import { InventoryCard } from './components/InventoryCard';
import { AddItemModal } from './components/AddItemModal';
import { Stats } from './components/Stats';
import { cn } from './lib/utils';

function App() {
  const { items, updateQuantity, addItem, deleteItem, updateName, history } = useInventory();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Helmet Spray Inventory</h1>
            <p className="text-slate-500 mt-1">Track your 30ml scent stock levels.</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl border transition-all",
                showHistory 
                  ? "bg-indigo-50 border-indigo-200 text-indigo-700" 
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              )}
            >
              <History size={18} />
              <span className="hidden sm:inline">History</span>
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 active:scale-95 transition-all shadow-sm shadow-indigo-200"
            >
              <Plus size={18} />
              <span>Add Scent</span>
            </button>
          </div>
        </header>

        {/* Stats Overview */}
        <Stats items={items} />

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Inventory Grid */}
          <div className={cn("lg:col-span-3 transition-all", showHistory && "lg:col-span-2")}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <InventoryCard
                    key={item.id}
                    item={item}
                    onUpdate={updateQuantity}
                    onDelete={deleteItem}
                    onEdit={updateName}
                  />
                ))}
              </AnimatePresence>
              
              {/* Empty State */}
              {items.length === 0 && (
                <div className="col-span-full py-12 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <Package size={32} />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900">No scents found</h3>
                  <p className="text-slate-500 mb-6">Get started by adding your first scent.</p>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="text-indigo-600 font-medium hover:text-indigo-700 hover:underline"
                  >
                    Add a new scent
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* History Sidebar */}
          <AnimatePresence>
            {showHistory && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 h-fit sticky top-6"
              >
                <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <History size={18} className="text-slate-400" />
                  Recent Activity
                </h3>
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                  {history.length === 0 ? (
                    <p className="text-sm text-slate-400 text-center py-8">No activity yet.</p>
                  ) : (
                    history.map((log) => (
                      <div key={log.id} className="flex items-start gap-3 text-sm border-b border-slate-50 last:border-0 pb-3 last:pb-0">
                        <div className={cn(
                          "w-2 h-2 rounded-full mt-1.5 shrink-0",
                          log.type === 'add' ? "bg-emerald-500" : 
                          log.type === 'remove' ? "bg-rose-500" : "bg-blue-500"
                        )} />
                        <div>
                          <p className="text-slate-700">
                            <span className="font-medium text-slate-900">{log.itemName}</span>
                            {' '}
                            {log.type === 'add' ? 'stocked' : log.type === 'remove' ? 'used' : 'set to'}
                            {' '}
                            <span className="font-mono font-medium">{log.amount}</span>
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            {' · '}
                            {new Date(log.timestamp).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        <AddItemModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAdd={addItem}
        />
      </div>
    </div>
  );
}

export default App;
