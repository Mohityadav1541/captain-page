import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Minus, Plus } from 'lucide-react';
import { CATEGORIES, MENU_ITEMS } from '../data/menu';
import type { OrderItem, Category } from '../types';
import MenuCategoryTabs from './MenuCategoryTabs';
import MenuItemCard from './MenuItemCard';
import OrderSummaryPanel from './OrderSummaryPanel';
import OfflineBanner from './OfflineBanner';

const CaptainOrderPage: React.FC = () => {
    const { tableNo } = useParams<{ tableNo: string }>();
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState<Category>(CATEGORIES[0]);
    const [currentOrder, setCurrentOrder] = useState<OrderItem[]>([]);
    const [isViewOrderOpen, setIsViewOrderOpen] = useState(false);

    // Filter items by category
    const filteredItems = useMemo(() =>
        MENU_ITEMS.filter(item => item.category === activeCategory),
        [activeCategory]);

    const totalItems = currentOrder.reduce((acc, item) => acc + item.quantity, 0);

    const handleAddItem = (item: typeof MENU_ITEMS[0]) => {
        setCurrentOrder(prev => {
            const existing = prev.find(i => i.id === item.id);
            if (existing) {
                return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { ...item, quantity: 1 }];
        });
    };

    const handleUpdateQuantity = (itemId: string, delta: number) => {
        setCurrentOrder(prev => prev.map(item => {
            if (item.id === itemId) {
                return { ...item, quantity: Math.max(0, item.quantity + delta) };
            }
            return item;
        }).filter(item => item.quantity > 0));
    };

    const handleSendToKitchen = () => {
        // In real app: emit socket event, save to IDB, etc.
        if (navigator.vibrate) navigator.vibrate(200);
        alert(`Order for Table ${tableNo} sent to Kitchen!`);
        setCurrentOrder([]); // Clear local order
        setIsViewOrderOpen(false);
        navigate('/captain/tables');
    };

    if (isViewOrderOpen) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col pb-24">
                <div className="bg-white p-4 sticky top-0 z-10 shadow-sm flex items-center space-x-4">
                    <button onClick={() => setIsViewOrderOpen(false)} className="p-2 -ml-2 rounded-full hover:bg-slate-100">
                        <ArrowLeft className="w-6 h-6 text-slate-900" />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900">Review Order</h1>
                        <p className="text-sm text-slate-500">Table {tableNo}</p>
                    </div>
                </div>

                <div className="p-4 space-y-4">
                    {currentOrder.map(item => (
                        <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                            <div className="flex-1">
                                <h3 className="font-bold text-slate-900">{item.name}</h3>
                                <p className="text-sm text-slate-500">₹{item.price} x {item.quantity}</p>
                            </div>
                            <div className="flex items-center space-x-3 bg-slate-50 rounded-lg p-1">
                                <button onClick={() => handleUpdateQuantity(item.id, -1)} className="p-3 bg-white rounded-md shadow-sm border border-slate-200 active:scale-95">
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="font-bold w-4 text-center">{item.quantity}</span>
                                <button onClick={() => handleUpdateQuantity(item.id, 1)} className="p-3 bg-white rounded-md shadow-sm border border-slate-200 active:scale-95">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                    {currentOrder.length === 0 && (
                        <div className="text-center py-20 text-slate-400">No items selected</div>
                    )}
                </div>

                <OrderSummaryPanel
                    totalItems={totalItems}
                    onViewOrder={() => { }}
                    onSendKitchen={handleSendToKitchen}
                    isViewOrderMode={true}
                />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 pb-24">
            <OfflineBanner />

            {/* Header */}
            <div className="bg-white px-4 py-3 sticky top-0 z-50 shadow-sm flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <button onClick={() => navigate('/captain/tables')} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-600">
                        <ArrowLeft className="w-6 h-6" />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900">Table {tableNo}</h1>
                        <p className="text-xs text-green-600 font-bold bg-green-50 inline-block px-2 py-0.5 rounded-full">Active</p>
                    </div>
                </div>
            </div>

            {/* Categories */}
            <MenuCategoryTabs
                categories={CATEGORIES}
                activeCategory={activeCategory}
                onSelect={(c) => {
                    setActiveCategory(c);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
            />

            {/* Menu Grid */}
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredItems.map(item => (
                    <MenuItemCard
                        key={item.id}
                        item={item}
                        quantity={currentOrder.find(i => i.id === item.id)?.quantity}
                        onAdd={() => handleAddItem(item)}
                    />
                ))}
            </div>

            {/* Padding for bottom panel */}
            <div className="h-20" />

            {/* Summary Panel */}
            <OrderSummaryPanel
                totalItems={totalItems}
                onViewOrder={() => setIsViewOrderOpen(true)}
            />
        </div>
    );
};

export default CaptainOrderPage;
