import React from 'react';
import clsx from 'clsx';
import type { Category } from '../types';

interface MenuCategoryTabsProps {
    categories: readonly Category[];
    activeCategory: Category;
    onSelect: (category: Category) => void;
}

const MenuCategoryTabs: React.FC<MenuCategoryTabsProps> = ({ categories, activeCategory, onSelect }) => {
    return (
        <div className="sticky top-0 z-40 bg-slate-50 pt-2 pb-4 px-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
            <div className="flex space-x-3">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => onSelect(category)}
                        className={clsx(
                            'px-6 py-3 rounded-full text-lg font-bold transition-all',
                            activeCategory === category
                                ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20'
                                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                        )}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default MenuCategoryTabs;
