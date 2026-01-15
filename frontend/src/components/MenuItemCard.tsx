import React from 'react';
import clsx from 'clsx';
import type { MenuItem } from '../types';
import { Plus } from 'lucide-react';

interface MenuItemCardProps {
    item: MenuItem;
    quantity?: number;
    onAdd: () => void;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, quantity = 0, onAdd }) => {
    return (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col justify-between relative overflow-hidden group active:scale-[0.98] transition-transform">
            {/* Veg/Non-Veg Indicator */}
            <div className="absolute top-4 right-4 z-10">
                <div className={clsx(
                    "w-4 h-4 border-2 flex items-center justify-center rounded-sm bg-white",
                    item.type === 'veg' ? 'border-green-500' : 'border-red-500'
                )}>
                    <div className={clsx(
                        "w-2 h-2 rounded-full",
                        item.type === 'veg' ? 'bg-green-500' : 'bg-red-500'
                    )} />
                </div>
            </div>

            {/* Image */}
            <div className="h-40 w-full mb-3 rounded-xl overflow-hidden bg-slate-100">
                {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300">
                        <span className="text-4xl">🍽️</span>
                    </div>
                )}
            </div>

            <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-800 leading-tight mb-1">{item.name}</h3>
                <p className="text-slate-500 text-sm line-clamp-2">{item.description}</p>
                <div className="mt-3 text-lg font-bold text-slate-900">₹{item.price}</div>
            </div>

            {/* Add Button */}
            <button
                onClick={onAdd}
                className="mt-4 w-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors"
            >
                <span className="text-sm uppercase tracking-wide">Add</span>
                <Plus className="w-5 h-5" />
            </button>

            {/* Quantity Badge */}
            {quantity > 0 && (
                <div className="absolute top-3 left-3 bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-md animate-in fade-in zoom-in">
                    {quantity}
                </div>
            )}
        </div>
    );
};

export default MenuItemCard;
